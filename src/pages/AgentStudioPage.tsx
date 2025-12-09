import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Code, Zap, GitBranch, Play, Settings } from 'lucide-react';

const AgentStudioPage = () => {
  const features = [
    {
      icon: Code,
      title: 'Visual Agent Builder',
      description: 'Design agents with drag-and-drop interface. No coding required for basic workflows.'
    },
    {
      icon: Zap,
      title: 'Instant Deployment',
      description: 'Deploy agents to production with one click. Automatic scaling and load balancing.'
    },
    {
      icon: GitBranch,
      title: 'Version Control',
      description: 'Track changes, rollback versions, and collaborate with your team seamlessly.'
    },
    {
      icon: Settings,
      title: 'Custom Logic',
      description: 'Add custom code, API calls, and business logic when you need more control.'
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
            className="max-w-3xl"
          >
            <div className="inline-block mb-4 px-4 py-2 bg-teal-accent/20 border border-teal-accent/30 rounded-full text-teal-accent text-sm font-medium">
              <Sparkles className="inline w-4 h-4 mr-2" />
              Agent Studio
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
              Build & deploy AI agents in minutes
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              The fastest way to create intelligent agents. Visual builder, instant deployment, 
              and enterprise-grade infrastructure — all in one platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="px-8 py-4 bg-teal-accent text-white rounded-lg font-semibold hover:bg-teal-600 transition-all gradient-shadow"
              >
                Start Building
              </Link>
              <button className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-lg font-semibold hover:bg-white/20 transition-all flex items-center justify-center">
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-teal-accent to-cyan-400 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-heading font-bold text-deep-indigo mb-3">{feature.title}</h3>
                <p className="text-slate-gray">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Code Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-deep-indigo mb-6">
                From idea to production in minutes
              </h2>
              <p className="text-lg text-slate-gray mb-6">
                Our intuitive interface lets you build sophisticated AI agents without writing boilerplate code. 
                Focus on your business logic, we handle the infrastructure.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-teal-accent mr-3">✓</span>
                  <span className="text-slate-gray">Pre-built templates for common use cases</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-accent mr-3">✓</span>
                  <span className="text-slate-gray">Real-time testing and debugging</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-accent mr-3">✓</span>
                  <span className="text-slate-gray">Automatic API generation</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-deep-indigo rounded-xl p-6 text-white font-mono text-sm"
            >
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <pre className="overflow-x-auto">
{`// Create an AI agent
const agent = await astita.createAgent({
  name: "Customer Support Agent",
  model: "gpt-4",
  tools: ["search", "email", "crm"],
  guardrails: {
    maxTokens: 1000,
    contentFilter: true
  }
});

// Deploy instantly
await agent.deploy();
console.log("Agent live at:", agent.url);`}
              </pre>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-teal-accent to-cyan-400 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
            Start building your first agent today
          </h2>
          <p className="text-xl mb-10 text-white/90">
            No credit card required. Free sandbox environment included.
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-4 bg-white text-teal-accent rounded-lg font-semibold hover:bg-gray-100 transition-all shadow-xl"
          >
            Get Started Free
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AgentStudioPage;
