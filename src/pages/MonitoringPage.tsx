import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Activity, BarChart3, AlertCircle, Eye } from 'lucide-react';

const MonitoringPage = () => {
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
              <Activity className="inline w-4 h-4 mr-2" />
              Monitoring & Observability
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
              Full visibility into your AI agents
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Monitor performance, debug issues, and optimize your AI agents with comprehensive 
              observability tools and real-time analytics.
            </p>
            <Link
              to="/contact"
              className="inline-block px-8 py-4 bg-teal-accent text-white rounded-lg font-semibold hover:bg-teal-600 transition-all gradient-shadow"
            >
              Explore Monitoring
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Activity, title: 'Real-time Metrics', desc: 'Monitor agent performance live' },
              { icon: BarChart3, title: 'Analytics Dashboard', desc: 'Visualize usage and trends' },
              { icon: AlertCircle, title: 'Smart Alerts', desc: 'Get notified of issues instantly' },
              { icon: Eye, title: 'Full Tracing', desc: 'Debug every agent interaction' }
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

export default MonitoringPage;
