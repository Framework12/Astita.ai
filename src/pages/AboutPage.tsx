import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Target,
  Users,
  Zap,
  Shield,
  Globe,
  TrendingUp,
  Award,
  CheckCircle,
  ArrowRight,
  Lightbulb,
  Heart,
  Rocket
} from 'lucide-react';

const AboutPage = () => {
  const stats = [
    { number: '50+', label: 'Enterprise Clients', icon: Users },
    { number: '300+', label: 'Integrations', icon: Globe },
    { number: '99.9%', label: 'Uptime SLA', icon: Shield },
    { number: '60%', label: 'Avg. Efficiency Gain', icon: TrendingUp }
  ];

  const values = [
    {
      icon: Lightbulb,
      title: 'Innovation First',
      description: 'We push the boundaries of what\'s possible with AI, constantly innovating to deliver cutting-edge solutions.'
    },
    {
      icon: Shield,
      title: 'Security & Trust',
      description: 'Enterprise-grade security and compliance are built into everything we do, ensuring your data stays protected.'
    },
    {
      icon: Heart,
      title: 'Customer Success',
      description: 'Your success is our success. We\'re committed to helping you achieve your AI transformation goals.'
    },
    {
      icon: Rocket,
      title: 'Speed & Simplicity',
      description: 'We believe powerful AI should be simple to use. From idea to production in minutes, not months.'
    }
  ];

  const timeline = [
    {
      year: '2023',
      title: 'Foundation',
      description: 'Astita.ai was founded with a vision to democratize enterprise AI and make agentic AI accessible to all organizations.'
    },
    {
      year: '2024',
      title: 'Product Launch',
      description: 'Launched our flagship Agent Studio platform with 100+ integrations and enterprise-grade features.'
    },
    {
      year: '2024',
      title: 'Rapid Growth',
      description: 'Reached 50+ enterprise clients and expanded to 300+ integrations, serving diverse industries worldwide.'
    },
    {
      year: '2025',
      title: 'Global Expansion',
      description: 'Continuing to scale globally, empowering enterprises to build the future with intelligent AI agents.'
    }
  ];

  const usps = [
    {
      title: 'Simplest',
      description: 'Intuitive interface designed for technology and product teams. Build AI agents without complex setup or extensive coding.',
      gradient: 'from-teal-accent to-cyan-400'
    },
    {
      title: 'Fastest',
      description: 'From experiment to production in minutes. Real-time streaming, instant deployment, and rapid iteration capabilities.',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Most Reliable',
      description: 'Enterprise-grade security, built-in guardrails, comprehensive monitoring, and flexible deployment options.',
      gradient: 'from-blue-500 to-indigo-500'
    }
  ];

  return (
    <div className="pt-16">
      <section className="gradient-bg-primary text-white py-20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', duration: 0.8 }}
              className="inline-block mb-6"
            >
              <div className="w-20 h-20 gradient-bg-accent rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-teal-accent/50 animate-float">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
            </motion.div>

            <h1 className="heading-xl mb-6 leading-tight">
              Empowering Enterprises in an{' '}
              <span className="gradient-text">AI-Native World</span>
            </h1>

            <p className="text-body-lg text-gray-300 mb-10 leading-relaxed">
              We're on a mission to make agentic AI accessible, reliable, and transformative for every enterprise.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 gradient-bg-accent rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-teal-accent/30">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl md:text-5xl font-heading font-bold text-deep-indigo mb-2">
                  {stat.number}
                </div>
                <div className="text-slate-gray font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="heading-lg text-deep-indigo mb-4">Our Mission</h2>
            <p className="text-body-lg text-slate-gray max-w-3xl mx-auto">
              To provide the simplest and fastest way to build agentic AI applications, empowering enterprises to innovate, automate, and scale with confidence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="badge badge-gradient mb-6">
                <Target className="inline w-4 h-4 mr-2" />
                Our Vision
              </div>
              <h3 className="heading-md text-deep-indigo mb-6">
                Building the Future of Enterprise AI
              </h3>
              <p className="text-body text-slate-gray mb-6 leading-relaxed">
                We envision a world where every enterprise can harness the power of intelligent AI agents to transform their operations, enhance customer experiences, and drive innovation at scale.
              </p>
              <p className="text-body text-slate-gray mb-6 leading-relaxed">
                Our platform bridges the gap between cutting-edge AI technology and practical business applications, making it accessible to teams of all sizes and technical backgrounds.
              </p>
              <Link
                to="/contact"
                className="btn btn-primary inline-flex items-center"
              >
                Join Our Mission
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="glass-effect rounded-2xl p-8 gradient-shadow">
                <div className="gradient-bg-primary rounded-xl p-8 text-white">
                  <Award className="w-16 h-16 text-teal-accent mb-6" />
                  <h4 className="text-2xl font-bold mb-4">Why Enterprises Choose Us</h4>
                  <ul className="space-y-4">
                    {[
                      'Enterprise-grade security and compliance',
                      'Fastest time to value in the industry',
                      'Comprehensive 300+ integrations',
                      'Dedicated support and success team',
                      'Flexible deployment options'
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-teal-accent flex-shrink-0 mt-1 mr-3" />
                        <span className="text-gray-300">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="heading-lg text-deep-indigo mb-4">What Makes Us Different</h2>
            <p className="text-body-lg text-slate-gray max-w-3xl mx-auto">
              Our unique value proposition sets us apart in the enterprise AI landscape
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {usps.map((usp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="relative group"
              >
                <div className={`bg-gradient-to-br ${usp.gradient} bg-opacity-10 rounded-3xl p-8 text-center border-2 border-opacity-20 hover:border-opacity-50 transition-all h-full`}>
                  <div className={`w-20 h-20 bg-gradient-to-br ${usp.gradient} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-12 transition-transform shadow-xl animate-float`}>
                    <Zap className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-heading font-bold text-deep-indigo mb-4">{usp.title}</h3>
                  <p className="text-slate-gray leading-relaxed">{usp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="heading-lg text-deep-indigo mb-4">Our Core Values</h2>
            <p className="text-body-lg text-slate-gray max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card p-6 hover-lift text-center"
              >
                <div className="w-16 h-16 gradient-bg-accent rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-heading font-bold text-deep-indigo mb-3">{value.title}</h3>
                <p className="text-slate-gray text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="heading-lg text-deep-indigo mb-4">Our Journey</h2>
            <p className="text-body-lg text-slate-gray max-w-3xl mx-auto">
              From vision to reality, building the future of enterprise AI
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-8 pb-12 border-l-2 border-teal-accent last:pb-0"
              >
                <div className="absolute left-0 top-0 w-4 h-4 bg-teal-accent rounded-full -translate-x-[9px] shadow-lg shadow-teal-accent/50"></div>
                <div className="card p-6 ml-4 hover-lift">
                  <div className="text-teal-accent font-bold text-lg mb-2">{item.year}</div>
                  <h3 className="text-xl font-heading font-bold text-deep-indigo mb-3">{item.title}</h3>
                  <p className="text-slate-gray leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding gradient-bg-primary text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-lg mb-6">Ready to Transform Your Enterprise?</h2>
            <p className="text-body-lg text-gray-300 mb-10 max-w-3xl mx-auto">
              Join 50+ leading enterprises already building the future with Astita.ai
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link to="/contact" className="btn btn-primary">
                  Get Started Free
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link to="/clients" className="btn btn-secondary">
                  View Success Stories
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
