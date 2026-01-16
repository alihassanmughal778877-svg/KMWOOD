import { motion } from "framer-motion";

interface SectionTitleProps {
  subtitle?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

const SectionTitle = ({
  subtitle,
  title,
  description,
  align = "center",
  light = false,
}: SectionTitleProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className={`mb-12 md:mb-16 ${align === "center" ? "text-center" : "text-left"}`}
    >
      {subtitle && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className={`inline-block text-sm uppercase tracking-[0.2em] font-sans font-medium mb-4 ${
            light ? "text-gold" : "text-gold"
          }`}
        >
          {subtitle}
        </motion.span>
      )}
      <h2
        className={`font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${
          light ? "text-primary-foreground" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`max-w-2xl text-base md:text-lg ${
            align === "center" ? "mx-auto" : ""
          } ${light ? "text-primary-foreground/70" : "text-muted-foreground"}`}
        >
          {description}
        </p>
      )}
      
      {/* Decorative line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className={`mt-6 h-[2px] w-20 bg-gradient-to-r from-gold to-primary ${
          align === "center" ? "mx-auto" : ""
        }`}
      />
    </motion.div>
  );
};

export default SectionTitle;
