import { motion } from "framer-motion";
import { Check, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "MONTHLY",
    price: "2500 BIRR",
    period: "/month",
    //features: ["Up to 100 members", "Basic scheduling", "Payment tracking", "Email support"],
    highlighted: true,
  },
  {
    name: "QUARTERLY",
    price: "7000 BIRR",
    period: "/month",
    //features: ["Unlimited members", "Advanced analytics", "Multi-location", "Priority support", "Custom branding", "API access"],
    highlighted: false,
  },
  {
    name: "SEMI-ANNUALLY",
    price: "14000 BIRR",
    period: "/month",
    //features: ["Everything in Pro", "Dedicated manager", "White-label solution", "SLA guarantee", "Custom integrations"],
    highlighted: false,
  },
];

const PricingSection = () => (
  <section className="py-24 bg-surface">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="font-display text-5xl sm:text-6xl text-foreground mb-4">
          CHOOSE YOUR <span className="text-gradient-gold">PLAN</span>
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto">
          Flexible pricing that scales with your business.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`relative rounded-xl border p-8 flex flex-col ${
              plan.highlighted
                ? "border-primary bg-primary/5 glow-lime"
                : "border-border bg-card"
            }`}
          >
            {plan.highlighted && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1">
                <Crown className="h-3 w-3 text-primary-foreground" />
                <span className="text-xs font-bold text-primary-foreground">MOST POPULAR</span>
              </div>
            )}
            <h3 className="font-display text-2xl text-foreground">{plan.name}</h3>
            <div className="mt-4 mb-6">
              <span className="font-display text-5xl text-foreground">{plan.price}</span>
              <span className="text-muted-foreground">{plan.period}</span>
            </div>
            {/* <ul className="space-y-3 mb-8 flex-1">
              {plan.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Check className="h-4 w-4 text-primary flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul> */}
            {/* <Button
              className={plan.highlighted ? "glow-lime" : ""}
              variant={plan.highlighted ? "default" : "outline"}
            >
              Get Started
            </Button> */}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default PricingSection;
