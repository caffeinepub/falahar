import { MapPin, Clock, Phone } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function LocationSection() {
  const address = "Shop no. 16, Sagar Sangeet Complex 1, Opposite HDFC Bank Sola Branch, Near Sola Village, Sola, Science City, Ahmedabad 380061";
  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(address)}`;

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-fresh-green/10 text-fresh-green font-medium text-sm mb-4">
            <MapPin className="w-4 h-4" />
            <span>Visit Our Store</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Find <span className="text-fresh-green">Us</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Come visit us and experience the freshness firsthand. We're conveniently located in Science City, Ahmedabad.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-xl border-2 border-wood-light h-[400px]">
            <iframe
              src={mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Falahar Location"
            />
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="border-2 border-wood-light rounded-2xl">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-fresh-green/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-fresh-green" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-foreground">Our Address</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {address}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-wood-light rounded-2xl">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-fresh-green/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-fresh-green" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-foreground">Opening Hours</h3>
                    <div className="space-y-1 text-muted-foreground">
                      <p>Monday - Saturday: 8:00 AM - 9:00 PM</p>
                      <p>Sunday: 8:00 AM - 8:00 PM</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-wood-light rounded-2xl bg-fresh-green/5">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-fresh-green/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-fresh-green" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-foreground">Get in Touch</h3>
                    <p className="text-muted-foreground">
                      Have questions? Chat with us on WhatsApp for quick responses and pre-orders.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
