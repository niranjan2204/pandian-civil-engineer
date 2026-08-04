import { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Map,
  Send,
  User,
  AtSign,
  Building2,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '94881 22397',
    href: 'tel:+919488122397',
    action: 'Call',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat with us',
    href: 'https://wa.me/919488122397?text=Hello%20Mr.%20Pandian,%20I%20would%20like%20to%20discuss%20a%20civil%20engineering%20project.',
    action: 'WhatsApp',
    external: true,
    color: 'from-green-500 to-green-600',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'pandiancivilian@gmail.com',
    href: 'mailto:pandiancivilian@gmail.com',
    action: 'Email',
    color: 'from-gold-500 to-gold-600',
  },
  {
    icon: Map,
    label: 'Location',
    value: 'Chennai, Tamil Nadu',
    href: 'https://www.google.com/maps/search/AP1273+2nd+Floor+77th+Street+12th+Sector+KK+Nagar+Chennai+600078',
    action: 'Directions',
    external: true,
    color: 'from-rose-500 to-rose-600',
  },
];

const projectTypes = [
  'Residential Building',
  'Commercial Building',
  'Road / Highway',
  'Bridge',
  'Industrial Building',
  'Water Supply / Drainage',
  'Other',
];

export default function Contact() {
  const [ref, isVisible] = useScrollReveal(0.08);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    projectType: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^\d{10}$/.test(formData.phone.replace(/\s/g, '')))
      newErrors.phone = 'Enter a valid 10-digit number';
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = 'Enter a valid email';
    if (!formData.projectType) newErrors.projectType = 'Select a project type';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
      setTimeout(() => {
        setFormData({ name: '', phone: '', email: '', projectType: '', message: '' });
        setErrors({});
        setIsSubmitted(false);
      }, 4000);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-navy-900 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 blueprint-bg-dark" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/3 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gold-500/2 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 md:mb-18">
          <div className="inline-flex items-center gap-2 glass-card rounded-full px-5 py-2 mb-5">
            <div className="w-1.5 h-1.5 bg-gold-400 rounded-full" />
            <span className="text-gold-400 text-sm font-semibold tracking-wide">Get In Touch</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4">
            Contact <span className="gradient-text">Us</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Ready to start your project? Get in touch for a consultation
          </p>
          <div className="section-divider mt-6" />
        </div>

        <div ref={ref} className={`reveal ${isVisible ? 'visible' : ''}`}>
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Contact Info - Left */}
            <div className="lg:col-span-2 space-y-5">
              {/* Contact cards */}
              {contactInfo.map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-4 glass-card rounded-2xl p-4 hover:bg-white/12 transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform shadow-lg`}>
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-0.5">
                      {item.label}
                    </div>
                    <div className="text-white font-semibold text-sm truncate">
                      {item.value}
                    </div>
                  </div>
                  <div className="text-gold-400 text-xs font-semibold uppercase tracking-wider shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.action} →
                  </div>
                </a>
              ))}

              {/* Address Card */}
              <div className="glass-card rounded-2xl p-6 mt-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gold-500 rounded-xl flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-navy-900" />
                  </div>
                  <h3 className="text-white font-heading font-bold">Office Address</h3>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed pl-[52px]">
                  AP1273, 2nd Floor,
                  <br />
                  77th Street, 12th Sector,
                  <br />
                  KK Nagar,
                  <br />
                  Chennai 600078,
                  <br />
                  Tamil Nadu, India
                </p>
              </div>
            </div>

            {/* Contact Form - Right */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-3xl p-6 md:p-8 lg:p-10 shadow-2xl shadow-navy-950/30 relative overflow-hidden">
                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-bl-full" />

                {/* Success state */}
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-6 animate-scale-in">
                      <CheckCircle2 className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-navy-900 mb-3">
                      Thank You!
                    </h3>
                    <p className="text-gray-500 text-base max-w-sm mx-auto mb-4">
                      Your enquiry has been received. This is a demo form — please call
                      <strong className="text-navy-900"> 94881 22397 </strong>
                      or use WhatsApp for immediate assistance.
                    </p>
                  </div>
                ) : (
                  <>
                    <h3 className="font-heading text-xl font-bold text-navy-900 mb-2 relative">
                      Send an Enquiry
                    </h3>
                    <p className="text-gray-400 text-sm mb-8">Fill in the details and we'll get back to you</p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      {/* Name & Phone */}
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="flex items-center gap-1.5 text-sm font-semibold text-navy-900 mb-2"
                          >
                            <User className="w-3.5 h-3.5 text-gray-400" />
                            Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            id="contact-name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your full name"
                            className={`w-full px-4 py-3.5 rounded-xl border-2 ${
                              errors.name ? 'border-red-400' : 'border-gray-200 focus:border-gold-500'
                            } bg-gray-50 text-navy-900 text-sm focus:outline-none transition-all placeholder:text-gray-400`}
                          />
                          {errors.name && <p className="text-red-500 text-xs mt-1.5">{errors.name}</p>}
                        </div>
                        <div>
                          <label
                            htmlFor="contact-phone"
                            className="flex items-center gap-1.5 text-sm font-semibold text-navy-900 mb-2"
                          >
                            <Phone className="w-3.5 h-3.5 text-gray-400" />
                            Phone <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="tel"
                            id="contact-phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="10-digit mobile number"
                            className={`w-full px-4 py-3.5 rounded-xl border-2 ${
                              errors.phone ? 'border-red-400' : 'border-gray-200 focus:border-gold-500'
                            } bg-gray-50 text-navy-900 text-sm focus:outline-none transition-all placeholder:text-gray-400`}
                          />
                          {errors.phone && <p className="text-red-500 text-xs mt-1.5">{errors.phone}</p>}
                        </div>
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="flex items-center gap-1.5 text-sm font-semibold text-navy-900 mb-2"
                        >
                          <AtSign className="w-3.5 h-3.5 text-gray-400" />
                          Email
                        </label>
                        <input
                          type="email"
                          id="contact-email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          className={`w-full px-4 py-3.5 rounded-xl border-2 ${
                            errors.email ? 'border-red-400' : 'border-gray-200 focus:border-gold-500'
                          } bg-gray-50 text-navy-900 text-sm focus:outline-none transition-all placeholder:text-gray-400`}
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1.5">{errors.email}</p>}
                      </div>

                      {/* Project Type */}
                      <div>
                        <label
                          htmlFor="contact-project"
                          className="flex items-center gap-1.5 text-sm font-semibold text-navy-900 mb-2"
                        >
                          <Building2 className="w-3.5 h-3.5 text-gray-400" />
                          Project Type <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="contact-project"
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleChange}
                          className={`w-full px-4 py-3.5 rounded-xl border-2 ${
                            errors.projectType ? 'border-red-400' : 'border-gray-200 focus:border-gold-500'
                          } bg-gray-50 text-navy-900 text-sm focus:outline-none transition-all appearance-none cursor-pointer`}
                        >
                          <option value="">Select project type</option>
                          {projectTypes.map((type) => (
                            <option key={type} value={type}>{type}</option>
                          ))}
                        </select>
                        {errors.projectType && <p className="text-red-500 text-xs mt-1.5">{errors.projectType}</p>}
                      </div>

                      {/* Message */}
                      <div>
                        <label
                          htmlFor="contact-message"
                          className="flex items-center gap-1.5 text-sm font-semibold text-navy-900 mb-2"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-gray-400" />
                          Message <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={4}
                          placeholder="Describe your project requirements..."
                          className={`w-full px-4 py-3.5 rounded-xl border-2 ${
                            errors.message ? 'border-red-400' : 'border-gray-200 focus:border-gold-500'
                          } bg-gray-50 text-navy-900 text-sm focus:outline-none transition-all resize-none placeholder:text-gray-400`}
                        />
                        {errors.message && <p className="text-red-500 text-xs mt-1.5">{errors.message}</p>}
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        className="w-full group flex items-center justify-center gap-2.5 bg-navy-900 hover:bg-navy-800 text-white px-8 py-4 rounded-xl font-bold text-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
                      >
                        <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        Send Enquiry
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
