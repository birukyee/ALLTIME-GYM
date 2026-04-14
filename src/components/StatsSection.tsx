import { motion } from "framer-motion";
import { Users, TrendingUp, Dumbbell, Crown } from "lucide-react";

const stats = [
  { icon: Users, value: "2,450", label: "Active Members", color: "text-primary" },
  { icon: TrendingUp, value: "98%", label: "Retention Rate", color: "text-accent" },
  { icon: Dumbbell, value: "120+", label: "Daily Classes", color: "text-primary" },
  { icon: Crown, value: "45", label: "Pro Trainers", color: "text-accent" },
];

const StatsSection = () => (
  <section className="py-20 border-y border-border bg-surface">
    <div className="container">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center"
          >
            <stat.icon className={`h-8 w-8 mx-auto mb-3 ${stat.color}`} />
            <p className="font-display text-4xl sm:text-5xl text-foreground">{stat.value}</p>
            <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default StatsSection;
