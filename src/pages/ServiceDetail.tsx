import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ImageLightbox from "@/components/ImageLightbox";

import serviceKitchen from "@/assets/service-kitchen.jpg";
import serviceDoors from "@/assets/service-doors.jpg";
import serviceWardrobe from "@/assets/service-wardrobe.jpg";
import serviceMediaWall from "@/assets/service-media-wall.jpg";
import serviceFeatureWall from "@/assets/service-feature-wall.jpg";
import serviceVanity from "@/assets/service-vanity.jpg";
import serviceBedroom from "@/assets/service-bedroom.jpg";
import serviceFurniture from "@/assets/service-furniture.jpg";
import heroImage from "@/assets/hero-kitchen.jpg";

const serviceData: Record<string, {
  name: string;
  description: string;
  heroImage: string;
  features: string[];
}> = {
  kitchen: {
    name: "Kitchen",
    description: "Transform your kitchen into a masterpiece of craftsmanship. Our bespoke kitchen designs combine functionality with timeless elegance, using premium hardwoods and precision joinery. From traditional to contemporary styles, we create kitchens that become the heart of your home.",
    heroImage: serviceKitchen,
    features: ["Custom cabinetry", "Premium hardwoods", "Integrated storage solutions", "Bespoke island designs", "Hand-finished details"],
  },
  doors: {
    name: "Doors",
    description: "Make a lasting first impression with our handcrafted doors. From grand entrance doors to elegant interior panels, each piece is a testament to fine woodworking. We offer a range of styles from classic paneled designs to modern minimalist options.",
    heroImage: serviceDoors,
    features: ["Entrance doors", "Interior doors", "Barn doors", "French doors", "Custom carvings"],
  },
  wardrobe: {
    name: "Wardrobe",
    description: "Maximize your space with custom wardrobes designed to your exact specifications. Our fitted solutions offer both beauty and practicality, with intelligent storage solutions that make the most of every inch.",
    heroImage: serviceWardrobe,
    features: ["Walk-in closets", "Built-in wardrobes", "Dressing rooms", "Custom interiors", "Soft-close mechanisms"],
  },
  "media-wall": {
    name: "Media Wall",
    description: "Create the ultimate entertainment centerpiece. Our media walls seamlessly integrate technology with sophisticated design, hiding cables and components while showcasing your entertainment system in style.",
    heroImage: serviceMediaWall,
    features: ["Integrated TV mounting", "Hidden cable management", "Built-in lighting", "Storage solutions", "Fireplace integration"],
  },
  "feature-wall": {
    name: "Feature Wall",
    description: "Add character and warmth to any room with our stunning feature walls. From accent panels to full installations, we create walls that become conversation pieces and transform ordinary spaces.",
    heroImage: serviceFeatureWall,
    features: ["3D wall panels", "Wood slat walls", "Accent panels", "Geometric designs", "Custom patterns"],
  },
  vanity: {
    name: "Vanity",
    description: "Elevate your bathroom with a bespoke vanity. Combining durability with refined aesthetics, our vanities are designed to withstand daily use while adding luxury to your personal space.",
    heroImage: serviceVanity,
    features: ["Marble tops", "Custom sinks", "Waterproof finishes", "Storage solutions", "Mirror integration"],
  },
  "bedroom-furniture": {
    name: "Bedroom Furniture",
    description: "Create your personal sanctuary with our handcrafted bedroom furniture. From bed frames to nightstands, wardrobes to dressers, each piece is made to last and designed to create a cohesive, relaxing atmosphere.",
    heroImage: serviceBedroom,
    features: ["Bed frames", "Headboards", "Nightstands", "Dressers", "Benches"],
  },
  "all-furniture": {
    name: "All Furniture",
    description: "Explore our complete collection of custom furniture for every room. Tables, chairs, shelving, desks, and more – all crafted with the same attention to detail and quality that defines KMWOOD.",
    heroImage: serviceFurniture,
    features: ["Dining tables", "Bookcases", "Desks", "Coffee tables", "Shelving units"],
  },
};

// Generate placeholder gallery images
const generateGalleryImages = (serviceName: string, heroImage: string) => {
  const images = [{ url: heroImage, alt: `${serviceName} example 1` }];
  // Add more placeholder images - in production these would come from database
  for (let i = 2; i <= 12; i++) {
    images.push({ url: heroImage, alt: `${serviceName} example ${i}` });
  }
  return images;
};

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const service = slug ? serviceData[slug] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!service) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-4xl font-bold text-foreground mb-4">
            Service Not Found
          </h1>
          <Link to="/services">
            <Button variant="default">
              <ArrowLeft size={18} />
              Back to Services
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const galleryImages = generateGalleryImages(service.name, service.heroImage);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  return (
    <div className="page-transition pt-24">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={service.heroImage}
            alt={service.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/70" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors mb-6"
            >
              <ArrowLeft size={18} />
              <span className="text-sm uppercase tracking-wider">Back to Services</span>
            </Link>
            
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              {service.name}
            </h1>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed">
              {service.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4"
          >
            {service.features.map((feature, index) => (
              <motion.span
                key={feature}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="px-6 py-3 bg-card rounded-full text-foreground font-medium shadow-card"
              >
                {feature}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block text-amber-600 font-sans text-sm uppercase tracking-[0.2em] mb-4">
              Our Work
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
              {service.name} Gallery
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.03 }}
                className="group cursor-pointer image-hover-zoom aspect-square rounded-sm overflow-hidden shadow-card"
                onClick={() => openLightbox(index)}
              >
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/30 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity text-white font-medium">
                    View
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-muted-foreground mt-8"
          >
            Click any image to view in full size
          </motion.p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 gradient-wood">
        <div className="container mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl md:text-4xl font-bold text-white mb-6"
          >
            Interested in {service.name}?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/80 text-lg mb-8 max-w-2xl mx-auto"
          >
            Let's discuss your project and create something extraordinary together.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link to="/contact">
              <Button variant="gold" size="lg">
                Get a Free Quote
                <ArrowRight size={18} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <ImageLightbox
        images={galleryImages}
        currentIndex={currentImageIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={nextImage}
        onPrev={prevImage}
      />
    </div>
  );
};

export default ServiceDetail;
