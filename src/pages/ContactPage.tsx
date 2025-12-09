import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Calendar, Mail, Building, User } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    requirements: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you! We will contact you soon.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="pt-16">
      <section className="bg-gradient-to-br from-deep-indigo to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
              Let's build something amazing together
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Get started with Astita.ai today. Try our sandbox or schedule a personalized demo 
              with our team.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl p-8 shadow-xl"
            >
              <h2 className="text-3xl font-heading font-bold text-deep-indigo mb-6">
                Request a Demo
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-gray mb-2">
                    <User className="inline w-4 h-4 mr-2" />
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-accent focus:border-transparent outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-gray mb-2">
                    <Mail className="inline w-4 h-4 mr-2" />
                    Work Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-accent focus:border-transparent outline-none transition-all"
                    placeholder="john@company.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-gray mb-2">
                    <Building className="inline w-4 h-4 mr-2" />
                    Company Name *
                  </label>
                  <input
                    type="text"
                    name="company"
                    required
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-accent focus:border-transparent outline-none transition-all"
                    placeholder="Acme Corp"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-gray mb-2">
                    Project Requirements
                  </label>
                  <textarea
                    name="requirements"
                    value={formData.requirements}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-accent focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Tell us about your project and what you're looking to build..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-teal-accent text-white rounded-lg font-semibold hover:bg-teal-600 transition-all gradient-shadow flex items-center justify-center"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Request Demo
                </button>

                <p className="text-sm text-slate-gray text-center">
                  By submitting this form, you agree to our Privacy Policy and Terms of Service.
                </p>
              </form>
            </motion.div>

            {/* Info Cards */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-accent to-cyan-400 rounded-lg flex items-center justify-center mb-4">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-deep-indigo mb-3">
                  Schedule a Demo
                </h3>
                <p className="text-slate-gray mb-4">
                  Get a personalized walkthrough of Astita.ai with our team. We'll show you how 
                  to build, deploy, and scale AI agents for your specific use case.
                </p>
                <ul className="space-y-2 text-sm text-slate-gray">
                  <li className="flex items-start">
                    <span className="text-teal-accent mr-2">✓</span>
                    30-minute personalized demo
                  </li>
                  <li className="flex items-start">
                    <span className="text-teal-accent mr-2">✓</span>
                    Q&A with our experts
                  </li>
                  <li className="flex items-start">
                    <span className="text-teal-accent mr-2">✓</span>
                    Custom pricing discussion
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-deep-indigo to-slate-900 rounded-2xl p-8 shadow-xl text-white">
                <div className="w-12 h-12 bg-teal-accent/20 border border-teal-accent/30 rounded-lg flex items-center justify-center mb-4">
                  <Send className="w-6 h-6 text-teal-accent" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-3">
                  Try the Sandbox
                </h3>
                <p className="text-gray-300 mb-4">
                  Start building immediately with our free sandbox environment. No credit card required.
                </p>
                <button className="w-full px-6 py-3 bg-teal-accent text-white rounded-lg font-semibold hover:bg-teal-600 transition-all">
                  Access Sandbox
                </button>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <h3 className="text-xl font-heading font-bold text-deep-indigo mb-4">
                  Contact Information
                </h3>
                <div className="space-y-3 text-slate-gray">
                  <p>
                    <strong>Email:</strong> contact@astita.ai
                  </p>
                  <p>
                    <strong>Sales:</strong> sales@astita.ai
                  </p>
                  <p>
                    <strong>Support:</strong> support@astita.ai
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-heading font-bold text-deep-indigo text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {[
              {
                q: 'How long does it take to get started?',
                a: 'You can start building in minutes with our sandbox. For enterprise deployments, onboarding typically takes 1-2 weeks.'
              },
              {
                q: 'What kind of support do you offer?',
                a: 'We offer 24/7 support for enterprise customers, comprehensive documentation, and dedicated success managers for larger deployments.'
              },
              {
                q: 'Can I deploy on my own infrastructure?',
                a: 'Yes! Astita.ai supports cloud, private cloud, and on-premises deployments to meet your security and compliance requirements.'
              },
              {
                q: 'Do you offer custom integrations?',
                a: 'Absolutely. In addition to our 300+ pre-built connectors, we can build custom integrations for your specific needs.'
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-lg p-6"
              >
                <h3 className="text-lg font-bold text-deep-indigo mb-2">{faq.q}</h3>
                <p className="text-slate-gray">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
