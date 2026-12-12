import { useState } from 'react';
import { getAttribution } from '@/lib/attribution';
import Section from '@/components/Section';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { supabase } from '@/lib/supabase';
import { trackLead } from '@/lib/analytics';


const MAKE_WEBHOOK_URL = 'https://hook.us2.make.com/mkf9676ndwn4v1s2cm6tllxyrlqxi2nj';
const CRM_LEAD_CAPTURE_URL = 'https://app.hey-digital-crm.co.il/api/lead-capture';

const ContactSection = () => {
  const { ref: titleRef, style: titleStyle } = useScrollReveal<HTMLHeadingElement>(0);
  const { ref: subtitleRef, style: subtitleStyle } = useScrollReveal<HTMLParagraphElement>(100);
  const { ref: cardRef, style: cardStyle } = useScrollReveal<HTMLDivElement>(200);
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    business: '',
    automationType: '',
  });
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
    
    const trimmedName = formData.name.trim();
    
    if (trimmedName.length < 2 || trimmedName.length > 100) {
      toast({ title: 'שם לא תקין', description: 'השם חייב להכיל בין 2 ל-100 תווים', variant: 'destructive' });
      return;
    }
    
    if (!isValidPhone(formData.phone)) {
      toast({ title: 'מספר טלפון לא תקין', description: 'נא להזין מספר טלפון ישראלי תקין (לדוגמה: 050-1234567)', variant: 'destructive' });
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
      const business = formData.business.trim() || 'לא צוין';
      const automationType = formData.automationType || 'custom';

      // Save to database
      const { error: dbError } = await supabase.from('contact_submissions').insert({
        name: formData.name.trim(),
        phone: normalizedPhone,
        email: trimmedEmail || null,
        business,
        automation_type: automationType,
      });
      if (dbError) {
        console.error('DB insert error:', dbError);
        toast({ title: 'שגיאה בשמירת הפנייה', description: 'אנא נסה שוב או צור קשר בוואטסאפ.', variant: 'destructive' });
        setIsSubmitting(false);
        return;
      }

      // Also send to Make
      const payload: Record<string, string> = {
        full_name: formData.name.trim(),
        phone: normalizedPhone,
        form_type: 'main_form',
        business_type: business,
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
          company_name: business,
          ...getAttribution(),
        }),
      }).catch((err) => console.error('CRM lead-capture failed:', err));

      trackLead('main_form');

      toast({ title: 'הטופס נשלח בהצלחה', description: 'ניצור איתך קשר בהקדם.' });
      setFormData({ name: '', phone: '', email: '', business: '', automationType: '' });
    } catch (error) {
      console.error('Contact form error:', error);
      toast({ title: 'שגיאה בשליחת הטופס', description: 'אנא נסה שוב מאוחר יותר.', variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Section id="contact" withSeparator={false}>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-6" dir="rtl">
          <span
            className="inline-block px-3 py-1 rounded-md text-[11px] font-bold tracking-wide"
            style={{ background: 'hsl(220,15%,9%)', color: 'hsl(43,28%,95%)' }}
          >
            [ בואו נדבר ]
          </span>
        </div>

        <h2 ref={titleRef} style={titleStyle} className="text-4xl md:text-5xl font-extrabold text-foreground mb-4 text-center">
          בוא נבדוק מה יכול להתאים לעסק שלך
        </h2>

        <p ref={subtitleRef} style={subtitleStyle} className="text-muted-foreground text-center mb-12">
          שיחת היכרות קצרה, בלי התחייבות
        </p>

        <div ref={cardRef} style={cardStyle} className="bg-card/80 backdrop-blur-sm rounded-2xl border border-border p-8 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                שם מלא *
              </label>
              <input
                type="text"
                id="name"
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
              <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                טלפון *
              </label>
              <input
                type="tel"
                id="phone"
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
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                אימייל
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                placeholder="name@example.com"
                dir="ltr"
              />
            </div>

            <div>
              <label htmlFor="business" className="block text-sm font-medium text-foreground mb-2">
                מה היית רוצה לייעל בעסק?
              </label>
              <textarea
                id="business"
                rows={3}
                value={formData.business}
                onChange={(e) => setFormData({ ...formData, business: e.target.value })}
                className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                placeholder="לדוגמה: ניהול לידים, מעקב לקוחות, תהליכי עבודה..."
              />
            </div>
            
            <div className="relative">
              <div
                className="absolute inset-0 pointer-events-none flex items-center justify-center"
                aria-hidden="true"
              >
                <div
                  className="w-3/4 h-16 rounded-full blur-2xl opacity-40"
                  style={{ background: 'radial-gradient(ellipse at center, hsl(var(--primary)) 0%, hsl(var(--secondary) / 0.6) 50%, transparent 75%)' }}
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="cta-gradient group w-full relative"
              >
              {isSubmitting ? (
                <span className="animate-pulse">שולח...</span>
              ) : (
                <>
                  קביעת שיחת אפיון
                  <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                </>
              )}
              </button>
            </div>
          </form>
          
          <div className="flex items-center justify-center gap-6 mt-8 pt-6 border-t border-border">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="w-4 h-4 text-success" />
              <span>אפיון ראשוני – ללא התחייבות</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="w-4 h-4 text-success" />
              <span className="whitespace-pre-line text-center">מענה מיידי {"\n"}(בכל זאת אוטומציה)</span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default ContactSection;
