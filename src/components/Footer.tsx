import { Link } from 'react-router-dom';
import { Github, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-deep-indigo text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img 
                src="https://media.licdn.com/dms/image/v2/D560BAQFTCiOSD64-qQ/company-logo_200_200/company-logo_200_200/0/1707867955109/astit_ai_logo?e=1766620800&v=beta&t=gVusnf2Wx3bB-gv0z83ZyD9MDNU0TTW0IpEN1ukl8Is" 
                alt="Astita.ai Logo" 
                className="w-8 h-8 rounded-lg"
              />
              <span className="text-xl font-heading font-bold">Astita.ai</span>
            </div>
            <p className="text-gray-400 text-sm">
              The simplest and fastest way to build agentic AI applications.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-teal-accent transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-teal-accent transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-teal-accent transition-colors">
                <Github size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/agent-studio" className="text-gray-400 hover:text-teal-accent transition-colors">Agent Studio</Link></li>
              <li><Link to="/multi-agent" className="text-gray-400 hover:text-teal-accent transition-colors">Multi-Agent AI</Link></li>
              <li><Link to="/workflows" className="text-gray-400 hover:text-teal-accent transition-colors">Workflows</Link></li>
              <li><Link to="/data-integration" className="text-gray-400 hover:text-teal-accent transition-colors">Data Integration</Link></li>
              <li><Link to="/monitoring" className="text-gray-400 hover:text-teal-accent transition-colors">Monitoring</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="text-gray-400 hover:text-teal-accent transition-colors">About</Link></li>
              <li><Link to="/clients" className="text-gray-400 hover:text-teal-accent transition-colors">Clients</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-teal-accent transition-colors">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-teal-accent transition-colors">Blog</a></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-teal-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-400 hover:text-teal-accent transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-teal-accent transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-teal-accent transition-colors">Security</a></li>
              <li><a href="#" className="text-gray-400 hover:text-teal-accent transition-colors">Compliance</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Astita.ai. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
