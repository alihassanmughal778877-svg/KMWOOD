import { motion } from "framer-motion";
import SectionTitle from "@/components/SectionTitle";
import ServiceCard from "@/components/ServiceCard";

import heroImage from "@/assets/hero-kitchen.jpg";
import serviceKitchen from "@/assets/service-kitchen.jpg";
import serviceDoors from "@/assets/service-doors.jpg";
import serviceWardrobe from "@/assets/service-wardrobe.jpg";
import serviceMediaWall from "@/assets/service-media-wall.jpg";
import serviceFeatureWall from "@/assets/service-feature-wall.jpg";
import serviceVanity from "@/assets/service-vanity.jpg";
import serviceBedroom from "@/assets/service-bedroom.jpg";
import serviceFurniture from "@/assets/service-furniture.jpg";

const services = [
  {
    name: "Kitchen",
    slug: "kitchen",
    shortDescription: "Transform your kitchen into a masterpiece of craftsmanship with premium hardwoods and precision joinery.",
    image: serviceKitchen,
  },
  {
    name: "Doors",
    slug: "doors",
    shortDescription: "Make a lasting first impression with our handcrafted doors, from grand entrances to elegant interior panels.",
    image: serviceDoors,
  },
  {
    name: "Wardrobe",
    slug: "wardrobe",
    shortDescription: "Maximize your space with custom wardrobes designed to your exact specifications with built-in organization.",
    image: serviceWardrobe,
  },
  {
    name: "Media Wall",
    slug: "media-wall",
    shortDescription: "Create the ultimate entertainment centerpiece that seamlessly integrates technology with sophisticated design.",
    image: serviceMediaWall,
  },
  {
    name: "Feature Wall",
    slug: "feature-wall",
    shortDescription: "Add character and warmth to any room with stunning feature walls, from accent panels to full installations.",
    image: serviceFeatureWall,
  },
  {
    name: "Vanity",
    slug: "vanity",
    shortDescription: "Elevate your bathroom with a bespoke vanity combining durability with refined aesthetics.",
    image: serviceVanity,
  },
  {
    name: "Bedroom Furniture",
    slug: "bedroom-furniture",
    shortDescription: "Create your personal sanctuary with handcrafted bedroom furniture made to last generations.",
    image: serviceBedroom,
  },
  {
    name: "All Furniture",
    slug: "all-furniture",
    shortDescription: "Explore our complete collection of custom furniture for every room in your home or office.",
    image: serviceFurniture,
  },
];

const Services = () => {
  return (
    <div className="page-transition pt-24">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="KMWOOD services"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/80" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-block text-amber-500 font-sans text-sm uppercase tracking-[0.3em] mb-6">
              What We Offer
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Our Services
            </h1>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed">
              From bespoke kitchens to custom furniture, we bring your vision to
              life with unparalleled craftsmanship and attention to detail.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <SectionTitle
            subtitle="Explore Our Expertise"
            title="Premium Woodworking Services"
            description="Each service is delivered with the same commitment to excellence that has defined KMWOOD for over two decades."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={service.slug}
                name={service.name}
                slug={service.slug}
                shortDescription={service.shortDescription}
                imageUrl={service.image}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <SectionTitle
            subtitle="How We Work"
            title="Our Process"
            description="A seamless journey from concept to completion."
          />

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", description: "We discuss your vision, requirements, and preferences in detail." },
              { step: "02", title: "Design", description: "Our team creates detailed designs and 3D renders for your approval." },
              { step: "03", title: "Crafting", description: "Master craftsmen bring your design to life using premium materials." },
              { step: "04", title: "Installation", description: "Professional installation with meticulous attention to detail." },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <span className="inline-block text-4xl font-serif font-bold text-amber-600 mb-4">
                  {item.step}
                </span>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
