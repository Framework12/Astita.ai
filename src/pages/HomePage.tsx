import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  Network, 
  Workflow, 
  Database, 
  Cloud, 
  Activity,
  Shield,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import FeatureCard from '../components/FeatureCard';
import IntegrationLogos from '../components/IntegrationLogos';

const HomePage = () => {
  const features = [
    {
      icon: Sparkles,
      title: 'Agent Studio',
      description: 'Experiment, build, deploy, and monitor agentic AI applications effortlessly using an intuitive interface tailored for technology and product teams.',
      link: '/agent-studio'
    },
    {
      icon: Network,
      title: 'Conversational AI & Multi-Agent Systems',
      description: 'Develop conversational AI, co-pilots, and multi-agent systems with built-in guardrails, real-time streaming, and citations for trust and reliability.',
      link: '/multi-agent'
    },
    {
      icon: Workflow,
      title: 'Workflow Orchestration',
      description: 'Automate workflows and processes with intelligent decision-making, leveraging AI chaining for multi-step operations.',
      link: '/workflows'
    },
    {
      icon: Database,
      title: 'Enterprise Data Integration',
      description: 'Ground AI in your enterprise data for enhanced accuracy, trustworthiness, and relevance using 300+ pre-built connectors.',
      link: '/data-integration'
    },
    {
      icon: Cloud,
      title: 'Flexible Deployment',
      description: 'Seamlessly integrate AI applications into enterprise systems with options for cloud, private cloud, or on-premise deployments.',
      link: '#'
    },
    {
      icon: Activity,
      title: 'Full Observability',
      description: 'Monitor performance with granular tracing, evaluation metrics, and robust debugging tools for ongoing optimization.',
      link: '/monitoring'
    }
  ];

  const securityFeatures = [
    'SOC 2 Type II Certified',
    'GDPR Compliant',
    'Enterprise SSO',
    'Role-Based Access Control',
    'Data Encryption at Rest & Transit',
    'Audit Logs & Compliance Reports'
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-deep-indigo via-slate-900 to-deep-indigo text-white">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-teal-accent/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="inline-block mb-6 px-6 py-3 bg-gradient-to-r from-teal-accent/20 to-cyan-400/20 border border-teal-accent/40 rounded-full text-teal-accent text-sm font-medium backdrop-blur-sm shadow-lg shadow-teal-accent/20"
            >
              ✨ Enterprise-Grade AI Platform
            </motion.div>
            
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6 leading-tight">
              Build intelligent agentic AI — <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-accent to-cyan-400">
                faster, safer, and at enterprise scale
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed">
              Build, deploy, and monitor intelligent AI agents and automate complex workflows—securely, 
              scalably, and reliably with 300+ connectors and enterprise-grade observability.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/contact"
                  className="inline-block px-8 py-4 bg-gradient-to-r from-teal-accent to-cyan-400 text-white rounded-xl font-semibold hover:shadow-2xl hover:shadow-teal-accent/50 transition-all text-lg relative overflow-hidden group"
                >
                  <span className="relative z-10">Try Sandbox Free</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-teal-accent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/contact"
                  className="inline-block px-8 py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 rounded-xl font-semibold hover:bg-white/20 hover:border-white/50 transition-all text-lg"
                >
                  Request Demo →
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Key Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { number: '300+', label: 'Integrations', icon: Database, color: 'from-teal-accent to-cyan-400' },
              { number: '99.9%', label: 'Uptime SLA', icon: Activity, color: 'from-green-400 to-emerald-500' },
              { number: '<5min', label: 'Deploy Time', icon: ArrowRight, color: 'from-purple-400 to-pink-500' },
              { number: '50+', label: 'Enterprise Clients', icon: Shield, color: 'from-blue-400 to-indigo-500' }
            ].map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.08, y: -5 }}
                className="relative group"
              >
                <div className="glass-effect rounded-2xl p-6 text-center border-2 border-white/10 hover:border-white/30 transition-all">
                  <div className={`w-14 h-14 bg-gradient-to-br ${metric.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform`}>
                    <metric.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-4xl font-heading font-bold text-white mb-2">
                    {metric.number}
                  </div>
                  <div className="text-sm text-gray-300 font-medium">{metric.label}</div>
                </div>
                <div className={`absolute inset-0 bg-gradient-to-br ${metric.color} opacity-0 group-hover:opacity-20 rounded-2xl blur-xl transition-opacity -z-10`}></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-deep-indigo mb-4">
              Key Features and Capabilities
            </h2>
            <p className="text-xl text-slate-gray max-w-3xl mx-auto">
              Everything you need to build, deploy, and scale agentic AI applications—securely, scalably, and reliably
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-deep-indigo mb-4">
              Why Choose Astita.ai?
            </h2>
            <p className="text-xl text-slate-gray max-w-3xl mx-auto">
              Empower your enterprise in an AI-native world
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="relative group"
            >
              <div className="bg-gradient-to-br from-teal-accent/10 to-cyan-400/10 rounded-3xl p-8 text-center border-2 border-teal-accent/20 hover:border-teal-accent/50 transition-all">
                <div className="w-20 h-20 bg-gradient-to-br from-teal-accent to-cyan-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-12 transition-transform shadow-xl shadow-teal-accent/30 animate-float">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-heading font-bold text-deep-indigo mb-4">Simplest</h3>
                <p className="text-slate-gray leading-relaxed">
                  Intuitive interface designed for technology and product teams. Build AI agents without complex setup or extensive coding.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="relative group"
            >
              <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-3xl p-8 text-center border-2 border-purple-500/20 hover:border-purple-500/50 transition-all">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-12 transition-transform shadow-xl shadow-purple-500/30 animate-float" style={{ animationDelay: '1s' }}>
                  <ArrowRight className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-heading font-bold text-deep-indigo mb-4">Fastest</h3>
                <p className="text-slate-gray leading-relaxed">
                  From experiment to production in minutes. Real-time streaming, instant deployment, and rapid iteration capabilities.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="relative group"
            >
              <div className="bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-3xl p-8 text-center border-2 border-blue-500/20 hover:border-blue-500/50 transition-all">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-12 transition-transform shadow-xl shadow-blue-500/30 animate-float" style={{ animationDelay: '2s' }}>
                  <Shield className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-heading font-bold text-deep-indigo mb-4">Most Reliable</h3>
                <p className="text-slate-gray leading-relaxed">
                  Enterprise-grade security, built-in guardrails, comprehensive monitoring, and flexible deployment options for maximum reliability.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Integration Logos */}
      <IntegrationLogos />

      {/* Security & Compliance */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-block mb-4 px-4 py-2 bg-teal-accent/10 border border-teal-accent/30 rounded-full text-teal-accent text-sm font-medium">
                <Shield className="inline w-4 h-4 mr-2" />
                Enterprise Security
              </div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-deep-indigo mb-6">
                Built for enterprise security and compliance
              </h2>
              <p className="text-lg text-slate-gray mb-8">
                Deploy with confidence knowing your data is protected by industry-leading security standards and compliance certifications.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {securityFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-teal-accent flex-shrink-0 mt-1" />
                    <span className="text-slate-gray">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="glass-effect rounded-2xl p-8 gradient-shadow">
                <div className="bg-gradient-to-br from-deep-indigo to-slate-900 rounded-xl p-8 text-white">
                  <Shield className="w-16 h-16 text-teal-accent mb-6" />
                  <h3 className="text-2xl font-bold mb-4">Your data stays yours</h3>
                  <p className="text-gray-300 mb-6">
                    Deploy on your infrastructure with complete control over your data. 
                    Cloud, private cloud, or on-premises — you choose.
                  </p>
                  <Link to="/contact" className="inline-flex items-center text-teal-accent hover:text-teal-400 font-semibold">
                    Learn about deployment options
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-br from-deep-indigo via-purple-900 to-slate-900 text-white overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-accent/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", duration: 0.8 }}
              className="inline-block mb-6"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-teal-accent to-cyan-400 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-teal-accent/50 animate-float">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
            </motion.div>
            
            <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6 leading-tight">
              Ready to build the future with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-accent via-cyan-400 to-blue-400">
                AI?
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed">
              Join 50+ leading enterprises already building with Astita.ai
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/contact"
                  className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-teal-accent to-cyan-400 text-white rounded-2xl font-bold hover:shadow-2xl hover:shadow-teal-accent/50 transition-all text-lg group"
                >
                  Get Started Free
                  <motion.span
                    className="ml-2"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    →
                  </motion.span>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/contact"
                  className="inline-flex items-center px-10 py-5 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 rounded-2xl font-bold hover:bg-white/20 hover:border-white/50 transition-all text-lg"
                >
                  Talk to Sales
                </Link>
              </motion.div>
            </div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-gray-400"
            >
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-teal-accent" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-teal-accent" />
                <span>Free sandbox access</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-teal-accent" />
                <span>Setup in 5 minutes</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
