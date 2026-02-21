import { Card, CardContent } from '@/components/ui/card';

interface CategoryCardProps {
  image: string;
  title: string;
  description: string;
}

export default function CategoryCard({ image, title, description }: CategoryCardProps) {
  return (
    <Card className="group overflow-hidden border-2 border-wood-light hover:border-fresh-green transition-all duration-300 hover:shadow-xl rounded-2xl">
      <CardContent className="p-0">
        <div className="relative overflow-hidden rounded-t-2xl">
          <img
            src={image}
            alt={title}
            className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        
        <div className="p-6 space-y-3">
          <h3 className="text-xl font-bold text-foreground group-hover:text-fresh-green transition-colors">
            {title}
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
