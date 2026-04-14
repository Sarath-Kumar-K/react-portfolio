import { portfolioData } from '../../data/portfolio';
import { motion } from 'framer-motion';

export const About = () => {
  return (
    <section id="about" className="py-20 border-t border-border bg-muted/30">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="font-mono text-sm text-accent mb-4">GET /profile/summary</div>
          <h2 className="text-3xl font-bold mb-8">About Me</h2>
          
          <div className="p-8 bg-card border border-border rounded-xl shadow-sm text-lg text-muted-foreground leading-relaxed">
            {portfolioData.personal.summary}
          </div>
          
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="p-4 border border-border rounded-lg bg-card text-center">
              <div className="text-2xl font-bold text-foreground">1+</div>
              <div className="text-xs font-mono text-muted-foreground mt-1">YEARS_EXP</div>
            </div>
            <div className="p-4 border border-border rounded-lg bg-card text-center">
              <div className="text-2xl font-bold text-foreground">Java</div>
              <div className="text-xs font-mono text-muted-foreground mt-1">CORE_LANG</div>
            </div>
            <div className="p-4 border border-border rounded-lg bg-card text-center">
              <div className="text-2xl font-bold text-foreground">SaaS</div>
              <div className="text-xs font-mono text-muted-foreground mt-1">DOMAIN</div>
            </div>
            <div className="p-4 border border-border rounded-lg bg-card text-center">
              <div className="text-2xl font-bold text-foreground">API</div>
              <div className="text-xs font-mono text-muted-foreground mt-1">SPECIALTY</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
