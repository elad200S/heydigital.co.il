import { useState } from 'react';
import { getAttribution } from '@/lib/attribution';
import { X, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useContactPopup } from '@/contexts/ContactPopupContext';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/lib/supabase';
const MAKE_WEBHOOK_URL = 'https://hook.us2.make.com/mkf9676ndwn4v1s2cm6tllxyrlqxi2nj';
const CRM_LEAD_CAPTURE_URL = 'https://app.hey-digital-crm.co.il/api/lead-capture';

const RATE_LIMIT_KEY = 'eh_contact_last_submit';
const RATE_LIMIT_MS = 60000;

const ContactPopup = () => {
  const { isOpen, closePopup } = useContactPopup();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    business: '',
    automationType: '',
  });
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isValidPhone = (phone: string): boolean => {
    const phoneRegex = /^0[5-9][0-9]-?[0-9]{7}$/;
    return phoneRegex.test(phone.trim());
  };

  const isValidEmail = (email: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const normalizePhone = (phone: string): string => {
    return phone.trim().replace(/-/g, '');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (honeypot) return;

    const lastSubmit = localStorage.getItem(RATE_LIMIT_KEY);
    if (lastSubmit && Date.now() - parseInt(lastSubmit) < RATE_LIMIT_MS) {
      toast({ title: 'נא להמתין דקה לפני שליחה נוספת', variant: 'destructive' });
      return;
    }

    const trimmedName = formData.name.trim();
    const trimmedBusiness = formData.business.trim();

    if (trimmedName.length < 2 || trimmedName.length > 100) {
      toast({ title: 'שם לא תקין', description: 'השם חייב להכיל בין 2 ל-100 תווים', variant: 'destructive' });
      return;
    }

    if (!isValidPhone(formData.phone)) {
      toast({ title: 'מספר טלפון לא תקין', description: 'נא להזין מספר טלפון ישראלי תקין (לדוגמה: 050-1234567)', variant: 'destructive' });
      return;
    }

    if (trimmedBusiness.length < 2 || trimmedBusiness.length > 200) {
      toast({ title: 'סוג עיסוק לא תקין', description: 'סוג העיסוק חייב להכיל בין 2 ל-200 תווים', variant: 'destructive' });
      return;
    }

    const trimmedEmail = formData.email.trim();
    if (trimmedEmail && !isValidEmail(trimmedEmail)) {
      toast({ title: 'כתובת אימייל לא תקינה', variant: 'destructive' });
      return;
    }

    setIsSubmitting(true);

    try {
      const normalizedPhone = normalizePhone(formData.phone);
      const automationType = formData.automationType || 'custom';

      // Save to database
      const { error: dbError } = await supabase.from('contact_submissions').insert({
        name: formData.name.trim(),
        phone: normalizedPhone,
        email: trimmedEmail || null,
        business: formData.business.trim(),
        automation_type: automationType,
      });
      if (dbError) {
        console.error('DB insert error:', dbError);
        toast({ title: 'שגיאה בשמירת הפנייה', description: 'אנא נסה שוב או צור קשר בוואטסאפ.', variant: 'destructive' });
        setIsSubmitting(false);
        return;
      }

      // Also send to Make webhook
      const payload: Record<string, string> = {
        full_name: formData.name.trim(),
        phone: normalizedPhone,
        form_type: 'popup_form',
        _token: 'eh-auto-2024',
        business_type: formData.business.trim(),
        automation_type: automationType,
      };
      if (trimmedEmail) payload.email = trimmedEmail;

      fetch(MAKE_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }).catch((err) => console.error('Make webhook error:', err));

      // Best-effort: also creates the lead in the CRM and notifies by email.
      fetch(CRM_LEAD_CAPTURE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: formData.name.trim(),
          phone: normalizedPhone,
          email: trimmedEmail || undefined,
          company_name: formData.business.trim() || undefined,
          ...getAttribution(),
        }),
      }).catch((err) => console.error('CRM lead-capture failed:', err));

      localStorage.setItem(RATE_LIMIT_KEY, Date.now().toString());
      toast({ title: 'הטופס נשלח בהצלחה', description: 'ניצור איתך קשר בהקדם.' });
      setFormData({ name: '', phone: '', email: '', business: '', automationType: '' });
      closePopup();
    } catch (error) {
      console.error('Contact form error:', error);
      toast({ title: 'שגיאה בשליחת הטופס', description: 'אנא נסה שוב מאוחר יותר.', variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closePopup} />

      {/* Modal */}
      <div className="relative bg-card rounded-2xl border border-border shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto animate-fade-in z-10" style={{ direction: 'ltr' }}>
        {/* Close button */}
        <button
          onClick={closePopup}
          className="absolute top-4 right-4 p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors z-10"
          aria-label="סגירה"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 pt-8" dir="rtl">
          <h2 className="text-2xl font-semibold text-foreground mb-2 text-center">
            שיחת אפיון לאוטומציה עסקית
          </h2>
          <p className="text-sm text-muted-foreground text-center mb-6">
            מלאו את הפרטים ונחזור אליכם לשיחה ראשונית
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="website_url"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, width: 0 }}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />
            <div>
              <label htmlFor="popup-name" className="block text-sm font-medium text-foreground mb-1.5">
                שם מלא *
              </label>
              <input
                type="text"
                id="popup-name"
                required
                minLength={2}
                maxLength={100}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                placeholder="הזינו את שמכם"
              />
            </div>

            <div>
              <label htmlFor="popup-phone" className="block text-sm font-medium text-foreground mb-1.5">
                טלפון *
              </label>
              <input
                type="tel"
                id="popup-phone"
                required
                pattern="^0[5-9][0-9]-?[0-9]{7}$"
                title="נא להזין מספר טלפון ישראלי תקין (לדוגמה: 050-1234567)"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                placeholder="050-1234567"
                dir="ltr"
              />
            </div>

            <div>
              <label htmlFor="popup-email" className="block text-sm font-medium text-foreground mb-1.5">
                אימייל
              </label>
              <input
                type="email"
                id="popup-email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                placeholder="name@example.com"
                dir="ltr"
              />
            </div>

            <div>
              <label htmlFor="popup-business" className="block text-sm font-medium text-foreground mb-1.5">
                סוג עיסוק *
              </label>
              <input
                type="text"
                id="popup-business"
                required
                minLength={2}
                maxLength={200}
                value={formData.business}
                onChange={(e) => setFormData({ ...formData, business: e.target.value })}
                className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                placeholder="לדוגמה: חברת שירותים, מסחר אלקטרוני..."
              />
            </div>

            <div>
              <label htmlFor="popup-automationType" className="block text-sm font-medium text-foreground mb-1.5">
                סוג האוטומציה המבוקשת *
              </label>
              <select
                id="popup-automationType"
                required
                value={formData.automationType}
                onChange={(e) => setFormData({ ...formData, automationType: e.target.value })}
                className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              >
                <option value="">בחרו אפשרות</option>
                <option value="leads">אוטומציה ללידים</option>
                <option value="quotes">אוטומציה להצעות מחיר</option>
                <option value="scheduling">אוטומציה לקביעת תורים</option>
                <option value="data">אוטומציה לניהול נתונים</option>
                <option value="custom">תהליך מותאם אישית</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="group w-full flex items-center justify-center gap-3 px-6 py-3.5 bg-gradient-to-l from-primary to-primary/90 text-primary-foreground rounded-xl font-medium text-base shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <span className="animate-pulse">שולח...</span>
              ) : (
                <>
                  קביעת שיחה
                  <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="flex items-center justify-center gap-4 mt-5 pt-4 border-t border-border">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
              <span>ללא התחייבות</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
              <span>מענה מיידי</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPopup;
