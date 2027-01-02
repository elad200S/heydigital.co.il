import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import ChatBot from "@/components/ChatBot/ChatBot";
import AccessibilityButton from "@/components/AccessibilityButton";
import CookieConsent from "@/components/CookieConsent";
import LemaHeader from "@/components/lema/LemaHeader";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, useEffect, lazy, Suspense } from "react";
// Note: gsap + ScrollTrigger kept for Lenis sync only
import Lenis from "lenis";
import { AnimatePresence, motion } from "framer-motion";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import BlogArticleFrame from "@/components/lema/BlogArticleFrame";
import { HelmetProvider } from "react-helmet-async";
import ScrollToTop from "@/components/ScrollToTop";
import ReelBackButton from "@/components/lema/ReelBackButton";
import { ContactPopupProvider } from "@/contexts/ContactPopupContext";
import { EngagementProvider } from "@/contexts/EngagementContext";
import { AuthProvider } from "@/contexts/AuthContext";
import ContactPopup from "@/components/ContactPopup";
import FloatingIdeaWidget from "@/components/FloatingIdeaWidget";
import ErrorBoundary from "@/components/ErrorBoundary";
import IntroScreen, { INTRO_STORAGE_KEY } from "@/components/IntroScreen";
import CinematicLayer from "@/components/CinematicLayer";
import Index from "./pages/Index";

// Lazy-loaded pages
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const CookiePolicy = lazy(() => import("./pages/CookiePolicy"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Solutions = lazy(() => import("./pages/Solutions"));
const Blog = lazy(() => import("./pages/Blog"));
const AutomationProcesses = lazy(() => import("./pages/blog/AutomationProcesses"));
const AIAgentForBusiness = lazy(() => import("./pages/blog/AIAgentForBusiness"));
const HowToChooseCRM = lazy(() => import("./pages/blog/HowToChooseCRM"));
const BlogWhatsAppAutomation = lazy(() => import("./pages/blog/WhatsAppAutomation"));
const BlogLeadFollowUp = lazy(() => import("./pages/blog/LeadFollowUp"));
const BlogWhatsAppBotGuide = lazy(() => import("./pages/blog/WhatsAppBotGuide"));
const BlogAutomationToolsComparison = lazy(() => import("./pages/blog/AutomationToolsComparison"));
const BlogAppointmentReminderAutomation = lazy(() => import("./pages/blog/AppointmentReminderAutomation"));
const BlogAICustomerService = lazy(() => import("./pages/blog/AICustomerService"));
const BlogCRMWhatsAppIntegration = lazy(() => import("./pages/blog/CRMWhatsAppIntegration"));
const BlogMarketingAutomation = lazy(() => import("./pages/blog/MarketingAutomation"));
const BlogRealEstateAutomation = lazy(() => import("./pages/blog/RealEstateAutomation"));
const BlogAiForSmallBusiness = lazy(() => import("./pages/blog/AiForSmallBusiness"));
const BlogClinicAutomation = lazy(() => import("./pages/blog/ClinicAutomation"));
const BlogWebsiteChatbotGuide = lazy(() => import("./pages/blog/WebsiteChatbotGuide"));
const BlogRestaurantAutomation = lazy(() => import("./pages/blog/RestaurantAutomation"));
const BlogN8nGuideIsrael = lazy(() => import("./pages/blog/N8nGuideIsrael"));
const BlogAiAgentReplacesEmployee = lazy(() => import("./pages/blog/AiAgentReplacesEmployee"));
const BlogEventsManagementAutomation = lazy(() => import("./pages/blog/EventsManagementAutomation"));
const BlogAutomationRoiCalculator = lazy(() => import("./pages/blog/AutomationRoiCalculator"));
const BlogCourseSalesAutomation = lazy(() => import("./pages/blog/CourseSalesAutomation"));
const BlogWhatsappBusinessApiGuide = lazy(() => import("./pages/blog/WhatsappBusinessApiGuide"));
const BlogZapierCompleteGuide = lazy(() => import("./pages/blog/ZapierCompleteGuide"));
const BlogBusinessAutomationGuide2026 = lazy(() => import("./pages/blog/BusinessAutomationGuide2026"));
const BlogBase44IsraeliStartupGuide = lazy(() => import("./pages/blog/Base44IsraeliStartupGuide"));
const BlogAiAgentBusinessGuide = lazy(() => import("./pages/blog/AiAgentBusinessGuide"));
const BlogLovableAiWebsiteBuilderGuide = lazy(() => import("./pages/blog/LovableAiWebsiteBuilderGuide"));
const BlogWhatIsVibeCodingGuide = lazy(() => import("./pages/blog/WhatIsVibeCodingGuide"));
const BlogLovableVsBase44VsCustomDev = lazy(() => import("./pages/blog/LovableVsBase44VsCustomDev"));
const BlogBusinessProcessOptimization = lazy(() => import("./pages/blog/BusinessProcessOptimization"));
const BlogBlogContentAutomationGuide = lazy(() => import("./pages/blog/BlogContentAutomationGuide"));
const BlogAutomationSystemsComparison = lazy(() => import("./pages/blog/AutomationSystemsComparison"));
const BlogGeoGenerativeEngineOptimizationGuide = lazy(() => import("./pages/blog/GeoGenerativeEngineOptimizationGuide"));
const BlogBeautySalonAutomation = lazy(() => import("./pages/blog/BeautySalonAutomation"));
const BlogSystemsIntegrationGuide = lazy(() => import("./pages/blog/SystemsIntegrationGuide"));
const BlogAiContentWritingGoogleRules = lazy(() => import("./pages/blog/AiContentWritingGoogleRules"));
const BlogSupabaseVsBase44BackendGuide = lazy(() => import("./pages/blog/SupabaseVsBase44BackendGuide"));
const BlogLovableVsFreelancerCostComparison = lazy(() => import("./pages/blog/LovableVsFreelancerCostComparison"));
const BlogAutomationImplementerGuide = lazy(() => import("./pages/blog/AutomationImplementerGuide"));
const BlogAccountantAutomation = lazy(() => import("./pages/blog/AccountantAutomation"));
const BlogAiEcommerceVsShopify2026 = lazy(() => import("./pages/blog/AiEcommerceVsShopify2026"));
const BlogGithubVercelLovableStackGuide = lazy(() => import("./pages/blog/GithubVercelLovableStackGuide"));
const BlogInsuranceAgentAutomation = lazy(() => import("./pages/blog/InsuranceAgentAutomation"));
const BlogAiWebsiteVsDevelopmentAgency = lazy(() => import("./pages/blog/AiWebsiteVsDevelopmentAgency"));
const BlogCRMWhatsAppEmailIntegration = lazy(() => import("./pages/blog/CRMWhatsAppEmailIntegration"));
const BlogSalesPersonAutomation = lazy(() => import("./pages/blog/SalesPersonAutomation"));
const BlogAiLandingPageConversionTest = lazy(() => import("./pages/blog/AiLandingPageConversionTest"));
const BlogLovableFormToCrmAutomation = lazy(() => import("./pages/blog/LovableFormToCrmAutomation"));
const BlogDentalClinicAutomation = lazy(() => import("./pages/blog/DentalClinicAutomation"));
const BlogBase44VsWordPressPlugins = lazy(() => import("./pages/blog/Base44VsWordPressPlugins"));
const BlogLovableBase44DayOneAutomations = lazy(() => import("./pages/blog/LovableBase44DayOneAutomations"));
const BlogLeadManagementAutomation = lazy(() => import("./pages/blog/LeadManagementAutomation"));
const BlogAiArchitectPortfolioWebsite = lazy(() => import("./pages/blog/AiArchitectPortfolioWebsite"));
const BlogWebsiteAutomationCombinedRoi = lazy(() => import("./pages/blog/WebsiteAutomationCombinedRoi"));
const BlogVibeCodingBusinessOwnersGuide = lazy(() => import("./pages/blog/VibeCodingBusinessOwnersGuide"));
const BlogHeyDigitalCaseStudyLovableBase44 = lazy(() => import("./pages/blog/HeyDigitalCaseStudyLovableBase44"));
const BlogBusinessProcessImprovement = lazy(() => import("./pages/blog/BusinessProcessImprovement"));
const BlogEcommercePlatformDecisionGuide2026 = lazy(() => import("./pages/blog/EcommercePlatformDecisionGuide2026"));
const BlogEcommerceStoreGuide2026 = lazy(() => import("./pages/blog/EcommerceStoreGuide2026"));
const BlogBusinessWebsite2026 = lazy(() => import("./pages/blog/BusinessWebsite2026"));
const BlogOnlineVsPhysicalStore = lazy(() => import("./pages/blog/OnlineVsPhysicalStore"));
const BlogMakeComAutomationGuide = lazy(() => import("./pages/blog/MakeComAutomationGuide"));
const BlogLawFirmWebsite = lazy(() => import("./pages/blog/LawFirmWebsite"));
const BlogDigitalSolutionsBusiness = lazy(() => import("./pages/blog/DigitalSolutionsBusiness"));
const BlogShopifyIsraelGuide = lazy(() => import("./pages/blog/ShopifyIsraelGuide"));
const BlogWhatsappMarketingStrategies = lazy(() => import("./pages/blog/WhatsappMarketingStrategies"));
const BlogLandingPageConversionGuide = lazy(() => import("./pages/blog/LandingPageConversionGuide"));
const BlogSmartAiAgentVsBot = lazy(() => import("./pages/blog/SmartAiAgentVsBot"));
const BlogDoctorWebsiteGuide = lazy(() => import("./pages/blog/DoctorWebsiteGuide"));
const BlogGoogleAdsSmallBusiness = lazy(() => import("./pages/blog/GoogleAdsSmallBusiness"));
const BlogBusinessSystemsIntegration = lazy(() => import("./pages/blog/BusinessSystemsIntegration"));
const BlogWoocommerceVsShopifyIsrael = lazy(() => import("./pages/blog/WoocommerceVsShopifyIsrael"));
const BlogFacebookAdsBusiness2026 = lazy(() => import("./pages/blog/FacebookAdsBusiness2026"));
const BlogFinancialAdvisorWebsite = lazy(() => import("./pages/blog/FinancialAdvisorWebsite"));
const BlogEmailMarketingIsraelGuide = lazy(() => import("./pages/blog/EmailMarketingIsraelGuide"));
const BlogDigitalTransformationGuide = lazy(() => import("./pages/blog/DigitalTransformationGuide"));
const BlogSmallBusinessWebsiteCost = lazy(() => import("./pages/blog/SmallBusinessWebsiteCost"));
const BlogEcommerceAutomationProcesses = lazy(() => import("./pages/blog/EcommerceAutomationProcesses"));
const BlogDigitalBusinessOptimization = lazy(() => import("./pages/blog/DigitalBusinessOptimization"));
const BlogPsychologistCoachWebsite = lazy(() => import("./pages/blog/PsychologistCoachWebsite"));
const BlogBusinessUpgradeWithoutHiring = lazy(() => import("./pages/blog/BusinessUpgradeWithoutHiring"));
const BlogMondayAutomationsGuide = lazy(() => import("./pages/blog/MondayAutomationsGuide"));
const BlogSpaWellnessWebsite = lazy(() => import("./pages/blog/SpaWellnessWebsite"));
const BlogSocialMediaAutomation = lazy(() => import("./pages/blog/SocialMediaAutomation"));
const BlogFashionEcommerceGuide = lazy(() => import("./pages/blog/FashionEcommerceGuide"));
const BlogHubspotIsraelReview = lazy(() => import("./pages/blog/HubspotIsraelReview"));
const BlogArchitectInteriorDesignWebsite = lazy(() => import("./pages/blog/ArchitectInteriorDesignWebsite"));
const BlogTiktokBusinessStrategy = lazy(() => import("./pages/blog/TiktokBusinessStrategy"));
// Industries
const Industries = lazy(() => import("./pages/Industries"));
const IndustryAgencies = lazy(() => import("./pages/industries/Agencies"));
const IndustryCoaches = lazy(() => import("./pages/industries/Coaches"));
const IndustryConsultants = lazy(() => import("./pages/industries/Consultants"));
const IndustryEcommerce = lazy(() => import("./pages/industries/Ecommerce"));
const IndustryRealEstate = lazy(() => import("./pages/industries/RealEstate"));

const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Login = lazy(() => import("./pages/Login"));
const Portal = lazy(() => import("./pages/Portal"));
const AuthCallback = lazy(() => import("./pages/AuthCallback"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));

// Solutions sub-pages
const SolutionAIAgents = lazy(() => import("./pages/solutions/AIAgentsSolution"));
const BusinessAutomation = lazy(() => import("./pages/solutions/BusinessAutomation"));
const WhatsAppAutomation = lazy(() => import("./pages/solutions/WhatsAppAutomation"));
const CRMAutomation = lazy(() => import("./pages/solutions/CRMAutomation"));
const WorkflowAutomation = lazy(() => import("./pages/solutions/WorkflowAutomation"));

// Solutions - web development
const WebDevelopment = lazy(() => import("./pages/solutions/WebDevelopment"));

// Solutions - SEO & organic marketing
const SeoMarketing = lazy(() => import("./pages/solutions/SeoMarketing"));

// Solutions - AI video & social
const AIVideoSocial = lazy(() => import("./pages/solutions/AIVideoSocial"));

// Legacy service pages
const Chatbots = lazy(() => import("./pages/services/Chatbots"));
const CRM = lazy(() => import("./pages/services/CRM"));
const Automation = lazy(() => import("./pages/services/Automation"));
const AIAgents = lazy(() => import("./pages/services/AIAgents"));

const queryClient = new QueryClient();

// Initialize Lenis smooth scroll — applies to the whole site (this instance
// isn't scoped to any one section/page). Higher duration = slower, more
// relaxed glide on every scroll everywhere, not just the stacking-cards section.
//
// `syncTouch` is deliberately left off (Lenis' default): that's what makes
// Lenis take over touch scrolling on mobile and replay it through JS, which
// fights the OS's native momentum scroll and is a common cause of scroll
// "freezing" on phones. Leaving it off means mobile keeps native scrolling —
// still just as smooth, without that risk — while this smoothing applies to
// mouse-wheel/trackpad scrolling everywhere on desktop.
const lenis = new Lenis({
  duration: 1.05,
  easing: (t: number) => 1 - Math.pow(1 - t, 4),
  wheelMultiplier: 1,
});

// Other sections (the project reel) glide to their stops through this same instance.
(window as unknown as { __lenis?: Lenis }).__lenis = lenis;

gsap.registerPlugin(ScrollTrigger);

// Drive Lenis through GSAP's ticker so ScrollTrigger scrub stays in sync
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
lenis.on('scroll', ScrollTrigger.update);

const pageVariants: import('framer-motion').Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
  exit:    { opacity: 0, transition: { duration: 0.22, ease: 'easeOut' } },
};

const ADMIN_ROUTES = ['/login', '/portal', '/dashboard', '/auth'];

const NavbarWrapper = () => {
  const { pathname } = useLocation();
  // The home page renders its own header (components/lema/LemaHeader).
  if (pathname === '/' || ADMIN_ROUTES.some(r => pathname.startsWith(r))) return null;
  return <div className="lm lm-inner" dir="rtl"><LemaHeader /></div>;
};

const RoutesWithTransition = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.key} variants={pageVariants} initial="initial" animate="animate" exit="exit">
        <Routes location={location}>
          <Route path="/" element={<Index />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/solutions/ai-agents" element={<SolutionAIAgents />} />
          <Route path="/solutions/business-automation" element={<BusinessAutomation />} />
          <Route path="/solutions/whatsapp-automation" element={<WhatsAppAutomation />} />
          <Route path="/solutions/crm-automation" element={<CRMAutomation />} />
          <Route path="/solutions/workflow-automation" element={<WorkflowAutomation />} />
          <Route path="/solutions/web-development" element={<WebDevelopment />} />
          <Route path="/solutions/seo-marketing" element={<SeoMarketing />} />
          <Route path="/solutions/ai-video-social" element={<AIVideoSocial />} />
          <Route path="/blog" element={<Blog />} />
          <Route element={<BlogArticleFrame />}>
          <Route path="/blog/5-automation-processes" element={<AutomationProcesses />} />
          <Route path="/blog/ai-agent-for-business" element={<AIAgentForBusiness />} />
          <Route path="/blog/how-to-choose-crm" element={<HowToChooseCRM />} />
          <Route path="/blog/whatsapp-automation" element={<BlogWhatsAppAutomation />} />
          <Route path="/blog/lead-follow-up" element={<BlogLeadFollowUp />} />
          <Route path="/blog/whatsapp-bot-guide" element={<BlogWhatsAppBotGuide />} />
          <Route path="/blog/automation-tools-comparison" element={<BlogAutomationToolsComparison />} />
          <Route path="/blog/appointment-reminder-automation" element={<BlogAppointmentReminderAutomation />} />
          <Route path="/blog/ai-customer-service" element={<BlogAICustomerService />} />
          <Route path="/blog/crm-whatsapp-integration" element={<BlogCRMWhatsAppIntegration />} />
          <Route path="/blog/marketing-automation" element={<BlogMarketingAutomation />} />
          <Route path="/blog/real-estate-automation" element={<BlogRealEstateAutomation />} />
          <Route path="/blog/ai-for-small-business" element={<BlogAiForSmallBusiness />} />
          <Route path="/blog/clinic-automation" element={<BlogClinicAutomation />} />
          <Route path="/blog/website-chatbot-guide" element={<BlogWebsiteChatbotGuide />} />
          <Route path="/blog/restaurant-automation" element={<BlogRestaurantAutomation />} />
          <Route path="/blog/n8n-guide-israel" element={<BlogN8nGuideIsrael />} />
          <Route path="/blog/ai-agent-replaces-employee" element={<BlogAiAgentReplacesEmployee />} />
          <Route path="/blog/events-management-automation" element={<BlogEventsManagementAutomation />} />
          <Route path="/blog/automation-roi-calculator" element={<BlogAutomationRoiCalculator />} />
          <Route path="/blog/course-sales-automation" element={<BlogCourseSalesAutomation />} />
          <Route path="/blog/whatsapp-business-api-guide" element={<BlogWhatsappBusinessApiGuide />} />
          <Route path="/blog/zapier-complete-guide" element={<BlogZapierCompleteGuide />} />
          <Route path="/blog/business-automation-guide-2026" element={<BlogBusinessAutomationGuide2026 />} />
          <Route path="/blog/base44-israeli-startup-guide" element={<BlogBase44IsraeliStartupGuide />} />
          <Route path="/blog/ai-agent-business-guide" element={<BlogAiAgentBusinessGuide />} />
          <Route path="/blog/lovable-ai-website-builder-guide" element={<BlogLovableAiWebsiteBuilderGuide />} />
          <Route path="/blog/what-is-vibe-coding-guide" element={<BlogWhatIsVibeCodingGuide />} />
          <Route path="/blog/lovable-vs-base44-vs-custom-dev" element={<BlogLovableVsBase44VsCustomDev />} />
          <Route path="/blog/business-process-optimization" element={<BlogBusinessProcessOptimization />} />
          <Route path="/blog/blog-content-automation-guide" element={<BlogBlogContentAutomationGuide />} />
          <Route path="/blog/automation-systems-comparison" element={<BlogAutomationSystemsComparison />} />
          <Route path="/blog/geo-generative-engine-optimization-guide" element={<BlogGeoGenerativeEngineOptimizationGuide />} />
          <Route path="/blog/beauty-salon-automation" element={<BlogBeautySalonAutomation />} />
          <Route path="/blog/systems-integration-guide" element={<BlogSystemsIntegrationGuide />} />
          <Route path="/blog/ai-content-writing-google-rules" element={<BlogAiContentWritingGoogleRules />} />
          <Route path="/blog/supabase-vs-base44-backend-guide" element={<BlogSupabaseVsBase44BackendGuide />} />
          <Route path="/blog/lovable-vs-freelancer-cost-comparison" element={<BlogLovableVsFreelancerCostComparison />} />
          <Route path="/blog/automation-implementer-guide" element={<BlogAutomationImplementerGuide />} />
          <Route path="/blog/accountant-automation" element={<BlogAccountantAutomation />} />
          <Route path="/blog/ai-ecommerce-vs-shopify-2026" element={<BlogAiEcommerceVsShopify2026 />} />
          <Route path="/blog/github-vercel-lovable-stack-guide" element={<BlogGithubVercelLovableStackGuide />} />
          <Route path="/blog/insurance-agent-automation" element={<BlogInsuranceAgentAutomation />} />
          <Route path="/blog/ai-website-vs-development-agency" element={<BlogAiWebsiteVsDevelopmentAgency />} />
          <Route path="/blog/crm-whatsapp-email-integration" element={<BlogCRMWhatsAppEmailIntegration />} />
          <Route path="/blog/sales-person-automation" element={<BlogSalesPersonAutomation />} />
          <Route path="/blog/ai-landing-page-conversion-test" element={<BlogAiLandingPageConversionTest />} />
          <Route path="/blog/lovable-form-to-crm-automation" element={<BlogLovableFormToCrmAutomation />} />
          <Route path="/blog/dental-clinic-automation" element={<BlogDentalClinicAutomation />} />
          <Route path="/blog/base44-vs-wordpress-plugins" element={<BlogBase44VsWordPressPlugins />} />
          <Route path="/blog/lovable-base44-day-one-automations" element={<BlogLovableBase44DayOneAutomations />} />
          <Route path="/blog/lead-management-automation" element={<BlogLeadManagementAutomation />} />
          <Route path="/blog/ai-architect-portfolio-website" element={<BlogAiArchitectPortfolioWebsite />} />
          <Route path="/blog/website-automation-combined-roi" element={<BlogWebsiteAutomationCombinedRoi />} />
          <Route path="/blog/vibe-coding-business-owners-guide" element={<BlogVibeCodingBusinessOwnersGuide />} />
          <Route path="/blog/hey-digital-case-study-lovable-base44" element={<BlogHeyDigitalCaseStudyLovableBase44 />} />
          <Route path="/blog/business-process-improvement" element={<BlogBusinessProcessImprovement />} />
          <Route path="/blog/ecommerce-platform-decision-guide-2026" element={<BlogEcommercePlatformDecisionGuide2026 />} />
          <Route path="/blog/ecommerce-store-guide-2026" element={<BlogEcommerceStoreGuide2026 />} />
          <Route path="/blog/business-website-2026" element={<BlogBusinessWebsite2026 />} />
          <Route path="/blog/online-vs-physical-store" element={<BlogOnlineVsPhysicalStore />} />
          <Route path="/blog/make-com-automation-guide" element={<BlogMakeComAutomationGuide />} />
          <Route path="/blog/law-firm-website" element={<BlogLawFirmWebsite />} />
          <Route path="/blog/digital-solutions-business" element={<BlogDigitalSolutionsBusiness />} />
          <Route path="/blog/shopify-israel-guide" element={<BlogShopifyIsraelGuide />} />
          <Route path="/blog/whatsapp-marketing-strategies" element={<BlogWhatsappMarketingStrategies />} />
          <Route path="/blog/landing-page-conversion-guide" element={<BlogLandingPageConversionGuide />} />
          <Route path="/blog/smart-ai-agent-vs-bot" element={<BlogSmartAiAgentVsBot />} />
          <Route path="/blog/doctor-website-guide" element={<BlogDoctorWebsiteGuide />} />
          <Route path="/blog/google-ads-small-business" element={<BlogGoogleAdsSmallBusiness />} />
          <Route path="/blog/business-systems-integration" element={<BlogBusinessSystemsIntegration />} />
          <Route path="/blog/woocommerce-vs-shopify-israel" element={<BlogWoocommerceVsShopifyIsrael />} />
          <Route path="/blog/facebook-ads-business-2026" element={<BlogFacebookAdsBusiness2026 />} />
          <Route path="/blog/financial-advisor-website" element={<BlogFinancialAdvisorWebsite />} />
          <Route path="/blog/email-marketing-israel-guide" element={<BlogEmailMarketingIsraelGuide />} />
          <Route path="/blog/digital-transformation-guide" element={<BlogDigitalTransformationGuide />} />
          <Route path="/blog/small-business-website-cost" element={<BlogSmallBusinessWebsiteCost />} />
          <Route path="/blog/ecommerce-automation-processes" element={<BlogEcommerceAutomationProcesses />} />
          <Route path="/blog/digital-business-optimization" element={<BlogDigitalBusinessOptimization />} />
          <Route path="/blog/psychologist-coach-website" element={<BlogPsychologistCoachWebsite />} />
          <Route path="/blog/business-upgrade-without-hiring" element={<BlogBusinessUpgradeWithoutHiring />} />
          <Route path="/blog/monday-automations-guide" element={<BlogMondayAutomationsGuide />} />
          <Route path="/blog/spa-wellness-website" element={<BlogSpaWellnessWebsite />} />
          <Route path="/blog/social-media-automation" element={<BlogSocialMediaAutomation />} />
          <Route path="/blog/fashion-ecommerce-guide" element={<BlogFashionEcommerceGuide />} />
          <Route path="/blog/hubspot-israel-review" element={<BlogHubspotIsraelReview />} />
          <Route path="/blog/architect-interior-design-website" element={<BlogArchitectInteriorDesignWebsite />} />
          <Route path="/blog/tiktok-business-strategy" element={<BlogTiktokBusinessStrategy />} />
          </Route>
          <Route path="/industries" element={<Industries />} />
          <Route path="/industries/agencies" element={<IndustryAgencies />} />
          <Route path="/industries/coaches" element={<IndustryCoaches />} />
          <Route path="/industries/consultants" element={<IndustryConsultants />} />
          <Route path="/industries/ecommerce" element={<IndustryEcommerce />} />
          <Route path="/industries/real-estate" element={<IndustryRealEstate />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services/chatbots" element={<Chatbots />} />
          <Route path="/services/crm" element={<CRM />} />
          <Route path="/services/automation" element={<Automation />} />
          <Route path="/services/ai-agents" element={<AIAgents />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/cookies" element={<CookiePolicy />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/portal" element={<Portal />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};



/** Inner component that can use EngagementContext */
const AppInner = () => {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ScrollToTop />
      <ReelBackButton />
      <ErrorBoundary
        fallback={
          <div dir="rtl" className="min-h-screen flex items-center justify-center bg-background px-6">
            <div className="max-w-md text-center space-y-4">
              <h1 className="text-2xl font-semibold text-foreground">משהו השתבש</h1>
              <p className="text-muted-foreground">אירעה תקלה בטעינת הדף. נסו לרענן או לחזור לדף הבית.</p>
              <div className="flex gap-3 justify-center">
                <button onClick={() => window.location.reload()} className="cta-gradient">רענון</button>
                <a href="/" className="btn-outline">דף הבית</a>
              </div>
            </div>
          </div>
        }
      >
        <CinematicLayer />
        <NavbarWrapper />
        <div>
          <Suspense fallback={<DelayedLoading />}>
            <RoutesWithTransition />
          </Suspense>
        </div>
      </ErrorBoundary>
      <ChatBot />
      <AccessibilityButton />
      <CookieConsent />
      <ContactPopup />
      <FloatingIdeaWidget />
    </BrowserRouter>
  );
};

const detectReload = (): boolean => {
  try {
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    if (nav?.type === 'reload') return true;
    if (typeof performance.navigation !== 'undefined') {
      return (performance.navigation as { type: number }).type === 1;
    }
  } catch { /* ignore */ }
  return false;
};

const DelayedLoading = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 4000);
    return () => clearTimeout(t);
  }, []);
  if (!show) return null;
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#050B0D' }}>
      <span style={{
        fontFamily: '"IBM Plex Mono", monospace',
        fontWeight: 400,
        fontSize: 'clamp(13px, 2vw, 22px)',
        letterSpacing: '0.28em',
        textTransform: 'uppercase',
        color: '#4FE0C4',
        textShadow: '0 0 14px rgba(11,184,112,0.9), 0 0 30px rgba(11,184,112,0.4)',
        animation: 'eh-pulse 1.4s ease-in-out infinite',
      }}>
        loading
      </span>
    </div>
  );
};

const App = () => {
  const [showIntro, setShowIntro] = useState(() => {
    const skip = ['/login', '/portal', '/dashboard', '/auth'];
    return !skip.some(r => window.location.pathname.startsWith(r));
  });
  const [introDone, setIntroDone] = useState(() => {
    const skip = ['/login', '/portal', '/dashboard', '/auth'];
    return skip.some(r => window.location.pathname.startsWith(r));
  });

  // Reveals #root (index.html keeps the crawler snapshot hidden until the app has really mounted).
  useEffect(() => { document.documentElement.setAttribute('data-live', '1'); }, []);

  const handleIntroVisible  = () => setIntroDone(true);
  const handleIntroComplete = () => setShowIntro(false);

  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
        <ContactPopupProvider>
          <EngagementProvider>
            <TooltipProvider>
              {showIntro && <IntroScreen onVisible={handleIntroVisible} onComplete={handleIntroComplete} />}
              {/* data-app-ready: tooling hook only (static prerendering) — no visual/behavioral effect */}
              <div
                data-app-ready={introDone ? 'true' : 'false'}
                style={{ opacity: introDone ? 1 : 0, transition: 'opacity 0.3s ease-out' }}
              >
                <Toaster />
                <Sonner />
                <AppInner />
              </div>
            </TooltipProvider>
          </EngagementProvider>
        </ContactPopupProvider>
        </AuthProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
};

export default App;
