import CategoryCard from './CategoryCard';

const menuCategories = [
  {
    image: '/assets/generated/sugarcane-juice.dim_400x400.png',
    title: 'Pure Sugarcane Juice',
    description: 'Freshly extracted sugarcane juice, naturally sweet and packed with energy-boosting nutrients.'
  },
  {
    image: '/assets/generated/fruit-juices.dim_400x400.png',
    title: 'Seasonal Fruit Juices & Milkshakes',
    description: 'Vibrant fruit juices and creamy milkshakes made from the freshest seasonal fruits.'
  },
  {
    image: '/assets/generated/sprout-bowl.dim_400x400.png',
    title: 'Protein-Packed Sprout Dishes',
    description: 'Nutritious sprout bowls loaded with protein, fiber, and essential vitamins.'
  },
  {
    image: '/assets/generated/healthy-oats.dim_400x400.png',
    title: 'Healthy Oats',
    description: 'Wholesome oats prepared with fresh ingredients for a perfect healthy breakfast.'
  },
  {
    image: '/assets/generated/veg-bowl.dim_400x400.png',
    title: 'Steamed Vegetable Bowls',
    description: 'Colorful steamed vegetables seasoned to perfection, preserving all nutrients.'
  }
];

export default function MenuHighlights() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Our <span className="text-fresh-green">Healthy Menu</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our range of nutritious and delicious offerings, crafted with care and the finest ingredients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuCategories.map((category, index) => (
            <CategoryCard
              key={index}
              image={category.image}
              title={category.title}
              description={category.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
