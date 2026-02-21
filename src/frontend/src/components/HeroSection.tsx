import { Button } from '@/components/ui/button';
import { Leaf } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-fresh-green/5 to-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-fresh-green/10 text-fresh-green font-medium text-sm">
              <Leaf className="w-4 h-4" />
              <span>100% Natural & Fresh</span>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Falahar: Your Daily Dose of{' '}
                <span className="text-fresh-green">Freshness</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0">
                Deliciously healthy sprout dishes, cold-pressed juices, and nutritious boiled veg bowls.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg" 
                className="bg-fresh-green hover:bg-fresh-green/90 text-white rounded-full px-8 shadow-lg hover:shadow-xl transition-all"
              >
                Visit Us Today
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="rounded-full px-8 border-2 border-fresh-green text-fresh-green hover:bg-fresh-green/5"
              >
                View Menu
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/assets/generated/hero-food.dim_1920x800.png"
                alt="Fresh fruit platter and sugarcane juice"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 hidden md:block">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-fresh-green/10 flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-fresh-green" />
                </div>
                <div>
                  <p className="font-bold text-foreground">Fresh Daily</p>
                  <p className="text-sm text-muted-foreground">No Preservatives</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
