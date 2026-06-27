import React, { useState } from 'react';
import { useLanguage } from '../LanguageContext';
import { MapPin, Phone, Mail, Send, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const Contact = () => {
  const { t } = useLanguage();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle local state confirmation.
  // Netlify intercepts standard POST form submissions in static sites.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    // For netlify static processing to work perfectly, standard HTML submission is great,
    // or we can handle it via fetch() POST so it feels premium and seamless!
    e.preventDefault();
    
    const encode = (data: Record<string, string>) => {
      return Object.keys(data)
        .map(key => encodeURIComponent(key) + "=" + encodeURIComponent(data[key]))
        .join("&");
    };

    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: encode({ "form-name": "contact", ...formData })
    })
      .then(() => {
        setFormSubmitted(true);
        setFormData({ name: '', email: '', phone: '', message: '' });
      })
      .catch(error => console.error(error));
  };

  return (
    <section id="contact" className="py-20 bg-pink-900 text-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-pink-300 font-semibold text-sm tracking-wider uppercase inline-block mb-3">Connect</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {t.contact.title}
          </h2>
          <p className="mt-4 text-lg text-pink-100">
            {t.contact.subtitle}
          </p>
          <div className="mt-4 h-1 w-20 bg-pink-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          {/* Info Panels */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-start p-6 bg-pink-800/40 rounded-2xl border border-pink-700/30">
                <MapPin className="w-6 h-6 mr-4 text-pink-300 shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold mb-2">Office Address</h3>
                  <p className="text-pink-100 text-sm leading-relaxed">{t.contact.address}</p>
                </div>
              </div>
              
              <div className="flex items-start p-6 bg-pink-800/40 rounded-2xl border border-pink-700/30">
                <Mail className="w-6 h-6 mr-4 text-pink-300 shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold mb-2">Email Us</h3>
                  <p className="text-pink-100 text-sm">{t.contact.email}</p>
                </div>
              </div>
              
              <div className="flex items-start p-6 bg-pink-800/40 rounded-2xl border border-pink-700/30">
                <Phone className="w-6 h-6 mr-4 text-pink-300 shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold mb-2">Phone Numbers</h3>
                  <p className="text-pink-100 text-sm leading-relaxed">{t.contact.phone}</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-pink-950/40 rounded-2xl border border-pink-800/50 mt-6 lg:mt-0 text-center lg:text-left">
              <span className="text-xs font-semibold tracking-wider text-pink-300 uppercase block mb-1">Deployment Ready</span>
              <p className="text-xs text-pink-200/80 leading-relaxed">
                {t.contact.formSubmitNetlify}
              </p>
            </div>
          </div>

          {/* Netlify Form */}
          <div className="lg:col-span-7">
            <div className="bg-white text-gray-900 rounded-3xl p-8 shadow-xl border border-pink-100/10">
              
              {formSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-6" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Submission Received</h3>
                  <p className="text-gray-600 max-w-md mx-auto leading-relaxed">
                    {t.contact.formSuccess}
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="mt-8 px-6 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-full text-sm font-semibold transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form 
                  name="contact" 
                  method="POST" 
                  data-netlify="true" 
                  netlify-honeypot="bot-field"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  {/* Hidden inputs needed for Netlify form processing */}
                  <input type="hidden" name="form-name" value="contact" />
                  <div className="hidden">
                    <label>Don’t fill this out if you’re human: <input name="bot-field" /></label>
                  </div>

                  <div>
                    <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">{t.contact.formName}</label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-pink-500 focus:bg-white transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">{t.contact.formEmail}</label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-pink-500 focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-2">{t.contact.formPhone}</label>
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-pink-500 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">{t.contact.formMessage}</label>
                    <textarea
                      name="message"
                      id="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Your message details here..."
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-pink-500 focus:bg-white transition-colors resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center px-6 py-4 border border-transparent text-base font-bold rounded-xl text-white bg-pink-600 hover:bg-pink-700 transition-colors shadow-lg hover:shadow-xl"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    {t.contact.formSubmit}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
