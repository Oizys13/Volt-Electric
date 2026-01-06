import { Button } from './ui/button';
import { NoodleConnector } from './NoodleConnector';
import { SonarPulse } from './SonarPulse';
import { BeamConnector } from './BeamConnector';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl" />
        
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
              linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Vertical container lines */}
        <div className="absolute left-[10%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent" />
        <div className="absolute right-[10%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent" />

        {/* Decorative elements */}
        <SonarPulse className="top-[20%] right-[15%]" size={24} />
        <SonarPulse className="bottom-[30%] left-[20%]" size={16} />
        
        {/* Beam connectors */}
        <BeamConnector className="absolute left-[10%] top-[30%]" height={200} />
        <BeamConnector className="absolute right-[10%] top-[40%]" height={150} />
      </div>

      {/* Noodle decorations */}
      <NoodleConnector 
        className="absolute top-[15%] left-[5%] opacity-50"
        path="M0,50 Q50,0 100,50 T200,50"
        width={200}
        height={100}
      />
      <NoodleConnector 
        className="absolute bottom-[20%] right-[5%] opacity-50"
        path="M0,25 Q100,75 200,25"
        width={200}
        height={100}
      />

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="clip-reveal inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <iconify-icon icon="solar:verified-check-bold" width="18" height="18" class="text-primary" />
            <span className="text-sm font-medium text-primary">Licensed & Insured Electricians</span>
          </div>

          {/* Main heading */}
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight clip-reveal-delay-1">
            Powering Your Home
            <br />
            <span className="text-gradient">With Excellence</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto clip-reveal-delay-2">
            Professional electrical services for residential and commercial properties. 
            From repairs to full installations, we deliver quality work on time and on budget.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 clip-reveal-delay-3">
            <Button size="lg" className="btn-gradient h-14 px-8 text-base">
              Get Free Quote
              <iconify-icon icon="solar:arrow-right-linear" width="20" height="20" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="btn-gradient-outline h-14 px-8 text-base"
            >
              <iconify-icon icon="solar:phone-linear" width="20" height="20" />
              (555) 123-4567
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="pt-8 clip-reveal-delay-4">
            <div className="flex flex-wrap items-center justify-center gap-8 text-muted-foreground">
              <div className="flex items-center gap-2">
                <iconify-icon icon="solar:star-bold" width="20" height="20" class="text-primary" />
                <span className="text-sm font-medium">5.0 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <iconify-icon icon="solar:users-group-rounded-linear" width="20" height="20" class="text-primary" />
                <span className="text-sm font-medium">500+ Happy Customers</span>
              </div>
              <div className="flex items-center gap-2">
                <iconify-icon icon="solar:clock-circle-linear" width="20" height="20" class="text-primary" />
                <span className="text-sm font-medium">24/7 Emergency</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-muted-foreground">Scroll</span>
        <iconify-icon icon="solar:arrow-down-linear" width="20" height="20" class="text-primary" />
      </div>
    </section>
  );
}