export function Footer() {
  return (
    <footer className="border-t border-border bg-muted mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-foreground mb-4">About Us</h3>
            <p className="text-muted-foreground text-sm">
              Making a difference through transparent and impactful giving.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-foreground mb-4">Categories</h3>
            <ul className="text-sm space-y-2 text-muted-foreground">
              <li><a href="#education" className="hover:text-primary transition-colors">Education</a></li>
              <li><a href="#healthcare" className="hover:text-primary transition-colors">Healthcare</a></li>
              <li><a href="#environment" className="hover:text-primary transition-colors">Environment</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-foreground mb-4">Quick Links</h3>
            <ul className="text-sm space-y-2 text-muted-foreground">
              <li><a href="/" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="/donate" className="hover:text-primary transition-colors">Donate</a></li>
              <li><a href="/admin" className="hover:text-primary transition-colors">Admin</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-foreground mb-4">Contact</h3>
            <p className="text-sm text-muted-foreground">
              Email: hello@donate.app
            </p>
          </div>
        </div>
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            © 2026 Donate Platform. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
