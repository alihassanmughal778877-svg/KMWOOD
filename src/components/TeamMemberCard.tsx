import { motion } from "framer-motion";

interface TeamMemberCardProps {
  name: string;
  role: string;
  bio: string;
  imageUrl?: string;
  index: number;
}

const TeamMemberCard = ({ name, role, bio, imageUrl, index }: TeamMemberCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group"
    >
      <div className="bg-card rounded-sm overflow-hidden shadow-card hover:shadow-luxury transition-all duration-500">
        {/* Image */}
        <div className="aspect-[3/4] bg-secondary overflow-hidden">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center gradient-wood">
              <span className="font-serif text-4xl text-primary-foreground font-bold">
                {name.split(" ").map((n) => n[0]).join("")}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 text-center">
          <h3 className="font-serif text-xl font-semibold text-foreground mb-1">
            {name}
          </h3>
          <p className="text-gold font-sans text-sm uppercase tracking-wider mb-3">
            {role}
          </p>
          <p className="text-muted-foreground text-sm line-clamp-3">
            {bio}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default TeamMemberCard;
