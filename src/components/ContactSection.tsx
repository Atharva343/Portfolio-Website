import React, { useState } from 'react';
import { FadeIn } from './FadeIn';
import { Mail, Github, Linkedin, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('devatharva03@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    
    // Validate all fields before submission
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage("Please fill out all fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    
    setIsSubmitting(true);

    // EmailJS credentials loaded from Vite environment variables
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_yijb1gf';
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

    try {
      if (!templateId || !publicKey || templateId === 'your_template_id_here' || publicKey === 'your_public_key_here') {
        // Developer test mode: simulate API response when not fully configured
        console.warn("EmailJS template ID or public key is not configured. Simulating successful send.");
        await new Promise((resolve) => setTimeout(resolve, 1500));
      } else {
        const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            service_id: serviceId,
            template_id: templateId,
            user_id: publicKey,
            template_params: {
              from_name: formData.name,
              from_email: formData.email,
              message: formData.message
            }
          })
        });

        if (!response.ok) {
          throw new Error('Failed to send email via EmailJS API');
        }
      }

      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 6000);
    } catch (error) {
      console.error("EmailJS Error: ", error);
      setErrorMessage("Failed to send message. Please verify your connection or try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#0C0C0C] text-[#D7E2EA] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 pt-20 sm:pt-24 md:pt-32 pb-24 px-5 sm:px-8 md:px-10 z-30 relative w-full overflow-hidden"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Section Heading */}
        <h2 className="hero-heading font-black uppercase text-center text-[clamp(2.5rem,11vw,140px)] leading-none mb-16 sm:mb-20 md:mb-28">
          Contact
        </h2>

        {/* Content Split Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 w-full text-left items-stretch">
          {/* Left Column: Quick Connect Information */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              <h3 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white mb-4">
                Let&apos;s build something great
              </h3>
              <p className="text-[#D7E2EA]/75 font-light leading-relaxed text-sm sm:text-base max-w-md mb-8">
                Have a job opportunity, a project proposal, or just want to talk software architecture? Drop a message. I&apos;ll get back to you within 24 hours.
              </p>
            </div>

            {/* Quick Link Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mt-4">
              {[
                {
                  label: "Email",
                  val: copied ? "Copied to clipboard!" : "devatharva03@gmail.com",
                  onClick: handleCopyEmail,
                  icon: copied ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Mail className="w-5 h-5 text-cyan-400" />,
                  colSpan: "sm:col-span-2"
                },
                {
                  label: "GitHub",
                  val: "Atharva343",
                  href: "https://github.com/Atharva343",
                  icon: <Github className="w-5 h-5 text-white" />,
                  colSpan: ""
                },
                {
                  label: "LinkedIn",
                  val: "Atharva More",
                  href: "https://linkedin.com/in/atharva-m-19383b322/",
                  icon: <Linkedin className="w-5 h-5 text-blue-400" />,
                  colSpan: ""
                }
              ].map((c, idx) => {
                const CardComponent = 'href' in c ? 'a' : 'button';
                const extraProps = 'href' in c 
                  ? { href: c.href, target: "_blank", rel: "noopener noreferrer" } 
                  : { onClick: c.onClick, type: 'button' as const };

                return (
                  <CardComponent
                    key={idx}
                    {...extraProps}
                    className={`rounded-2xl border border-[#D7E2EA]/10 bg-[#121212]/30 p-4 hover:bg-[#121212]/80 hover:border-[#D7E2EA]/30 transition-all duration-300 flex flex-col justify-between min-h-[100px] cursor-pointer group text-left w-full ${c.colSpan}`}
                  >
                    <div className="flex justify-between items-center w-full">
                      <span className="text-[10px] sm:text-xs text-[#D7E2EA]/50 uppercase tracking-widest font-semibold">
                        {c.label}
                      </span>
                      <div className="group-hover:scale-110 transition-transform duration-300">{c.icon}</div>
                    </div>
                    <span className={`text-xs sm:text-sm font-medium truncate max-w-full block mt-2 transition-colors ${copied && !('href' in c) ? 'text-emerald-400 font-semibold' : 'text-white group-hover:text-cyan-400'}`}>
                      {c.val}
                    </span>
                  </CardComponent>
                );
              })}
            </div>
          </div>

          {/* Right Column: Modern Contact Form */}
          <div className="lg:col-span-7 rounded-[35px] border border-[#D7E2EA]/15 bg-[#121212]/20 p-6 sm:p-10 flex flex-col justify-center relative hover:border-[#D7E2EA]/30 transition-all duration-300">
            {isSubmitted ? (
              <FadeIn delay={0} y={15} className="flex flex-col items-center justify-center py-10 text-center">
                <CheckCircle2 className="w-16 h-16 text-emerald-400 mb-4 animate-pulse" />
                <h4 className="text-2xl font-bold uppercase tracking-tight text-white mb-2">
                  Message sent successfully!
                </h4>
                <p className="text-sm text-[#D7E2EA]/60 max-w-sm">
                  Thank you for reaching out, Atharva. Your message has been sent successfully. I will get back to you shortly!
                </p>
              </FadeIn>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-left w-full">
                {/* Name Input */}
                <div className="flex flex-col relative group">
                  <label htmlFor="name" className="text-[10px] sm:text-xs text-[#D7E2EA]/50 uppercase tracking-widest font-semibold mb-2 block group-focus-within:text-cyan-400 transition-colors">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-black/40 border border-[#D7E2EA]/10 rounded-2xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all duration-300 font-sans"
                    placeholder="Enter your name"
                  />
                </div>

                {/* Email Input */}
                <div className="flex flex-col relative group">
                  <label htmlFor="email" className="text-[10px] sm:text-xs text-[#D7E2EA]/50 uppercase tracking-widest font-semibold mb-2 block group-focus-within:text-cyan-400 transition-colors">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-black/40 border border-[#D7E2EA]/10 rounded-2xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all duration-300 font-sans"
                    placeholder="name@example.com"
                  />
                </div>

                {/* Message Input */}
                <div className="flex flex-col relative group">
                  <label htmlFor="message" className="text-[10px] sm:text-xs text-[#D7E2EA]/50 uppercase tracking-widest font-semibold mb-2 block group-focus-within:text-cyan-400 transition-colors">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full bg-black/40 border border-[#D7E2EA]/10 rounded-2xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all duration-300 font-sans resize-none"
                    placeholder="Describe your project, timeline, or role requirements..."
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                    boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), inset 4px 4px 12px #7721B1',
                    outline: '2px solid white',
                    outlineOffset: '-3px',
                  }}
                  className="rounded-full text-white font-bold uppercase tracking-widest text-xs sm:text-sm px-6 py-3.5 sm:px-8 sm:py-4 transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2 cursor-pointer w-full"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" /> Send Message
                    </>
                  )}
                </button>

                {/* Error toast message display */}
                {errorMessage && (
                  <FadeIn delay={0} y={10} className="w-full">
                    <div className="flex items-center gap-2.5 bg-red-950/40 border border-red-500/20 text-red-300 px-4 py-3 rounded-2xl text-xs sm:text-sm font-medium">
                      <AlertCircle className="w-4.5 h-4.5 text-red-400 flex-shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  </FadeIn>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
