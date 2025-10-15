import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import heroImage from '@assets/generated_images/Fashion_lifestyle_hero_banner_1b54d7d0.png';

export function HeroSection() {
  return (
    <section className="relative w-full h-[500px] md:h-[600px] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Fashion collection hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
      </div>
      
      <div className="relative h-full max-w-7xl mx-auto px-4 md:px-6 lg:px-8 flex items-center">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            New Season Collection
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
            Discover our latest arrivals featuring modern streetwear and contemporary fashion essentials
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent" data-testid="button-shop-now">
                Shop Now
              </Button>
            </Link>
            <Link href="/">
              <Button size="lg" variant="outline" className="bg-background/20 backdrop-blur-sm border-white/30 text-white hover:bg-background/30" data-testid="button-view-collection">
                View Collection
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
