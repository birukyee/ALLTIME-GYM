import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
// import heroImg from "@/assets/gym-hero.jpg";
import heroImg from "@/assets/allt.jpg";
const HeroSection = () => (
  <section className="relative min-h-screen flex items-center overflow-hidden">
    {/* Background image */}
    <div className="absolute inset-0">
      <img src={heroImg} alt="Gym interior" width={1920} height={1080} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
      <div className="absolute inset-0 bg-radial-lime" />
    </div>

    <div className="container relative z-10 pt-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 mb-6">
          <Zap className="h-4 w-4 text-primary" />
          <span className="text-xs font-medium text-primary">ALL TIME GYM MANAGEMENT </span>
        </div>

        <h1 className="font-display text-6xl sm:text-8xl leading-none tracking-wide mb-6">
          <span className="text-foreground">MANAGE.</span>
          <br />
          <span className="text-gradient-lime">TRAIN.</span>
          <br />
          <span className="text-gradient-gold">DOMINATE.</span>
        </h1>

        <p className="text-lg text-muted-foreground max-w-md mb-8">
          The all-in-one platform to manage memberships, track performance, and grow your fitness empire.
        </p>

        {/* <div className="flex flex-wrap gap-4">
          <Button size="lg" className="glow-lime gap-2 text-base">
            Start Free Trial <ArrowRight className="h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10 gap-2 text-base">
            Watch Demo
          </Button>
        </div> */}
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
