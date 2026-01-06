import { SonarPulse } from './SonarPulse';

const services = [
  {
    icon: 'solar:bolt-linear',
    title: 'Electrical Repairs',
    description: 'Fast diagnosis and repair of all electrical issues',
    price: 'From $85/hr',
  },
  {
    icon: 'solar:lightbulb-bolt-linear',
    title: 'Lighting Installation',
    description: 'Indoor & outdoor lighting, smart lighting systems',
    price: 'From $150',
  },
  {
    icon: 'solar:server-square-linear',
    title: 'Panel Upgrades',
    description: 'Upgrade to 200A panels for modern homes',
    price: 'From $1,500',
  },
  {
    icon: 'solar:plug-circle-linear',
    title: 'Outlet & Switch Install',
    description: 'New outlets, USB outlets, smart switches',
    price: 'From $75',
  },
  {
    icon: 'solar:home-linear',
    title: 'Home Rewiring',
    description: 'Complete rewiring for safety & efficiency',
    price: 'From $8,000',
  },
  {
    icon: 'solar:alarm-linear',
    title: '24/7 Emergency',
    description: 'Round-the-clock emergency electrical services',
    price: '$150 call-out',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-[300px] h-[300px] bg-primary/3 rounded-full blur-3xl" />
      </div>

      <div className="container relative">
        {/* Section header */}
        <div className="text-center mb-16 space-y-4">
          <p className="text-primary font-medium tracking-wider uppercase text-sm clip-reveal">Our Services</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold clip-reveal-delay-1">
            Professional <span className="text-gradient">Electrical Services</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto clip-reveal-delay-2">
            From simple repairs to complete rewiring, we handle all your electrical needs with expertise and care.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative animate-on-scroll"
              style={{
                padding: '2px',
                background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--border)), hsl(var(--primary)))',
                borderRadius: 'var(--radius)',
              }}
            >
              <div className="h-full bg-card rounded-[calc(var(--radius)-2px)] p-6 transition-all duration-300 group-hover:bg-card/80">
                {/* Icon */}
                <div className="relative mb-4 w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <iconify-icon 
                    icon={service.icon} 
                    width="28" 
                    height="28"
                    class="text-primary"
                  />
                  {index === 5 && (
                    <SonarPulse className="-top-2 -right-2" size={16} />
                  )}
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {service.description}
                </p>

                {/* Price */}
                <div className="flex items-center justify-between">
                  <span className="text-primary font-semibold">{service.price}</span>
                  <iconify-icon 
                    icon="solar:arrow-right-linear" 
                    width="20" 
                    height="20"
                    class="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}