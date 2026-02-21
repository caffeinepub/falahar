import { Heart } from 'lucide-react';

const promises = [
  {
    icon: '/assets/generated/icon-no-sugar.dim_128x128.png',
    title: 'No Added Sugar',
    description: 'Only natural sweetness from fresh fruits'
  },
  {
    icon: '/assets/generated/icon-fresh.dim_128x128.png',
    title: 'Freshly Sourced',
    description: 'Daily fresh ingredients from trusted suppliers'
  }
];

export default function AboutSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-fresh-green/5 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-fresh-green/10 text-fresh-green font-medium text-sm mb-4">
            <Heart className="w-4 h-4" />
            <span>Our Commitment</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            The <span className="text-fresh-green">Falahar Promise</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            At Falahar, we're dedicated to <strong>Healthy Habits for a Happy Life</strong>. 
            Every dish is crafted with 100% natural ingredients, with no hidden additives or preservatives. 
            We believe that healthy food should be delicious, and delicious food should be healthy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {promises.map((promise, index) => (
            <div
              key={index}
              className="group text-center p-8 rounded-2xl bg-white border-2 border-wood-light hover:border-fresh-green transition-all duration-300 hover:shadow-xl"
            >
              <div className="mb-6 flex justify-center">
                <div className="w-24 h-24 rounded-full bg-fresh-green/10 flex items-center justify-center group-hover:bg-fresh-green/20 transition-colors">
                  <img
                    src={promise.icon}
                    alt={promise.title}
                    className="w-16 h-16 object-contain"
                  />
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-fresh-green transition-colors">
                {promise.title}
              </h3>
              <p className="text-muted-foreground">
                {promise.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
