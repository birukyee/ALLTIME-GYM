import { motion } from "framer-motion";
import { Users, CalendarDays, CreditCard, BarChart3, Shield, Bell } from "lucide-react";

const features = [
  { icon: Users, title: "Member Management", desc: "Track memberships, attendance, and member profiles with ease." },
  { icon: CalendarDays, title: "Class Scheduling", desc: "Create and manage group classes, personal training sessions." },
  { icon: CreditCard, title: "Billing & Payments", desc: "Automated invoicing, payment tracking, and subscription plans." },
  { icon: BarChart3, title: "Analytics Dashboard", desc: "Real-time insights on revenue, growth, and member engagement." },
  { icon: Shield, title: "Access Control", desc: "Smart check-in system with role-based staff permissions." },
  { icon: Bell, title: "Smart Notifications", desc: "Automated reminders for renewals, classes, and promotions." },
];

const FeaturesSection = () => (
  <section className="py-24 bg-background bg-grid">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="font-display text-5xl sm:text-6xl text-foreground mb-4">
          EVERYTHING YOU <span className="text-gradient-lime">NEED</span>
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto">
          Powerful tools designed for modern gym owners and fitness studios.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="group rounded-xl border border-border bg-card p-6 hover:border-primary/40 transition-all duration-300 hover:glow-lime"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
              <f.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-display text-xl text-foreground mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
