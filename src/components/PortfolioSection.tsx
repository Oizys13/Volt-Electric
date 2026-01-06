import { useState, useEffect, useCallback } from 'react';
import { Button } from './ui/button';

const projects = [
  {
    id: 1,
    title: 'Modern Kitchen Lighting',
    category: 'Residential',
    description: 'Complete LED lighting overhaul with smart dimming controls and under-cabinet lighting.',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop',
  },
  {
    id: 2,
    title: 'Commercial Office Wiring',
    category: 'Commercial',
    description: 'Full electrical installation for a 5,000 sq ft office space with dedicated server room.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop',
  },
  {
    id: 3,
    title: 'EV Charger Installation',
    category: 'Residential',
    description: 'Level 2 Tesla Wall Connector installation with dedicated 60A circuit and panel upgrade.',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&h=400&fit=crop',
  },
  {
    id: 4,
    title: 'Outdoor Landscape Lighting',
    category: 'Residential',
    description: 'Beautiful low-voltage landscape lighting with pathway lights and accent uplighting.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
  },
  {
    id: 5,
    title: 'Restaurant Renovation',
    category: 'Commercial',
    description: 'Complete electrical renovation including ambient lighting and commercial kitchen circuits.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop',
  },
];

export function PortfolioSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  const getCardIndex = (offset: number) => {
    return (currentIndex + offset + projects.length) % projects.length;
  };

  return (
    <section id="work" className="relative py-24 bg-secondary/30 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container relative">
        {/* Section header */}
        <div className="text-center mb-16 space-y-4">
          <p className="text-primary font-medium tracking-wider uppercase text-sm">Our Work</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Recent <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Take a look at some of our completed electrical projects across residential and commercial properties.
          </p>
        </div>

        {/* Carousel */}
        <div 
          className="relative max-w-5xl mx-auto"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {/* Cards container */}
          <div className="relative h-[400px] md:h-[450px] flex items-center justify-center perspective-1000">
            {[-1, 0, 1].map((offset) => {
              const index = getCardIndex(offset);
              const project = projects[index];
              const isCenter = offset === 0;
              
              return (
                <div
                  key={`${project.id}-${offset}`}
                  className="absolute transition-all duration-500 ease-out"
                  style={{
                    transform: `
                      translateX(${offset * 280}px) 
                      scale(${isCenter ? 1 : 0.85}) 
                      rotateY(${offset * -15}deg)
                    `,
                    zIndex: isCenter ? 10 : 5,
                    opacity: isCenter ? 1 : 0.6,
                    filter: isCenter ? 'none' : 'blur(2px)',
                  }}
                >
                  <div
                    className="w-[300px] md:w-[400px] rounded-lg overflow-hidden"
                    style={{
                      padding: '2px',
                      background: isCenter 
                        ? 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--border)), hsl(var(--primary)))'
                        : 'hsl(var(--border))',
                    }}
                  >
                    <div className="bg-card rounded-[calc(var(--radius)-2px)] overflow-hidden">
                      {/* Image */}
                      <div className="relative h-48 md:h-56 overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                            {project.category}
                          </span>
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className="p-5">
                        <h3 className="font-display text-lg font-semibold mb-2">
                          {project.title}
                        </h3>
                        <p className="text-muted-foreground text-sm line-clamp-2">
                          {project.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation arrows */}
          <div className="flex justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="rounded-full border-primary/30 hover:border-primary hover:bg-primary/10"
            >
              <iconify-icon icon="solar:arrow-left-linear" width="20" height="20" />
            </Button>
            
            {/* Dots indicator */}
            <div className="flex items-center gap-2">
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'w-6 bg-primary' 
                      : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                  }`}
                />
              ))}
            </div>
            
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="rounded-full border-primary/30 hover:border-primary hover:bg-primary/10"
            >
              <iconify-icon icon="solar:arrow-right-linear" width="20" height="20" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}