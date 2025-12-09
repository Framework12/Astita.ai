import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Building2, CheckCircle, ArrowRight, Users } from 'lucide-react';

const ClientsPage = () => {
  const clients = [
    {
      name: 'MedBank',
      logo: 'https://media.licdn.com/dms/image/v2/D4E0BAQGOJhK6NAsmZQ/company-logo_200_200/company-logo_200_200/0/1714229673277/medbank_logo?e=1766620800&v=beta&t=E2Orn5uDEUPCdVTDL5GceSDkPbT39zMJGeLaphtqtV8',
      industry: 'Healthcare & Medical',
      description: 'Leading healthcare organization leveraging AI agents to transform patient care and operational efficiency.',
      results: [
        '40% reduction in administrative workload',
        'Improved patient response time by 60%',
        'Automated 80% of routine inquiries',
        'Enhanced data accuracy and compliance'
      ],
      testimonial: {
        quote: 'Astita.ai has revolutionized how we handle patient interactions and streamline our healthcare operations. The platform\'s reliability and ease of use have been game-changing for our team.',
        author: 'Healthcare Operations Team',
        role: 'MedBank'
      }
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-deep-indigo to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-block mb-4 px-4 py-2 bg-teal-accent/20 border border-teal-accent/30 rounded-full text-teal-accent text-sm font-medium">
              <Users className="inline w-4 h-4 mr-2" />
              Our Clients
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
              Trusted by leading enterprises
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              See how organizations across industries are transforming their operations with Astita.ai's 
              intelligent AI agents and workflow automation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '50+', label: 'Enterprise Clients' },
              { number: '1M+', label: 'AI Interactions Daily' },
              { number: '99.9%', label: 'Uptime SLA' },
              { number: '60%', label: 'Average Efficiency Gain' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-4xl md:text-5xl font-heading font-bold text-teal-accent mb-2">
                  {stat.number}
                </div>
                <div className="text-slate-gray">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Showcase */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-deep-indigo mb-4">
              Client Success Stories
            </h2>
            <p className="text-xl text-slate-gray max-w-3xl mx-auto">
              Discover how our clients are achieving remarkable results with Astita.ai
            </p>
          </motion.div>

          {clients.map((client, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden mb-12"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Side - Client Info */}
                <div className="p-8 lg:p-12">
                  <div className="flex items-center space-x-4 mb-6">
                    <img 
                      src={client.logo} 
                      alt={`${client.name} Logo`}
                      className="w-20 h-20 rounded-xl object-contain bg-gray-50 p-2"
                    />
                    <div>
                      <h3 className="text-3xl font-heading font-bold text-deep-indigo">
                        {client.name}
                      </h3>
                      <p className="text-slate-gray flex items-center">
                        <Building2 className="w-4 h-4 mr-2" />
                        {client.industry}
                      </p>
                    </div>
                  </div>

                  <p className="text-lg text-slate-gray mb-8">
                    {client.description}
                  </p>

                  <div className="space-y-4">
                    <h4 className="text-xl font-heading font-bold text-deep-indigo mb-4">
                      Key Results
                    </h4>
                    {client.results.map((result, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-teal-accent flex-shrink-0 mt-1" />
                        <span className="text-slate-gray">{result}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Side - Testimonial */}
                <div className="bg-gradient-to-br from-deep-indigo to-slate-900 p-8 lg:p-12 flex flex-col justify-center">
                  <div className="text-teal-accent text-6xl font-serif mb-4">"</div>
                  <blockquote className="text-xl text-white mb-6 leading-relaxed">
                    {client.testimonial.quote}
                  </blockquote>
                  <div className="border-t border-white/20 pt-6">
                    <p className="text-white font-semibold">{client.testimonial.author}</p>
                    <p className="text-gray-400">{client.testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-deep-indigo mb-4">
              Serving diverse industries
            </h2>
            <p className="text-xl text-slate-gray max-w-3xl mx-auto">
              Our AI platform adapts to your industry's unique needs
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              'Healthcare',
              'Financial Services',
              'E-commerce',
              'Manufacturing',
              'Technology',
              'Retail',
              'Education',
              'Logistics'
            ].map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-gray-50 rounded-xl p-6 text-center hover:bg-teal-accent/10 hover:border-teal-accent border border-gray-200 transition-all"
              >
                <Building2 className="w-8 h-8 text-teal-accent mx-auto mb-3" />
                <p className="font-semibold text-deep-indigo">{industry}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-teal-accent to-cyan-400 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
              Join our growing list of successful clients
            </h2>
            <p className="text-xl mb-10 text-white/90">
              See how Astita.ai can transform your business operations with intelligent AI agents
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-teal-accent rounded-lg font-semibold hover:bg-gray-100 transition-all shadow-xl"
              >
                Request a Demo
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-deep-indigo text-white rounded-lg font-semibold hover:bg-slate-900 transition-all"
              >
                Contact Sales
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ClientsPage;
