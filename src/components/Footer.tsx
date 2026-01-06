export function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Our Work', href: '#work' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ];

  const services = [
    'Electrical Repairs',
    'Lighting Installation',
    'Panel Upgrades',
    'Home Rewiring',
    'Emergency Services',
  ];

  return (
    <footer className="relative bg-navy-dark border-t border-border">
      <div className="container py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <iconify-icon icon="solar:bolt-bold" width="24" height="24" class="text-primary-foreground" />
              </div>
              <span className="font-display text-xl font-bold">Volt Electric</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Professional electrical services for residential and commercial properties. Licensed, insured, and committed to quality.
            </p>
            <div className="flex gap-3">
              {['facebook', 'instagram', 'twitter', 'linkedin'].map((social) => (
                <a
                  key={social}
                  href={`#${social}`}
                  className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center hover:bg-primary/20 transition-colors"
                >
                  <iconify-icon 
                    icon={`simple-icons:${social}`} 
                    width="16" 
                    height="16"
                    class="text-foreground"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-muted-foreground text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <iconify-icon icon="solar:phone-linear" width="16" height="16" class="text-primary" />
                (555) 123-4567
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <iconify-icon icon="solar:letter-linear" width="16" height="16" class="text-primary" />
                info@voltelectric.com
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <iconify-icon icon="solar:map-point-linear" width="16" height="16" class="text-primary shrink-0 mt-0.5" />
                123 Electric Ave<br />Powertown, TX 75001
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {currentYear} Volt Electric. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </a>
            <span className="text-muted-foreground">
              License #EC12345
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}