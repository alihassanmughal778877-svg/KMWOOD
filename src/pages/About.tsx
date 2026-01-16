import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionTitle from "@/components/SectionTitle";

import aboutImage from "@/assets/about-craftsman.jpg";
import heroImage from "@/assets/hero-kitchen.jpg";

const values = [
  {
    title: "Excellence in Craftsmanship",
    description: "Every piece we create reflects our commitment to perfection. We never compromise on quality.",
  },
  {
    title: "Sustainable Practices",
    description: "We source our wood responsibly and use eco-friendly finishes to protect our environment.",
  },
  {
    title: "Client-Centered Approach",
    description: "Your vision drives our work. We listen, understand, and deliver beyond expectations.",
  },
  {
    title: "Timeless Design",
    description: "We create pieces that transcend trends, becoming cherished heirlooms for generations.",
  },
];

const timeline = [
  { year: "2000", title: "Foundation", description: "KMWOOD was founded with a vision to bring exceptional craftsmanship to every home." },
  { year: "2005", title: "First Showroom", description: "Opened our flagship showroom, showcasing our complete range of bespoke furniture." },
  { year: "2012", title: "National Recognition", description: "Received the National Woodworking Excellence Award for outstanding craftsmanship." },
  { year: "2018", title: "Expansion", description: "Expanded our workshop to accommodate larger projects and growing demand." },
  { year: "2024", title: "Innovation", description: "Integrated cutting-edge technology while preserving traditional techniques." },
];

const About = () => {
  return (
    <div className="page-transition pt-24">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="KMWOOD craftsmanship"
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
              Our Story
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              About KMWOOD
            </h1>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed">
              For over two decades, we've been transforming spaces with exceptional
              woodworking. Our passion for craftsmanship drives everything we do.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative order-2 lg:order-1"
            >
              <div className="aspect-[4/5] rounded-sm overflow-hidden shadow-luxury">
                <img
                  src={aboutImage}
                  alt="Master craftsman"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-full h-full border-2 border-amber-600/30 rounded-sm -z-10" />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="order-1 lg:order-2"
            >
              <span className="inline-block text-amber-600 font-sans text-sm uppercase tracking-[0.2em] mb-4">
                Our Purpose
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-8">
                Dedicated to Creating Lasting Beauty
              </h2>

              <div className="space-y-8">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                    Our Mission
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To deliver uncompromising quality and timeless design in every
                    piece we create. We believe that true luxury lies in the details,
                    and we pour our expertise into every joint, every finish, and
                    every curve.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                    Our Vision
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To be the premier choice for discerning clients who value
                    authenticity, craftsmanship, and the enduring beauty of natural
                    wood. We aspire to set the standard for bespoke woodworking
                    excellence.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <SectionTitle
            subtitle="What Drives Us"
            title="Our Core Values"
            description="The principles that guide every project and every interaction with our clients."
          />

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card p-8 rounded-sm shadow-card hover:shadow-luxury transition-shadow"
              >
                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {value.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <SectionTitle
            subtitle="Our Journey"
            title="Milestones"
            description="Key moments that have shaped KMWOOD into the company it is today."
          />

          <div className="relative max-w-4xl mx-auto">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-amber-600 via-primary to-amber-600" />

            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-amber-600 rounded-full -translate-x-1/2 z-10 shadow-glow" />

                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                }`}>
                  <span className="text-amber-600 font-serif text-2xl font-bold">
                    {item.year}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-foreground mt-2 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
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
            Ready to Create Something Beautiful?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/80 text-lg mb-8 max-w-2xl mx-auto"
          >
            Let our team of expert craftsmen bring your vision to life.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link to="/contact">
              <Button variant="gold" size="lg">
                Contact Us Today
                <ArrowRight size={18} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
