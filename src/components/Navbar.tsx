import { useState, useCallback, memo } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollPosition } from '../hooks/useScrollPosition';
import { NAV_LINKS, COMPANY_NAME, COMPANY_LOGO } from '../constants';

const Navbar = memo(() => {
  const [isOpen, setIsOpen] = useState(false);
  const scrollPosition = useScrollPosition();
  const scrolled = scrollPosition > 20;

  const handleToggle = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled
          ? 'bg-white/95 backdrop-blur-lg shadow-lg border-b border-gray-200'
          : 'bg-white/80 backdrop-blur-md border-b border-gray-200'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 group" onClick={handleClose}>
            <motion.img
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
              src={COMPANY_LOGO}
              alt={`${COMPANY_NAME} Logo`}
              className="w-8 h-8 rounded-lg"
              loading="eager"
            />
            <span className="text-2xl font-heading font-bold text-deep-indigo group-hover:text-teal-accent transition-colors">
              {COMPANY_NAME}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              link.items ? (
                <div key={link.name} className="relative group">
                  <button className="text-slate-gray hover:text-teal-accent transition-colors font-medium flex items-center gap-1">
                    {link.name}
                    <motion.span
                      animate={{ rotate: 0 }}
                      className="group-hover:rotate-180 transition-transform duration-300"
                    >
                      ▾
                    </motion.span>
                  </button>
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border border-gray-100"
                  >
                    <div className="py-2">
                      {link.items.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          className="block px-4 py-3 text-sm text-slate-gray hover:bg-gradient-to-r hover:from-teal-accent/10 hover:to-cyan-400/10 hover:text-teal-accent transition-all hover:pl-6"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                </div>
              ) : (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-slate-gray hover:text-teal-accent transition-colors font-medium relative group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-teal-accent group-hover:w-full transition-all duration-300"></span>
                </Link>
              )
            ))}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/contact" className="px-5 py-2.5 text-teal-accent border-2 border-teal-accent rounded-xl hover:bg-teal-accent hover:text-white transition-all font-semibold">
                Try Sandbox
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/contact" className="px-5 py-2.5 bg-gradient-to-r from-teal-accent to-cyan-400 text-white rounded-xl hover:shadow-lg hover:shadow-teal-accent/50 transition-all font-semibold">
                Request Demo
              </Link>
            </motion.div>
          </div>

          {/* Mobile menu button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleToggle}
            className="md:hidden text-deep-indigo p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={24} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={24} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-gray-200 shadow-lg"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.1 }}
              className="px-4 py-6 space-y-4"
            >
              {NAV_LINKS.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {link.items ? (
                    <div>
                      <div className="font-semibold text-deep-indigo mb-3 text-lg">{link.name}</div>
                      {link.items.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          className="block pl-4 py-2.5 text-slate-gray hover:text-teal-accent hover:bg-teal-accent/5 rounded-lg transition-all"
                          onClick={handleClose}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <Link
                      to={link.path}
                      className="block text-slate-gray hover:text-teal-accent font-medium text-lg py-2"
                      onClick={handleClose}
                    >
                      {link.name}
                    </Link>
                  )}
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="pt-4 space-y-3"
              >
                <Link
                  to="/contact"
                  className="block w-full text-center px-4 py-3 text-teal-accent border-2 border-teal-accent rounded-xl font-semibold hover:bg-teal-accent hover:text-white transition-all"
                  onClick={handleClose}
                >
                  Try Sandbox
                </Link>
                <Link
                  to="/contact"
                  className="block w-full text-center px-4 py-3 bg-gradient-to-r from-teal-accent to-cyan-400 text-white rounded-xl font-semibold shadow-lg"
                  onClick={handleClose}
                >
                  Request Demo
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
});

Navbar.displayName = 'Navbar';

export default Navbar;
