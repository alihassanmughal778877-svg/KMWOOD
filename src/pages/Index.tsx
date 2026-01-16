import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Award, Users, Hammer, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionTitle from "@/components/SectionTitle";
import ServiceCard from "@/components/ServiceCard";

import heroImage from "@/assets/hero-kitchen.jpg";
import aboutImage from "@/assets/about-craftsman.jpg";
import serviceKitchen from "@/assets/service-kitchen.jpg";
import serviceDoors from "@/assets/service-doors.jpg";
import serviceWardrobe from "@/assets/service-wardrobe.jpg";
import serviceMediaWall from "@/assets/service-media-wall.jpg";
import serviceFeatureWall from "@/assets/service-feature-wall.jpg";
import serviceVanity from "@/assets/service-vanity.jpg";
import serviceBedroom from "@/assets/service-bedroom.jpg";
import serviceFurniture from "@/assets/service-furniture.jpg";

const services = [
  { name: "Kitchen", slug: "kitchen", shortDescription: "Bespoke kitchen designs with premium hardwoods", image: serviceKitchen },
  { name: "Doors", slug: "doors", shortDescription: "Handcrafted doors that make an impression", image: serviceDoors },
  { name: "Wardrobe", slug: "wardrobe", shortDescription: "Custom fitted wardrobes for your space", image: serviceWardrobe },
  { name: "Media Wall", slug: "media-wall", shortDescription: "Sophisticated media wall solutions", image: serviceMediaWall },
  { name: "Feature Wall", slug: "feature-wall", shortDescription: "Stunning accent walls and panels", image: serviceFeatureWall },
  { name: "Vanity", slug: "vanity", shortDescription: "Bespoke bathroom vanity solutions", image: serviceVanity },
  { name: "Bedroom Furniture", slug: "bedroom-furniture", shortDescription: "Handcrafted bedroom furniture", image: serviceBedroom },
  { name: "All Furniture", slug: "all-furniture", shortDescription: "Complete custom furniture collection", image: serviceFurniture },
];

const stats = [
  { icon: Award, value: "25+", label: "Years Experience" },
  { icon: Users, value: "2,000+", label: "Happy Clients" },
  { icon: Hammer, value: "5,000+", label: "Projects Completed" },
  { icon: Star, value: "100%", label: "Satisfaction Rate" },
];

const Index = () => {
  return (
    <div className="page-transition">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Luxury kitchen craftsmanship"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/70 to-transparent" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-6 relative z-10 pt-24">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-block text-amber-500 font-sans text-sm uppercase tracking-[0.3em] mb-6"
            >
              Premium Woodworking Since 2000
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-tight"
            >
              Crafting Excellence
              <br />
              <span className="text-amber-500">in Wood</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/80 text-lg md:text-xl mb-10 leading-relaxed"
            >
              Premium custom furniture and woodworking for those who appreciate
              true craftsmanship. Every piece tells a story of dedication and artistry.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link to="/services">
                <Button variant="luxury" size="lg">
                  Explore Services
                  <ArrowRight size={18} />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="luxuryOutline" size="lg">
                  Get Free Quote
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
          >
            <motion.div className="w-1.5 h-3 bg-amber-500 rounded-full mt-2" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 gradient-wood">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-8 h-8 text-amber-500 mx-auto mb-3" />
                <div className="font-serif text-3xl md:text-4xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-white/70 text-sm uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-sm overflow-hidden shadow-luxury">
                <img
                  src={aboutImage}
                  alt="Master craftsman at work"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative frame */}
              <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-amber-600/30 rounded-sm -z-10" />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="inline-block text-amber-600 font-sans text-sm uppercase tracking-[0.2em] mb-4">
                Our Legacy
              </span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                A Heritage of
                <br />
                Fine Craftsmanship
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                For over two decades, KMWOOD has been synonymous with exceptional
                woodworking. We blend traditional techniques with modern innovation
                to create pieces that stand the test of time.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Our master craftsmen bring decades of experience to every project,
                ensuring that each piece is not just furniture, but a legacy. We
                source only the finest hardwoods and employ time-honored techniques
                passed down through generations.
              </p>
              <Link to="/about">
                <Button variant="default" size="lg">
                  Learn Our Story
                  <ArrowRight size={18} />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <SectionTitle
            subtitle="What We Offer"
            title="Our Expertise"
            description="From bespoke kitchens to custom furniture, we bring your vision to life with unparalleled craftsmanship."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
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

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Link to="/services">
              <Button variant="luxury" size="lg">
                View All Services
                <ArrowRight size={18} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 gradient-wood relative overflow-hidden">
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6"
            >
              Ready to Transform Your Space?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-white/80 text-lg mb-10"
            >
              Let's discuss your vision and create something extraordinary together.
              Contact us for a free consultation and quote.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Link to="/contact">
                <Button variant="gold" size="lg">
                  Start Your Project
                  <ArrowRight size={18} />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
