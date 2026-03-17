import { AnimatedSection, AnimatedStaggerGroup, AnimatedStaggerItem } from "@/components/animated-section";

export default function About() {
  return (
    <div className="pt-24 min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* about page hero cafe interior wide shot */}
          <img
            src="https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=1920&h=1080&fit=crop"
            alt="BrewMosaic Cafe interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <AnimatedSection>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Our Story</h1>
            <p className="text-xl max-w-2xl mx-auto text-white/90">
              More than just a coffee shop. A mosaic of community, craft, and culture.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="prose prose-lg md:prose-xl text-muted-foreground mx-auto">
            <h2 className="text-3xl font-serif text-foreground mb-8 text-center">Founded in 2018</h2>
            <p>
              BrewMosaic began with a simple idea: that coffee is a connector. It connects the farmer in Ethiopia to the roaster in Portland, and ultimately, it connects the people sitting across from each other in our café.
            </p>
            <p>
              Our founders spent years traveling to coffee-producing regions, learning about the delicate process of cultivating the perfect bean. When they returned, they wanted to create a space that honored that process while providing a warm, inclusive environment for the local community.
            </p>
            <blockquote className="border-l-4 border-primary pl-6 my-10 italic font-serif text-2xl text-foreground">
              "We believe that a great cup of coffee can change the trajectory of someone's day."
            </blockquote>
            <p>
              Every detail of our space—from the locally crafted ceramic mugs to the acoustic playlists—has been intentionally chosen to make you feel at home. We roast in small batches, bake our pastries in-house daily, and train our baristas not just in technique, but in hospitality.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Meet the Team</h2>
            <p className="text-muted-foreground">The passionate people behind your daily brew.</p>
          </AnimatedSection>

          <AnimatedStaggerGroup className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { 
                name: "David Chen", 
                role: "Head Roaster", 
                img: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&h=600&fit=crop" 
              },
              { 
                name: "Maria Rodriguez", 
                role: "Lead Barista", 
                img: "https://images.unsplash.com/photo-1583336214304-453db47f9602?w=600&h=600&fit=crop" 
              },
              { 
                name: "Sam Taylor", 
                role: "Pastry Chef", 
                img: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&h=600&fit=crop" 
              }
            ].map((member, i) => (
              <AnimatedStaggerItem key={i} className="text-center">
                <div className="mb-6 overflow-hidden rounded-full aspect-square w-48 mx-auto border-4 border-white shadow-xl">
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <h3 className="text-xl font-bold font-serif mb-1">{member.name}</h3>
                <p className="text-primary font-medium">{member.role}</p>
              </AnimatedStaggerItem>
            ))}
          </AnimatedStaggerGroup>
        </div>
      </section>
    </div>
  );
}
