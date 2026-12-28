import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { getAttribution } from '@/lib/attribution';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/lib/supabase';
import { useContactPopup } from '@/contexts/ContactPopupContext';

const MAKE_WEBHOOK_URL = 'https://hook.us2.make.com/mkf9676ndwn4v1s2cm6tllxyrlqxi2nj';
const CRM_LEAD_CAPTURE_URL = 'https://app.hey-digital-crm.co.il/api/lead-capture';
const RATE_LIMIT_KEY = 'eh_contact_last_submit';
const RATE_LIMIT_MS = 60000;

const STEPS = [
  { key: 'name', question: 'איך קוראים לכם?', placeholder: 'שם מלא', type: 'text', dir: 'rtl' },
  { key: 'phone', question: 'ואיך חוזרים אליכם?', placeholder: '050-1234567', type: 'tel', dir: 'ltr' },
  { key: 'business', question: 'במה העסק עוסק?', placeholder: 'לדוגמה: מספרה, משרד עורכי דין', type: 'text', dir: 'rtl' },
] as const;

type Values = { name: string; phone: string; business: string };

const validate = (key: keyof Values, value: string): string => {
  const v = value.trim();
  if (key === 'name') return v.length < 2 ? 'נא להזין שם' : '';
  if (key === 'phone') return /^0[5-9][0-9]-?[0-9]{7}$/.test(v) ? '' : 'מספר ישראלי, למשל 050-1234567';
  return v.length < 2 ? 'נא לכתוב במה העסק עוסק' : '';
};

const RING = 2 * Math.PI * 49;

// Where the last press happened: the round form spreads out from there.
let lastPoint = { x: 0, y: 0 };
if (typeof window !== 'undefined') {
  lastPoint = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  window.addEventListener('pointerdown', (e) => { lastPoint = { x: e.clientX, y: e.clientY }; }, true);
}

/** Round call-to-action that follows the pointer; opens the site-wide round form. */
const RoundContact = () => {
  const { openPopup } = useContactPopup();
  const btnRef = useRef<HTMLButtonElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  // Hover: the circle leans towards the pointer, the label moves further, and a dark drop grows from where the pointer entered.
  useEffect(() => {
    const btn = btnRef.current;
    if (!btn || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const moveX = gsap.quickTo(btn, 'x', { duration: 0.6, ease: 'power3.out' });
    const moveY = gsap.quickTo(btn, 'y', { duration: 0.6, ease: 'power3.out' });
    const labelX = gsap.quickTo(labelRef.current, 'x', { duration: 0.5, ease: 'power3.out' });
    const labelY = gsap.quickTo(labelRef.current, 'y', { duration: 0.5, ease: 'power3.out' });
    const fill = fillRef.current;

    const onEnter = (e: PointerEvent) => {
      const r = btn.getBoundingClientRect();
      gsap.set(fill, { left: e.clientX - r.left, top: e.clientY - r.top, xPercent: -50, yPercent: -50 });
      gsap.to(fill, { scale: 1, duration: 0.7, ease: 'power3.out' });
      gsap.to(btn, { color: '#fff', duration: 0.3 });
    };
    const onMove = (e: PointerEvent) => {
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      moveX(dx * 0.35);
      moveY(dy * 0.35);
      labelX(dx * 0.22);
      labelY(dy * 0.22);
    };
    const onLeave = () => {
      moveX(0); moveY(0); labelX(0); labelY(0);
      gsap.to(fill, { scale: 0, duration: 0.5, ease: 'power3.inOut' });
      gsap.to(btn, { color: '#000B10', duration: 0.3 });
    };
    btn.addEventListener('pointerenter', onEnter);
    btn.addEventListener('pointermove', onMove);
    btn.addEventListener('pointerleave', onLeave);
    return () => {
      btn.removeEventListener('pointerenter', onEnter);
      btn.removeEventListener('pointermove', onMove);
      btn.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <button ref={btnRef} type="button" className="lm-cta-round" onClick={openPopup}>
      <span ref={fillRef} className="lm-cta-fill" aria-hidden="true" />
      <span ref={labelRef} className="lm-cta-label">דברו איתנו</span>
    </button>
  );
};

/** The round, one-question-at-a-time contact form. Rendered once in App; every "contact" button opens it. */
export const RoundForm = () => {
  const { isOpen, closePopup } = useContactPopup();
  const open = isOpen;
  const { toast } = useToast();
  const overlayRef = useRef<HTMLDivElement>(null);
  const discRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const origin = useRef({ x: 0, y: 0 });
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>({ name: '', phone: '', business: '' });
  const [error, setError] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');

  useLayoutEffect(() => {
    if (!open) return;
    origin.current = lastPoint;
    setStep(0);
    setError('');
    setState('idle');
  }, [open]);

  // The teal circle of the button spreads over the page, then the round form rises out of it.
  useLayoutEffect(() => {
    if (!open) return;
    const { x, y } = origin.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.documentElement.style.overflow = 'hidden';
    const tl = gsap.timeline();
    tl.fromTo(overlayRef.current, { clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(150vmax at ${x}px ${y}px)`, duration: reduce ? 0 : 0.9, ease: 'power3.inOut' })
      .fromTo(discRef.current, { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: reduce ? 0 : 0.7, ease: 'back.out(1.4)' }, reduce ? 0 : 0.45)
      .add(() => inputRef.current?.focus(), '+=2'); // keyboard opens 2s after the form is up
    return () => {
      tl.kill();
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  const close = () => {
    const { x, y } = origin.current;
    gsap.timeline({ onComplete: () => closePopup() })
      .to(discRef.current, { scale: 0.5, opacity: 0, duration: 0.3, ease: 'power2.in' })
      .to(overlayRef.current, { clipPath: `circle(0px at ${x}px ${y}px)`, duration: 0.6, ease: 'power3.inOut' }, 0.1);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (open && step > 0) inputRef.current?.focus();
  }, [step, open]);

  const submit = async (data: Values) => {
    if (honeypot) return;
    const last = localStorage.getItem(RATE_LIMIT_KEY);
    if (last && Date.now() - parseInt(last) < RATE_LIMIT_MS) {
      toast({ title: 'נא להמתין דקה לפני שליחה נוספת', variant: 'destructive' });
      return;
    }
    setState('sending');
    const phone = data.phone.trim().replace(/-/g, '');
    const { error: dbError } = await supabase.from('contact_submissions').insert({
      name: data.name.trim(), phone, email: null, business: data.business.trim(), automation_type: 'custom',
    });
    if (dbError) {
      console.error('DB insert error:', dbError);
      toast({ title: 'שגיאה בשמירת הפנייה', description: 'אנא נסו שוב או צרו קשר בוואטסאפ.', variant: 'destructive' });
      setState('idle');
      return;
    }
    fetch(MAKE_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ full_name: data.name.trim(), phone, form_type: 'popup_form', _token: 'eh-auto-2024', business_type: data.business.trim(), automation_type: 'custom' }),
    }).catch((err) => console.error('Make webhook error:', err));
    fetch(CRM_LEAD_CAPTURE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ full_name: data.name.trim(), phone, company_name: data.business.trim() || undefined, ...getAttribution() }),
    }).catch((err) => console.error('CRM lead-capture failed:', err));
    localStorage.setItem(RATE_LIMIT_KEY, Date.now().toString());
    setState('done');
    setTimeout(close, 2600);
  };

  const next = (e: React.FormEvent) => {
    e.preventDefault();
    const current = STEPS[step];
    const problem = validate(current.key, values[current.key]);
    if (problem) {
      setError(problem);
      return;
    }
    setError('');
    if (step < STEPS.length - 1) setStep(step + 1);
    else submit(values);
  };

  const current = STEPS[step];
  const progress = state === 'done' ? 1 : step / STEPS.length;

  if (!open) return null;

  return (
    <>
      {open && createPortal(
        <div ref={overlayRef} className="lm-rc" role="dialog" aria-modal="true" aria-label="שיחת היכרות">
          <button type="button" className="lm-rc-close" onClick={close} aria-label="סגירה">×</button>
          <div ref={discRef} className="lm-rc-disc">
            <svg className="lm-rc-ring" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="49" className="lm-rc-ring-track" />
              <circle cx="50" cy="50" r="49" className="lm-rc-ring-bar" style={{ strokeDasharray: RING, strokeDashoffset: RING * (1 - progress) }} />
            </svg>
            {state === 'done' ? (
              <div className="lm-rc-body" aria-live="polite">
                <p className="lm-rc-q">תודה, קיבלנו.</p>
                <p className="lm-rc-sub">נחזור אליכם בהקדם.</p>
              </div>
            ) : (
              <form className="lm-rc-body" onSubmit={next} noValidate>
                <input
                  type="text" name="website_url" value={honeypot} onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, width: 0 }}
                />
                <p className="lm-rc-step" dir="ltr">{step + 1} / {STEPS.length}</p>
                <label className="lm-rc-q" htmlFor="lm-rc-input">{current.question}</label>
                <input
                  key={current.key}
                  id="lm-rc-input"
                  ref={inputRef}
                  className="lm-rc-input"
                  type={current.type}
                  dir={current.dir}
                  placeholder={current.placeholder}
                  value={values[current.key]}
                  onChange={(e) => { setValues({ ...values, [current.key]: e.target.value }); setError(''); }}
                  autoComplete={current.key === 'name' ? 'name' : current.key === 'phone' ? 'tel' : 'organization'}
                />
                <p className="lm-rc-error" role="alert">{error}</p>
                <button type="submit" className="lm-rc-next" disabled={state === 'sending'}>
                  {state === 'sending' ? 'שולחים…' : step === STEPS.length - 1 ? 'שליחה' : 'הבא'}
                </button>
                {step > 0 && <button type="button" className="lm-rc-back" onClick={() => { setStep(step - 1); setError(''); }}>חזרה</button>}
              </form>
            )}
          </div>
        </div>,
        document.body,
      )}
    </>
  );
};

export default RoundContact;
