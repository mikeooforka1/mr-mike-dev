import React, { useRef, useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import ContactInfo from './components/ContactInfo';
import ProjectInquiryForm from './components/ProjectInquiryForm';
import FAQSection from './components/FAQSection';
import ProjectBriefDownload from './components/ProjectBriefDownload';
import Icon from '../../components/AppIcon';

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState<{ error: boolean; text: string } | null>(null);
  const inFlight = useRef(false);
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  const requestCall = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      phone: String(data.get('phone') ?? ''),
      preferredAt: String(data.get('preferredAt') ?? ''),
      message: String(data.get('message') ?? ''),
      website: String(data.get('website') ?? '')
    };
    const start = new Date(values.preferredAt);
    if (!Number.isFinite(start.getTime()) || start <= new Date()) {
      setNotice({ error: true, text: 'Please choose a future date and time.' });
      return;
    }
    inFlight.current = true;
    setSending(true);
    setNotice(null);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 25000);
    try {
      if (values.website) throw new Error('Unable to accept this request.');
      const formatTime = (zone: string) => new Intl.DateTimeFormat('en-GB', {
        timeZone: zone, dateStyle: 'full', timeStyle: 'short'
      }).format(start);
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: 'f1d6166a-9c1f-4337-9491-d6bacdd3d70f',
          subject: 'New Discovery Call Request | Mr Mike Technologies',
          from_name: 'Mr Mike Technologies - Call Requests',
          name: values.name.trim(),
          email: values.email.trim(),
          replyto: values.email.trim(),
          phone: values.phone.trim() || 'Not provided',
          request_type: 'Discovery call - pending confirmation',
          preferred_date_and_time: formatTime(timeZone),
          visitor_timezone: timeZone,
          lagos_date_and_time: `${formatTime('Africa/Lagos')} (WAT / UTC+1)`,
          utc_date_and_time: start.toISOString(),
          duration: '30 minutes',
          message: values.message.trim(),
          booking_status: 'Please reply to confirm availability and meeting details.',
          botcheck: false
        })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success !== true) {
        throw new Error(result.message || 'Unable to send your request. Please email mikeoforka7@gmail.com.');
      }
      setNotice({ error: false, text: 'Your call request has been emailed to Mr Mike. Your time is pending confirmation by email.' });
      form.reset();
    } catch (error) {
      setNotice({ error: true, text: error instanceof Error && error.name === 'AbortError'
        ? 'The request timed out. Delivery could not be confirmed. Please email mikeoforka7@gmail.com before retrying.'
        : (error instanceof Error ? error.message : String(error)) || 'Connection failed. Please try again or contact me by email.' });
    } finally {
      window.clearTimeout(timeout);
      inFlight.current = false;
      setSending(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact - Start Your Project | Mr Mike Technologies</title>
        <meta 
          name="description" 
          content="Ready to start your project? Contact Mr Mike Technologies for full-stack development services. Get in touch for web applications, technical consulting, and production-ready solutions." 
        />
        <meta name="keywords" content="contact developer, hire full-stack developer, project inquiry, web development consultation, technical consulting, Mr Mike Technologies" />
        <meta name="author" content="Oforka Michael Chinonso" />
        <meta property="og:site_name" content="Mr Mike Technologies" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Contact Mr Mike Technologies | Start a Software Project" />
        <meta property="og:description" content="Contact Oforka Michael Chinonso about full-stack development, web applications, and technical consulting." />
        <meta property="og:url" content="https://mr-mike-dev.vercel.app/contact" />
        <meta property="og:image" content="https://mr-mike-dev.vercel.app/assets/images/my-pic6.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://mr-mike-dev.vercel.app/contact" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-20 lg:pt-24">
          <section className="py-12 md:py-16 lg:py-20 px-4 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <Breadcrumbs />

              <div className="text-center mb-12 md:mb-16 lg:mb-20">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                  <div className="w-2 h-2 rounded-full bg-success animate-pulse-glow" />
                  <span className="text-sm md:text-base font-medium text-primary">
                    Available for New Projects
                  </span>
                </div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold font-heading text-foreground mb-4 md:mb-6">
                  Let's Build Something
                  <span className="block text-primary mt-2">Amazing Together</span>
                </h1>
                <p className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  Ready to transform your vision into a production-ready solution? I'm here to help you build scalable, high-performance applications that drive real business results.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16 md:mb-20 lg:mb-24">
                <ContactInfo />
                <ProjectInquiryForm />
              </div>

              <div className="mb-16 md:mb-20 lg:mb-24">
                <ProjectBriefDownload />
              </div>

              <div className="mb-16 md:mb-20 lg:mb-24">
                <FAQSection />
              </div>

              <div className="p-8 md:p-10 lg:p-12 rounded-lg bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/20">
                <div className="max-w-3xl mx-auto text-center">
                  <div className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary/20 mx-auto mb-6">
                    <Icon name="Rocket" size={40} color="var(--color-primary)" />
                  </div>
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold font-heading text-foreground mb-4">
                    Ready to Get Started?
                  </h2>
                  <p className="text-base md:text-lg text-muted-foreground mb-8">
                    Whether you have a detailed project brief or just an idea, I'm here to help you navigate the development process from concept to launch.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                      href="mailto:mikeoforka7@gmail.com"
                      className="inline-flex items-center justify-center gap-2 px-6 md:px-8 py-3 md:py-4 rounded-lg font-bold bg-primary text-primary-foreground hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 text-sm md:text-base w-full sm:w-auto"
                    >
                      <Icon name="Mail" size={20} />
                      <span>Send Email</span>
                    </a>
                    <a
                      href="#schedule-call"
                      onClick={() => formRef.current?.querySelector("input")?.focus()}
                      className="inline-flex items-center justify-center gap-2 px-6 md:px-8 py-3 md:py-4 rounded-lg font-bold bg-card text-foreground border border-border hover:border-primary hover:shadow-lg transition-all duration-300 text-sm md:text-base w-full sm:w-auto"
                    >
                      <Icon name="Calendar" size={20} />
                      <span>Schedule Call</span>
                    </a>
                  </div>
                </div>
              </div>

              <section id="schedule-call" aria-labelledby="schedule-call-title" className="scroll-mt-28 mt-12 p-6 md:p-10 rounded-lg bg-card border border-border">
                <h2 id="schedule-call-title" className="text-2xl font-bold mb-3">Schedule a discovery call</h2>
                <p className="text-sm text-muted-foreground mb-6">Request a free 30-minute consultation. I will confirm availability and meeting details by email. Times below use your timezone: {timeZone}.</p>
                <form ref={formRef} onSubmit={requestCall} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <label className="block text-sm font-medium">Full name
                      <input name="name" required autoComplete="name" maxLength={100} className="mt-2 w-full rounded-lg border border-border bg-background p-3" />
                    </label>
                    <label className="block text-sm font-medium">Email address
                      <input name="email" type="email" required autoComplete="email" maxLength={254} className="mt-2 w-full rounded-lg border border-border bg-background p-3" />
                    </label>
                    <label className="block text-sm font-medium">Preferred date and time
                      <input 
                        name="preferredAt" 
                        type="datetime-local" 
                        required 
                        min={new Date().toISOString().slice(0, 16)}
                        className="mt-2 w-full min-w-0 rounded-lg border border-border bg-background p-3 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50" 
                      />
                      <span className="block mt-1 text-xs text-muted-foreground">Click the picker icon to select date and time easily.</span>
                    </label>
                    <label className="block text-sm font-medium">Phone / WhatsApp (optional)
                      <input name="phone" type="tel" autoComplete="tel" maxLength={40} className="mt-2 w-full rounded-lg border border-border bg-background p-3" />
                    </label>
                  </div>
                  <label className="block text-sm font-medium">What would you like to discuss?
                    <textarea name="message" required minLength={10} maxLength={3000} rows={4} className="mt-2 w-full rounded-lg border border-border bg-background p-3" />
                  </label>
                  <div hidden aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
                  <p className="text-xs text-muted-foreground">Your details will be emailed to Mr Mike to respond to this request.</p>
                  <button type="submit" disabled={sending} aria-busy={sending} className="w-full sm:w-auto px-6 py-3 rounded-lg bg-primary text-primary-foreground font-bold disabled:opacity-60">
                    {sending ? 'Sending request...' : 'Request a call'}
                  </button>
                  {notice && <p role={notice.error ? 'alert' : 'status'} className={notice.error ? 'text-sm text-red-600' : 'text-sm text-foreground'}>{notice.text}</p>}
                </form>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-12 md:mt-16">
                <div className="p-6 rounded-lg bg-card border border-border text-center">
                  <div className="flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-lg bg-primary/10 mx-auto mb-4">
                    <Icon name="Clock" size={28} color="var(--color-primary)" />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold font-heading text-foreground mb-2">
                    Fast Response
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground">
                    Get a reply within 24 hours on business days
                  </p>
                </div>

                <div className="p-6 rounded-lg bg-card border border-border text-center">
                  <div className="flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-lg bg-primary/10 mx-auto mb-4">
                    <Icon name="Shield" size={28} color="var(--color-primary)" />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold font-heading text-foreground mb-2">
                    Confidential
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground">
                    Your project details are always protected
                  </p>
                </div>

                <div className="p-6 rounded-lg bg-card border border-border text-center">
                  <div className="flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-lg bg-primary/10 mx-auto mb-4">
                    <Icon name="MessageSquare" size={28} color="var(--color-primary)" />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold font-heading text-foreground mb-2">
                    No Pressure
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground">
                    Free consultation with no obligation to proceed
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Contact;