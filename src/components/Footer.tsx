const Footer = () => {
  return (
    <footer className="bg-background border-t border-border py-4 mt-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          {/* Copyright */}
          <div className="text-text-muted text-sm">
            © 2025 Zeta
          </div>
          
          {/* Navigation Links */}
          <div className="flex flex-wrap gap-6 text-sm">
            <a href="#" className="text-text-muted hover:text-link-color transition-colors">
              About Us
            </a>
            <a href="#" className="text-text-muted hover:text-link-color transition-colors">
              Contact Us
            </a>
            <a href="#" className="text-text-muted hover:text-link-color transition-colors">
              Disclaimer
            </a>
            <a href="#" className="text-text-muted hover:text-link-color transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-text-muted hover:text-link-color transition-colors">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export { Footer };