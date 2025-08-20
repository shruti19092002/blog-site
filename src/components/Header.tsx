import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";

export const Header = () => {
  return (
    <header className="bg-nav-background text-nav-foreground shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            to="/" 
            className="text-2xl font-bold hover:opacity-80 transition-opacity"
          >
            Credoxo
          </Link>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className="hover:text-news-accent transition-colors font-medium"
            >
              Home
            </Link>
            
            <div className="relative group">
              <button className="flex items-center space-x-1 hover:text-news-accent transition-colors font-medium">
                <span>About Us</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {/* Dropdown menu */}
              <div className="absolute top-full left-0 mt-2 w-48 bg-white text-gray-800 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-2">
                  <Link 
                    to="/about-us" 
                    className="block px-4 py-2 hover:bg-gray-100 transition-colors"
                  >
                    Our Story
                  </Link>
                  <Link 
                    to="/team" 
                    className="block px-4 py-2 hover:bg-gray-100 transition-colors"
                  >
                    Our Team
                  </Link>
                  <Link 
                    to="/contact" 
                    className="block px-4 py-2 hover:bg-gray-100 transition-colors"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </nav>
          
          {/* Mobile menu button */}
          <button className="md:hidden text-nav-foreground hover:text-news-accent transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};