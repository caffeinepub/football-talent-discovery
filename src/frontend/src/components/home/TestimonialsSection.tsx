import { Card, CardContent } from '@/components/ui/card';
import { Quote } from 'lucide-react';

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Marcus Johnson',
      role: 'Professional Scout',
      quote: 'OWOOLAB IWE BALL has revolutionized how I discover talent. I found three promising players in my first month!',
      avatar: '/assets/generated/featured-player-1.dim_300x300.png',
    },
    {
      name: 'Amara Okafor',
      role: 'Rising Star Player',
      quote: 'This platform gave me the exposure I needed. Within weeks, I was contacted by scouts from Europe!',
      avatar: '/assets/generated/featured-player-1.dim_300x300.png',
    },
    {
      name: 'David Martinez',
      role: 'Club Director',
      quote: 'The filtering system is incredible. We can find exactly the type of players we need for our academy.',
      avatar: '/assets/generated/featured-player-1.dim_300x300.png',
    },
  ];

  return (
    <section
      className="relative py-16 md:py-24"
      style={{
        backgroundImage: 'url(/assets/generated/testimonials-bg.dim_1200x400.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-pitch-dark/90 to-pitch-green/90" />
      <div className="container relative mx-auto px-4">
        <div className="mb-12 text-center text-white">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Success <span className="text-yellow-400">Stories</span>
          </h2>
          <p className="mx-auto max-w-2xl text-white/90">
            Hear from players and scouts who have found success through our platform
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="group transition-all hover:scale-105 hover:shadow-2xl">
              <CardContent className="p-6">
                <Quote className="mb-4 h-10 w-10 text-pitch-green" />
                <p className="mb-6 italic leading-relaxed text-muted-foreground">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
