import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { Mail, Phone, MapPin, CheckCircle, AlertCircle, Clock, Send } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Full name is required';
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s\-]{8,15}$/.test(formData.phone)) {
      tempErrors.phone = 'Please enter a valid contact number';
    }

    if (!formData.message.trim()) {
      tempErrors.message = 'Please type in your engineering requirement details';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      console.log('Submitting Contact Request:', formData);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Visual background details */}
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 reveal">
          <h2 className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-3">Get in Touch</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Consult With Our Machinery Experts
          </p>
          <p className="text-slate-400 text-sm mt-3">
            Fill out the form below or contact our sales and engineering offices directly for advice, quotes, and specifications.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact coordinates column */}
          <div className="lg:col-span-5 space-y-6 text-left reveal">
            <div className="p-8 rounded-3xl bg-slate-900 border border-white/5 space-y-8">
              <h3 className="text-xl font-bold text-white mb-2">Corporate Office</h3>
              
              <div className="space-y-6">
                {/* Physical Address */}
                <div className="flex gap-4">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-blue-400 shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm">Our Address</h4>
                    <p className="text-slate-400 text-xs sm:text-sm mt-1 leading-relaxed">
                      #10, 1st Main, 1st Cross, Doddanekundi Industrial Area, <br />
                      Opp to NGEF Ancillary, Mahadevapura Post, <br />
                      Bangalore - 560 048, Karnataka, India
                    </p>
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex gap-4">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-blue-400 shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm">Email Inquiries</h4>
                    <p className="text-slate-400 text-xs sm:text-sm mt-1 leading-relaxed">
                      <a href="mailto:info@instabizweb.com" className="hover:text-blue-400 transition-colors">
                        info@instabizweb.com
                      </a>
                    </p>
                  </div>
                </div>

                {/* Phone Call */}
                <div className="flex gap-4">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-blue-400 shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm">Direct Phone</h4>
                    <p className="text-slate-400 text-xs sm:text-sm mt-1 leading-relaxed">
                      <a href="tel:+919898124987" className="hover:text-blue-400 transition-colors">
                        +91 9898124987
                      </a>
                    </p>
                  </div>
                </div>

                {/* Working hours */}
                <div className="flex gap-4">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-blue-400 shrink-0">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm">Office Hours</h4>
                    <p className="text-slate-400 text-xs sm:text-sm mt-1 leading-relaxed">
                      Monday - Saturday: 9:00 AM - 6:30 PM <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Custom SVG Location Badge Map Frame */}
            <div className="p-6 rounded-3xl border border-white/5 bg-slate-900/40 backdrop-blur-sm relative overflow-hidden group hover:border-blue-500/10 transition-colors duration-300">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-blue-500/5 rounded-full blur-xl pointer-events-none" />
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-blue-500 animate-ping" />
                <span className="text-xs font-semibold text-slate-300 uppercase tracking-widest">Global Logistics Support</span>
              </div>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Shipped directly from Bangalore to clients nationwide with active, responsive logistics and Hydro Mech on-site setup teams.
              </p>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 bg-slate-900 border border-white/5 rounded-3xl p-8 shadow-2xl relative reveal">
            <h3 className="text-xl font-bold text-white text-left mb-6">Request Technical Pricing / Support</h3>

            {/* Submit responses */}
            {submitStatus === 'success' && (
              <div className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 flex items-start gap-3 text-left">
                <CheckCircle className="h-5 w-5 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm">Inquiry Transmitted Successfully!</h4>
                  <p className="text-xs text-green-400/80 mt-0.5">
                    Our sales engineers will review your request and get in touch within the next 24 working hours.
                  </p>
                </div>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-start gap-3 text-left">
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm">Transmission Failed</h4>
                  <p className="text-xs text-red-400/80 mt-0.5">
                    An error occurred. Please verify your details or contact us directly at info@instabizweb.com.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5 text-left">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className={`w-full bg-slate-950 border rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all ${
                    errors.name ? 'border-red-500/50' : 'border-white/10 focus:border-blue-500'
                  }`}
                />
                {errors.name && <span className="text-[11px] text-red-400 mt-1 block">{errors.name}</span>}
              </div>

              {/* Email & Phone Rows */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@company.com"
                    className={`w-full bg-slate-950 border rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all ${
                      errors.email ? 'border-red-500/50' : 'border-white/10 focus:border-blue-500'
                    }`}
                  />
                  {errors.email && <span className="text-[11px] text-red-400 mt-1 block">{errors.email}</span>}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 98981 24987"
                    className={`w-full bg-slate-950 border rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all ${
                      errors.phone ? 'border-red-500/50' : 'border-white/10 focus:border-blue-500'
                    }`}
                  />
                  {errors.phone && <span className="text-[11px] text-red-400 mt-1 block">{errors.phone}</span>}
                </div>
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Requirement Details
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Please describe your sheet metal thickness, width, profile types, or model numbers of interest..."
                  className={`w-full bg-slate-950 border rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all ${
                    errors.message ? 'border-red-500/50' : 'border-white/10 focus:border-blue-500'
                  }`}
                />
                {errors.message && <span className="text-[11px] text-red-400 mt-1 block">{errors.message}</span>}
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center justify-center gap-2.5 w-full bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-600 hover:to-indigo-600 text-white font-bold py-3.5 rounded-xl border border-blue-500/20 transition-all duration-300 disabled:opacity-50 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Transmitting Inquiry...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Inquiry
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
