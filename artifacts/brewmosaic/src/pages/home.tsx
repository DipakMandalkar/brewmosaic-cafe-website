import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Coffee, Croissant, IceCream, Utensils, Star, MapPin, Clock, CalendarDays } from "lucide-react";
import { AnimatedSection, AnimatedStaggerGroup, AnimatedStaggerItem } from "@/components/animated-section";

export default function Home() {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* landing page hero cafe interior warm lighting pouring latte art */}
          <img
            src="https://images.unsplash.com/photo-1559525839-b184a4d698c7?w=1920&h=1080&fit=crop"
            alt="Barista pouring latte art"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        </div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 mt-16">
          <AnimatedSection className="max-w-2xl text-white">
            <span className="inline-block py-1 px-3 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30 text-primary-foreground text-sm font-medium tracking-wider uppercase mb-6">
              Welcome to your daily escape
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6">
              Crafted Coffee,<br />
              <span className="text-primary">Cozy Moments.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-10 leading-relaxed max-w-xl">
              Experience the perfect blend of artisan roasted beans, freshly baked pastries, and a warm atmosphere designed for connection and inspiration.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="rounded-full text-base px-8 py-6 shadow-lg shadow-primary/25 hover:-translate-y-1 transition-all">
                <Link href="/menu">Explore Menu</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full text-base px-8 py-6 bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-md hover:-translate-y-1 transition-all">
                <Link href="/contact">Visit Us</Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl">
                {/* about section barista roasting coffee beans */}
                <img
                  src="https://images.unsplash.com/photo-1611162458324-aae1eb4129a4?w=800&h=1000&fit=crop"
                  alt="Coffee beans roasting"
                  className="w-full h-full object-cover"
                />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary rounded-full -z-10 blur-2xl opacity-60"></div>
                <div className="absolute top-4 left-4 right-4 bottom-4 border border-white/30 rounded-xl z-10 pointer-events-none"></div>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.2}>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-foreground">Our Story</h2>
              <div className="w-16 h-1 bg-primary mb-8 rounded-full"></div>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                Born from a passion for exceptional quality and community, BrewMosaic is more than just a café. We source our beans globally from sustainable farms and roast them locally to ensure every cup tells a story.
              </p>
              <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
                Whether you're grabbing a quick espresso on your way to work or settling in with a latte and a good book, we've created a space where every moment matters.
              </p>
              <Button asChild variant="ghost" className="group text-primary hover:text-primary hover:bg-primary/5 p-0">
                <Link href="/about" className="flex items-center gap-2 text-lg">
                  Read our full story 
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* MENU PREVIEW */}
      <section className="py-24 bg-secondary/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <AnimatedSection>
              <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">Crafted for You</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">Discover our selection of meticulously prepared beverages and locally sourced bites.</p>
            </AnimatedSection>
          </div>

          <AnimatedStaggerGroup className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mb-16">
            {[
              { icon: <Coffee className="w-8 h-8" />, title: "Hot Coffee", desc: "Classic espresso beverages" },
              { icon: <Coffee className="w-8 h-8" />, title: "Cold Brew", desc: "Steeped for 18 hours" },
              { icon: <Coffee className="w-8 h-8 text-primary" />, title: "Specialty", desc: "Signature seasonal drinks" },
              { icon: <Croissant className="w-8 h-8" />, title: "Pastries", desc: "Baked fresh daily" },
              { icon: <IceCream className="w-8 h-8" />, title: "Desserts", desc: "Sweet treats & cakes" },
              { icon: <Utensils className="w-8 h-8" />, title: "Sandwiches", desc: "Savory bites & toasts" },
            ].map((item, i) => (
              <AnimatedStaggerItem key={i}>
                <Link href="/menu">
                  <Card className="h-full hover:shadow-xl hover:border-primary/30 transition-all duration-300 group cursor-pointer border-transparent bg-card/80 backdrop-blur-sm">
                    <CardContent className="p-8 text-center flex flex-col items-center justify-center h-full gap-4">
                      <div className="p-4 rounded-full bg-secondary/50 text-foreground group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                        {item.icon}
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-xl mb-2">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </AnimatedStaggerItem>
            ))}
          </AnimatedStaggerGroup>

          <div className="text-center">
            <Button asChild size="lg" className="rounded-full px-8">
              <Link href="/menu">View Full Menu</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FEATURED DRINKS */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-2">Signature Serves</h2>
              <p className="text-muted-foreground">Our most loved creations</p>
            </div>
            <Link href="/menu" className="hidden md:flex items-center gap-2 text-primary font-medium hover:underline">
              See all <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                name: "Mosaic Latte", 
                price: "$6.50", 
                desc: "Our house espresso with perfectly textured microfoam and a hint of vanilla bean syrup.",
                img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600&h=800&fit=crop" 
              },
              { 
                name: "Cold Brew Reserve", 
                price: "$5.75", 
                desc: "Single-origin Ethiopian beans steeped for 24 hours, served over artisanal ice.",
                img: "https://images.unsplash.com/photo-1461023058943-07cb14998117?w=600&h=800&fit=crop" 
              },
              { 
                name: "Honey Bee Flat White", 
                price: "$7.00", 
                desc: "Local wildflower honey folded into ristretto shots with velvety oat milk.",
                img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&h=800&fit=crop" 
              }
            ].map((drink, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="group rounded-2xl overflow-hidden bg-card border shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img 
                      src={drink.img} 
                      alt={drink.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    />
                    <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm text-foreground font-medium px-3 py-1 rounded-full text-sm">
                      {drink.price}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif font-bold text-xl mb-2 group-hover:text-primary transition-colors">{drink.name}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{drink.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Button asChild variant="outline" className="w-full">
              <Link href="/menu">See all drinks</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-24 bg-[#36281E] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">Loved by Locals</h2>
            <p className="text-white/70 max-w-2xl mx-auto">Don't just take our word for it.</p>
          </AnimatedSection>

          <AnimatedStaggerGroup className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Sarah M.", text: "The Mosaic Latte is genuinely the best coffee I've had in the city. The atmosphere is perfect for getting work done or catching up with friends." },
              { name: "James T.", text: "Incredible pastries and the baristas really know their craft. I come here every morning and the consistency is unmatched." },
              { name: "Elena R.", text: "A hidden gem! The interior design is gorgeous and warm. Their seasonal menu always has something exciting to try." }
            ].map((review, i) => (
              <AnimatedStaggerItem key={i}>
                <Card className="bg-white/5 border-white/10 backdrop-blur-sm h-full text-white">
                  <CardContent className="p-8">
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} className="w-5 h-5 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-lg leading-relaxed mb-6 text-white/90">"{review.text}"</p>
                    <div className="font-serif font-medium text-primary">— {review.name}</div>
                  </CardContent>
                </Card>
              </AnimatedStaggerItem>
            ))}
          </AnimatedStaggerGroup>
        </div>
      </section>

      {/* EVENTS & VISIT */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Events */}
            <div>
              <AnimatedSection>
                <h2 className="text-3xl font-serif font-bold mb-8">Upcoming Events</h2>
                <div className="space-y-6">
                  {[
                    { title: "Seasonal Pumpkin Menu Launch", date: "Oct 1st", icon: <Coffee className="w-5 h-5" /> },
                    { title: "Friday Live Jazz Night", date: "Every Friday, 7PM", icon: <CalendarDays className="w-5 h-5" /> },
                    { title: "Loyalty Member Sale (20% Off)", date: "Next Weekend", icon: <Star className="w-5 h-5" /> }
                  ].map((event, i) => (
                    <div key={i} className="flex gap-4 p-6 rounded-2xl bg-secondary/30 border border-border/50 hover:bg-secondary/50 transition-colors">
                      <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        {event.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-lg mb-1">{event.title}</h4>
                        <p className="text-sm text-muted-foreground">{event.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </AnimatedSection>
            </div>

            {/* Visit Us */}
            <div>
              <AnimatedSection delay={0.2} className="h-full bg-secondary/20 p-8 md:p-10 rounded-3xl border border-border">
                <h2 className="text-3xl font-serif font-bold mb-8">Visit Us</h2>
                
                <div className="space-y-8 mb-10">
                  <div className="flex gap-4">
                    <MapPin className="w-6 h-6 text-primary shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-lg mb-1">Address</h4>
                      <p className="text-muted-foreground">42 Mosaic Lane<br />Portland, OR 97201</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <Clock className="w-6 h-6 text-primary shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-lg mb-1">Hours</h4>
                      <div className="text-muted-foreground space-y-1">
                        <p className="flex justify-between w-48"><span>Mon - Fri</span> <span>7am - 8pm</span></p>
                        <p className="flex justify-between w-48"><span>Sat - Sun</span> <span>8am - 9pm</span></p>
                      </div>
                    </div>
                  </div>
                </div>

                <Button asChild className="w-full py-6 text-lg rounded-xl">
                  <Link href="/contact">Get Directions</Link>
                </Button>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
