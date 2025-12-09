import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Network, Shield, MessageSquare, Brain } from 'lucide-react';

const MultiAgentPage = () => {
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
              <Network className="inline w-4 h-4 mr-2" />
              Multi-Agent AI
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
              Orchestrate multiple AI agents with built-in guardrails
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Create sophisticated multi-agent systems that work together seamlessly. 
              Built-in safety controls and conversational AI capabilities.
            </p>
            <Link
              to="/contact"
              className="inline-block px-8 py-4 bg-teal-accent text-white rounded-lg font-semibold hover:bg-teal-600 transition-all gradient-shadow"
            >
              Explore Multi-Agent
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Network, title: 'Agent Orchestration', desc: 'Coordinate multiple agents working on complex tasks' },
              { icon: Shield, title: 'Safety Guardrails', desc: 'Built-in controls to ensure safe AI behavior' },
              { icon: MessageSquare, title: 'Conversational AI', desc: 'Natural language interfaces for your agents' },
              { icon: Brain, title: 'Intelligent Routing', desc: 'Automatically route tasks to the right agent' }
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

export default MultiAgentPage;
