import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Mail, Phone, MapPin, Clock, ArrowRight, ShieldCheck, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';

/**
 * Design System: "Professional Corporate Studio" (Strict Light Mode)
 * Matches the system architecture aesthetic using exact slate color maps, 
 * balanced content boxes, and clean full-viewport optimization.
 */

const Contact = () => {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    scope: 'Custom Web Application Development',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    AOS.init({ duration: 750, once: true, easing: 'ease-out-quad' });
  }, []);

  useEffect(() => {
    const subjectParam = searchParams.get('subject');
    if (subjectParam) {
      setFormData(prev => ({
        ...prev,
        message: prev.message ? prev.message : `Subject: ${subjectParam}\n\n`
      }));
    }

    if (window.location.hash === '#contact-form') {
      const formEl = document.getElementById('contact-form');
      if (formEl) {
        setTimeout(() => {
          formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          const nameInput = document.getElementById('name');
          if (nameInput) nameInput.focus();
        }, 150);
      }
    }
  }, [searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const endpoint =
        import.meta.env.VITE_CONTACT_FORM_ENDPOINT ||
        'https://formsubmit.co/ajax/info@keyansoftware.com';

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company_organization: formData.organization,
          service_needed: formData.scope,
          message: formData.message,
          _subject: `New Project Inquiry: ${formData.name} - ${formData.organization || 'Website Lead'}`,
          _replyto: formData.email,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        throw new Error(data.message || 'Delivery service was unable to forward message.');
      }
    } catch (err) {
      console.error('Contact form delivery error:', err);
      setErrorMessage(
        'Could not send message automatically right now. You can try again or send directly using your email app.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const mailtoUrl = `mailto:info@keyansoftware.com?subject=${encodeURIComponent(
    `Project Inquiry: ${formData.name || 'New Client'} (${formData.organization || 'Keyan Website'})`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\nCompany / Organization: ${formData.organization}\nService Needed: ${formData.scope}\n\nProject Details:\n${formData.message}`
  )}`;

  return (
    <div className="antialiased min-h-screen bg-[#FFFFFF] text-[#0F172A] pt-24 sm:pt-28 pb-16 selection:bg-blue-100 selection:text-blue-800 font-body">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Fraunces:ital,opsz,wght@1,9..144,400&display=swap');
            .font-body { font-family: 'Inter', sans-serif; }
            .font-serif-editorial { font-family: 'Fraunces', serif; font-style: italic; }
            .box-shadow-subtle {
              box-shadow: 0 15px 35px -10px rgba(15, 23, 42, 0.05);
            }
          `,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* ===================== HEADER ZONE ===================== */}
        <div className="max-w-3xl mb-12 space-y-4" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E2E8F0] text-xs font-semibold uppercase tracking-wider text-[#2563EB] bg-[#EFF6FF]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Get in Touch</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0F172A] leading-tight">
            Let's build something <span className="text-[#1E40AF]">exceptional together.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#475569] max-w-2xl font-normal">
            Have an upcoming project, need software engineering support, or want an estimate? Fill out the form below, and our team will get back to you within 24 hours.
          </p>
        </div>

        {/* ===================== MAIN GRID PLATFORM ===================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start w-full">
          
          {/* LEFT PANEL: CHANNELS & METRICS */}
          <div className="lg:col-span-5 space-y-6" data-aos="fade-right">
            
            {/* Direct Contact Cards Container */}
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-6 space-y-6 box-shadow-subtle">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#475569] border-b border-[#E2E8F0] pb-3">Contact Information</h3>
              
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#475569]">Email Us</div>
                  <a href="mailto:info@keyansoftware.com" className="text-sm font-semibold text-[#0F172A] hover:text-[#2563EB] transition-colors">info@keyansoftware.com</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#475569]">Call / WhatsApp</div>
                  <a href="tel:+919600046460" className="text-sm font-semibold text-[#0F172A] hover:text-[#2563EB] transition-colors">+91 96000 46460</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#475569]">Office Address</div>
                  <a href="https://maps.google.com/?q=KP+Towers+No.159+Arcot+Road+Vadapalani+Chennai" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#0F172A] hover:text-[#2563EB] transition-colors block !no-underline">3rd floor, KP Towers, Vadapalani, Chennai, India</a>
                </div>
              </div>
            </div>

            {/* SLA Response Assurance Box */}
            <div className="border border-[#E2E8F0] rounded-xl p-5 bg-[#FFFFFF] flex items-start gap-4 box-shadow-subtle">
              <ShieldCheck className="w-5 h-5 text-[#2563EB] flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">Fast Response &amp; 100% Confidential</h4>
                <p className="text-xs text-[#475569] leading-relaxed mt-1">
                  We respect your privacy and execute strict Non-Disclosure Agreements (NDAs). You’ll speak directly with experienced software engineers, not a sales representative.
                </p>
              </div>
            </div>

          </div>

          {/* RIGHT PANEL: TRANSACTIONAL FORM BLOCK */}
          <div id="contact-form" className="lg:col-span-7 scroll-mt-28" data-aos="fade-left">
            <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-6 sm:p-8 box-shadow-subtle relative overflow-hidden">
              
              {isSubmitted ? (
                <div className="py-16 text-center space-y-4">
                  <div className="w-12 h-12 bg-[#EFF6FF] text-[#2563EB] rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0F172A]">Thank You! Message Sent</h3>
                  <p className="text-xs text-[#475569] max-w-sm mx-auto leading-relaxed">
                    Your inquiry has been successfully sent to <span className="font-semibold text-[#0F172A]">info@keyansoftware.com</span>. Our engineering team will review your requirements and respond within 24 hours.
                  </p>
                  <div className="pt-2">
                    <button 
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          organization: '',
                          scope: 'Custom Web Application Development',
                          message: ''
                        });
                      }}
                      className="text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer inline-block"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {errorMessage && (
                    <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>{errorMessage}</span>
                      </div>
                      <a
                        href={mailtoUrl}
                        className="inline-flex items-center justify-center font-bold text-xs text-white bg-blue-600 hover:bg-blue-700 px-3.5 py-1.5 rounded-md transition-colors shrink-0 !no-underline"
                      >
                        Send via Email App
                      </a>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-xs font-bold uppercase text-[#475569]">Your Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. John Doe"
                        className="w-full text-xs px-4 py-3 border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#2563EB] bg-[#FFFFFF] transition-colors"
                      />
                    </div>
                    
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-bold uppercase text-[#475569]">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. john@yourcompany.com"
                        className="w-full text-xs px-4 py-3 border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#2563EB] bg-[#FFFFFF] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label htmlFor="organization" className="text-xs font-bold uppercase text-[#475569]">Company / Organization</label>
                      <input
                        type="text"
                        id="organization"
                        name="organization"
                        required
                        value={formData.organization}
                        onChange={handleInputChange}
                        placeholder="e.g. Keyan Technologies"
                        className="w-full text-xs px-4 py-3 border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#2563EB] bg-[#FFFFFF] transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="scope" className="text-xs font-bold uppercase text-[#475569]">Service Needed</label>
                      <select
                        id="scope"
                        name="scope"
                        value={formData.scope}
                        onChange={handleInputChange}
                        className="w-full text-xs px-4 py-3 border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#2563EB] bg-[#FFFFFF] transition-colors cursor-pointer text-[#0F172A]"
                      >
                        <option value="Custom Web Application Development">Custom Web Application Development</option>
                        <option value="Mobile App Development">Mobile App Development (iOS & Android)</option>
                        <option value="Cloud Architecture & DevOps">Cloud Architecture & DevOps</option>
                        <option value="AI & Machine Learning">AI & Machine Learning Solutions</option>
                        <option value="Enterprise CRM & ERP">Enterprise CRM & ERP Platforms</option>
                        <option value="UI/UX & Product Design">UI/UX Design & Product Engineering</option>
                        <option value="General Consultation">General Technology Consultation</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs font-bold uppercase text-[#475569]">Project Details &amp; Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about your project, goals, preferred timeline, or questions you have..."
                      className="w-full text-xs px-4 py-3 border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#2563EB] bg-[#FFFFFF] transition-colors resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full group inline-flex items-center justify-center gap-2 bg-[#0F172A] text-white font-semibold text-xs py-3.5 rounded-lg shadow-md hover:bg-[#1E293B] disabled:bg-slate-500 disabled:cursor-not-allowed transition-all active:scale-98 tracking-wider uppercase cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;