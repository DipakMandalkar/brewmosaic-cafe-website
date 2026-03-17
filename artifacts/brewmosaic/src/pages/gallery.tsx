import { AnimatedSection, AnimatedStaggerGroup, AnimatedStaggerItem } from "@/components/animated-section";

const galleryImages = [
  { url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&h=600&fit=crop", label: "Café Interior", size: "col-span-1 row-span-1" },
  { url: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800&h=1200&fit=crop", label: "Latte Art", size: "col-span-1 row-span-2" },
  { url: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=800&h=600&fit=crop", label: "Fresh Beans", size: "col-span-1 row-span-1" },
  { url: "https://images.unsplash.com/photo-1525648199074-cee30ba79a4a?w=800&h=600&fit=crop", label: "Barista at Work", size: "col-span-2 row-span-1" },
  { url: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=600&fit=crop", label: "Morning Brew", size: "col-span-1 row-span-1" },
  { url: "https://images.unsplash.com/photo-1481833761820-0509d3217039?w=800&h=1200&fit=crop", label: "Pour Over", size: "col-span-1 row-span-2" },
  { url: "https://images.unsplash.com/photo-1605338144933-28682a22ab8e?w=800&h=600&fit=crop", label: "Outdoor Seating", size: "col-span-2 row-span-1" },
  { url: "https://images.unsplash.com/photo-1579992357154-faf4bde95b3d?w=800&h=600&fit=crop", label: "Croissants", size: "col-span-1 row-span-1" },
];

export default function Gallery() {
  return (
    <div className="pt-24 min-h-screen bg-background pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center py-16 mb-8">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Visual Story</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A glimpse into the daily life at BrewMosaic. The craft, the space, and the community.
          </p>
        </AnimatedSection>

        <AnimatedStaggerGroup className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[250px]">
          {galleryImages.map((image, i) => (
            <AnimatedStaggerItem 
              key={i} 
              className={`group relative overflow-hidden rounded-2xl ${image.size} hidden md:block`}
            >
              <img 
                src={image.url} 
                alt={image.label} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <span className="text-white font-medium p-6 text-lg tracking-wide">{image.label}</span>
              </div>
            </AnimatedStaggerItem>
          ))}
          
          {/* Mobile fallback layout - simple grid without complex row spanning */}
          {galleryImages.map((image, i) => (
            <AnimatedStaggerItem 
              key={`mob-${i}`} 
              className="group relative overflow-hidden rounded-2xl aspect-square md:hidden"
            >
              <img 
                src={image.url} 
                alt={image.label} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                <span className="text-white font-medium p-4">{image.label}</span>
              </div>
            </AnimatedStaggerItem>
          ))}
        </AnimatedStaggerGroup>
      </div>
    </div>
  );
}
