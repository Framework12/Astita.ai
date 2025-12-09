import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { type LucideIcon, ArrowRight } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  link: string;
  index: number;
}

const FeatureCard = ({ icon: Icon, title, description, link, index }: FeatureCardProps) => {
  const gradients = [
    'from-teal-accent to-cyan-400',
    'from-purple-500 to-pink-500',
    'from-blue-500 to-indigo-500',
    'from-green-400 to-emerald-500',
    'from-orange-400 to-red-500',
    'from-cyan-400 to-blue-500'
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="relative group"
    >
      <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100 hover:border-teal-accent/30 h-full">
        <div className={`w-16 h-16 bg-gradient-to-br ${gradients[index % gradients.length]} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-lg`}>
          <Icon className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-2xl font-heading font-bold text-deep-indigo mb-4 group-hover:text-teal-accent transition-colors">{title}</h3>
        <p className="text-slate-gray mb-6 leading-relaxed">{description}</p>
        <Link to={link} className="inline-flex items-center text-teal-accent hover:text-teal-600 font-semibold text-sm group-hover:gap-3 transition-all">
          Learn more
          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
      <div className={`absolute inset-0 bg-gradient-to-br ${gradients[index % gradients.length]} opacity-0 group-hover:opacity-10 rounded-2xl blur-xl transition-opacity -z-10`}></div>
    </motion.div>
  );
};

export default FeatureCard;
