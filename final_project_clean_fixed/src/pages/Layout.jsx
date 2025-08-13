
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Menu, X, Zap, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Layout({ children, currentPageName }) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  const navigation = [
    { name: "Home", url: createPageUrl("Home") },
    { name: "Portfolio", url: createPageUrl("Portfolio") },
    { name: "Services", url: createPageUrl("Services") },
    { name: "About", url: createPageUrl("About") },
    { name: "Contact", url: createPageUrl("Contact") }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <style>{`
        :root {
          --feenix-accent: #00ff88;
          --feenix-accent-dim: #00cc6a;
          --feenix-secondary: #0a0a0a;
          --feenix-tertiary: #1a1a1a;
        }
        
        .feenix-gradient {
          background: linear-gradient(135deg, #000000 0%, #1a1a1a 100%);
        }
        
        .feenix-accent-gradient {
          background: linear-gradient(135deg, var(--feenix-accent) 0%, var(--feenix-accent-dim) 100%);
        }
        
        .feenix-text-gradient {
          background: linear-gradient(135deg, var(--feenix-accent) 0%, #ffffff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .feenix-border-glow {
          border: 1px solid var(--feenix-accent);
          box-shadow: 0 0 20px rgba(0, 255, 136, 0.3);
        }
        
        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
      `}</style>

      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-xl border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to={createPageUrl("Home")} className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-lg feenix-accent-gradient flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <Zap className="w-6 h-6 text-black" />
              </div>
              <div>
                <div className="text-xl font-bold">Custom App</div>
                <div className="text-xs text-gray-400 -mt-1">Inc.</div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.url}
                  className={`text-sm font-medium transition-all duration-300 hover:text-white ${
                    location.pathname === item.url 
                      ? "text-white border-b-2 border-green-400 pb-1" 
                      : "text-gray-300"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <Link to={createPageUrl("Contact")}>
                <Button className="bg-green-500 hover:bg-green-400 text-black font-semibold transition-all duration-300 hover:scale-105">
                  Start Project
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-black border-t border-gray-800">
            <div className="px-6 py-4 space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.url}
                  className="block text-gray-300 hover:text-white transition-colors duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link to={createPageUrl("Contact")} onClick={() => setIsMenuOpen(false)}>
                <Button className="w-full bg-green-500 hover:bg-green-400 text-black font-semibold mt-4">
                  Start Project
                </Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900/50 border-t border-gray-800 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded feenix-accent-gradient flex items-center justify-center">
                  <Zap className="w-5 h-5 text-black" />
                </div>
                <span className="text-xl font-bold">Custom App Inc.</span>
              </div>
              <p className="text-gray-400 max-w-md">
                Hybrid consulting, education, and venture development at the edge of innovation. 
                Accelerating culture-shifting ventures across biotech, blockchain, and experiential media.
              </p>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">Services</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <div>Brand Strategy</div>
                <div>Capital Structure</div>
                <div>Dealflow</div>
                <div>Venture Development</div>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">Sectors</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <div>Biotech</div>
                <div>Blockchain</div>
                <div>Experiential Media</div>
                <div>Deep Tech</div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
              © 2025 Custom App Inc. All rights reserved.
            </p>
            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <span className="text-xs text-gray-600">Architecting the future</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
