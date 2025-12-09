import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const IntegrationLogos = () => {
  const integrations = [
    'Salesforce', 'Slack', 'Microsoft', 'Google', 'AWS', 
    'Snowflake', 'MongoDB', 'PostgreSQL', 'Stripe', 'Zendesk',
    'HubSpot', 'Jira'
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block mb-4 px-6 py-2 bg-gradient-to-r from-teal-accent/10 to-cyan-400/10 border border-teal-accent/30 rounded-full"
          >
            <span className="text-sm font-semibold text-teal-accent uppercase tracking-wide">
              300+ Integrations
            </span>
          </motion.div>
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-deep-indigo mb-3">
            Connect your entire tech stack
          </h3>
          <p className="text-lg text-slate-gray">
            Pre-built connectors for all your favorite tools and platforms
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 items-center">
          {integrations.map((name, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="flex items-center justify-center"
            >
              <div className="px-6 py-4 bg-white rounded-xl border-2 border-gray-200 hover:border-teal-accent hover:shadow-lg hover:shadow-teal-accent/20 transition-all w-full text-center group">
                <span className="text-sm font-bold text-slate-gray group-hover:text-teal-accent transition-colors">{name}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link 
            to="/data-integration" 
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-teal-accent to-cyan-400 text-white rounded-xl font-semibold hover:shadow-xl hover:shadow-teal-accent/30 transition-all group"
          >
            View all integrations
            <motion.span
              className="ml-2"
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              →
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default IntegrationLogos;
