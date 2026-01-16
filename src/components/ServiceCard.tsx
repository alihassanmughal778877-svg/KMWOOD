import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
  name: string;
  slug: string;
  shortDescription: string;
  imageUrl: string;
  index: number;
}

const ServiceCard = ({ name, slug, shortDescription, imageUrl, index }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link
        to={`/services/${slug}`}
        className="group block bg-card rounded-sm overflow-hidden shadow-card hover:shadow-luxury transition-all duration-500"
      >
        {/* Image */}
        <div className="aspect-[4/3] image-hover-zoom">
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="font-serif text-xl md:text-2xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
            {name}
          </h3>
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
            {shortDescription}
          </p>
          <div className="flex items-center gap-2 text-primary font-medium text-sm uppercase tracking-wider">
            <span>Explore</span>
            <ArrowRight
              size={16}
              className="group-hover:translate-x-2 transition-transform duration-300"
            />
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ServiceCard;
