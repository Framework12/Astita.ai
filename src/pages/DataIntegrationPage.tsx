import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Database, Plug, Lock, RefreshCw } from 'lucide-react';

const DataIntegrationPage = () => {
  return (
    <div className="pt-16">
      <section className="bg-gradient-to-br from-deep-indigo to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <div className="inline-block mb-4 px-4 py-2 bg-teal-accent/20 border border-teal-accent/30 rounded-full text-teal-accent text-sm font-medium">
              <Database className="inline w-4 h-4 mr-2" />
              Data Integration
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
              Connect to 300+ data sources
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Ground your AI in real enterprise data. Connect databases, APIs, SaaS platforms, 
              and more with pre-built connectors and secure data pipelines.
            </p>
            <Link
              to="/contact"
              className="inline-block px-8 py-4 bg-teal-accent text-white rounded-lg font-semibold hover:bg-teal-600 transition-all gradient-shadow"
            >
              View Integrations
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Plug, title: '300+ Connectors', desc: 'Pre-built integrations for popular platforms' },
              { icon: Lock, title: 'Secure Access', desc: 'Enterprise-grade security and encryption' },
              { icon: RefreshCw, title: 'Real-time Sync', desc: 'Keep your data always up-to-date' },
              { icon: Database, title: 'Data Grounding', desc: 'Connect AI to your knowledge base' }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <item.icon className="w-10 h-10 text-teal-accent mb-4" />
                <h3 className="text-lg font-bold text-deep-indigo mb-2">{item.title}</h3>
                <p className="text-slate-gray text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default DataIntegrationPage;
