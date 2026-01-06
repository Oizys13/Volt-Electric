import { SonarPulse } from './SonarPulse';

const reviews = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'Homeowner',
    avatar: 'SM',
    rating: 5,
    text: 'Exceptional work on our kitchen lighting project. The team was professional, clean, and finished ahead of schedule. Highly recommend!',
  },
  {
    id: 2,
    name: 'James Rodriguez',
    role: 'Business Owner',
    avatar: 'JR',
    rating: 5,
    text: 'They rewired our entire office building. Great communication throughout the project and fair pricing. Will definitely use again.',
  },
  {
    id: 3,
    name: 'Emily Chen',
    role: 'Homeowner',
    avatar: 'EC',
    rating: 5,
    text: 'Called them for an emergency at 2 AM when we lost power. They arrived within 30 minutes and fixed the issue quickly. Lifesavers!',
  },
  {
    id: 4,
    name: 'Michael Thompson',
    role: 'Property Manager',
    avatar: 'MT',
    rating: 5,
    text: 'We use Volt Electric for all our rental properties. Reliable, fairly priced, and always professional. Our go-to electricians.',
  },
];

export function ReviewsSection() {
  return (
    <section id="reviews" className="relative py-24 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 right-20 w-[300px] h-[300px] bg-primary/5 rounded-full blur-3xl" />
        <SonarPulse className="top-32 right-[20%]" size={24} />
        <SonarPulse className="bottom-40 left-[15%]" size={16} />
      </div>

      <div className="container relative">
        {/* Section header */}
        <div className="text-center mb-16 space-y-4">
          <p className="text-primary font-medium tracking-wider uppercase text-sm">Testimonials</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our satisfied customers have to say.
          </p>
        </div>

        {/* Reviews grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {reviews.map((review, index) => (
            <div
              key={review.id}
              className="group animate-on-scroll"
              style={{
                padding: '2px',
                background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--border)), hsl(var(--primary)))',
                borderRadius: 'var(--radius)',
              }}
            >
              <div className="h-full bg-card rounded-[calc(var(--radius)-2px)] p-6 transition-all duration-300 group-hover:bg-card/80">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <iconify-icon 
                      key={i}
                      icon="solar:star-bold" 
                      width="18" 
                      height="18"
                      class="text-primary"
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="text-foreground/90 mb-6 leading-relaxed">
                  "{review.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold text-sm">
                    {review.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{review.name}</p>
                    <p className="text-muted-foreground text-xs">{review.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground text-sm mb-6">Trusted by homeowners and businesses alike</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <iconify-icon icon="simple-icons:google" width="96" height="36" class="text-muted-foreground" />
            <iconify-icon icon="simple-icons:yelp" width="96" height="36" class="text-muted-foreground" />
            <iconify-icon icon="simple-icons:facebook" width="96" height="36" class="text-muted-foreground" />
            <iconify-icon icon="simple-icons:nextdoor" width="96" height="36" class="text-muted-foreground" />
          </div>
        </div>
      </div>
    </section>
  );
}