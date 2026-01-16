import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionTitle from "@/components/SectionTitle";
import TeamMemberCard from "@/components/TeamMemberCard";

import heroImage from "@/assets/hero-kitchen.jpg";

const teamMembers = [
  {
    name: "Michael Kingston",
    role: "Founder & Master Craftsman",
    bio: "With over 30 years of experience, Michael founded KMWOOD to share his passion for fine woodworking with the world. His vision and expertise guide every project we undertake.",
  },
  {
    name: "Sarah Chen",
    role: "Design Director",
    bio: "Sarah brings a fresh perspective to traditional craftsmanship, blending contemporary aesthetics with timeless techniques. She leads our design team with creativity and precision.",
  },
  {
    name: "James Morrison",
    role: "Lead Carpenter",
    bio: "James specializes in bespoke kitchens and has crafted over 500 custom installations in his 20-year career. His attention to detail is unmatched.",
  },
  {
    name: "Elena Rodriguez",
    role: "Client Relations Manager",
    bio: "Elena ensures every client receives personalized attention throughout their KMWOOD journey. Her dedication to service excellence sets us apart.",
  },
  {
    name: "David Thompson",
    role: "Senior Craftsman",
    bio: "A specialist in traditional joinery, David brings decades of expertise to complex custom projects. His work has been featured in architectural publications.",
  },
  {
    name: "Lisa Park",
    role: "Project Manager",
    bio: "Lisa coordinates our projects from concept to completion, ensuring timelines are met without compromising on quality. Her organizational skills keep everything running smoothly.",
  },
  {
    name: "Robert Williams",
    role: "Finishing Specialist",
    bio: "Robert's expertise in wood finishing brings out the natural beauty in every piece. His hand-applied techniques create stunning, durable surfaces.",
  },
  {
    name: "Amanda Foster",
    role: "Interior Consultant",
    bio: "Amanda helps clients visualize their spaces and make design decisions. Her background in interior design adds valuable perspective to our projects.",
  },
];

const Team = () => {
  return (
    <div className="page-transition pt-24">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="KMWOOD team"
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
              The People Behind KMWOOD
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Our Team
            </h1>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed">
              Meet the skilled craftsmen and dedicated professionals who bring
              your visions to life with passion and precision.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <SectionTitle
            subtitle="Meet Our Experts"
            title="Dedicated Professionals"
            description="Each team member brings unique skills and decades of combined experience to every project."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {teamMembers.map((member, index) => (
              <TeamMemberCard
                key={member.name}
                name={member.name}
                role={member.role}
                bio={member.bio}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Join Us Section */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-amber-600 font-sans text-sm uppercase tracking-[0.2em] mb-4"
            >
              Careers
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6"
            >
              Join Our Team
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground text-lg mb-8"
            >
              We're always looking for talented craftsmen and professionals who
              share our passion for excellence. If you believe in quality and
              take pride in your work, we'd love to hear from you.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Link to="/contact">
                <Button variant="default" size="lg">
                  Get In Touch
                  <ArrowRight size={18} />
                </Button>
              </Link>
            </motion.div>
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
            Ready to Work With Us?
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
                Start Your Project
                <ArrowRight size={18} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Team;
