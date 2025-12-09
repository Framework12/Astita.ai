import { motion } from 'framer-motion';
import { type LucideIcon } from 'lucide-react';
import { type ReactNode } from 'react';

interface PageHeroProps {
  icon?: LucideIcon;
  badge?: string;
  title: string;
  description: string;
  children?: ReactNode;
}

const PageHero = ({ icon: Icon, badge, title, description, children }: PageHeroProps) => {
  return (
    <section className="bg-gradient-to-br from-deep-indigo to-slate-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl"
        >
          {badge && (
            <div className="inline-block mb-4 px-4 py-2 bg-teal-accent/20 border border-teal-accent/30 rounded-full text-teal-accent text-sm font-medium">
              {Icon && <Icon className="inline w-4 h-4 mr-2" />}
              {badge}
            </div>
          )}
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
            {title}
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            {description}
          </p>
          {children}
        </motion.div>
      </div>
    </section>
  );
};

export default PageHero;
