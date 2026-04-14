import { portfolioData } from '../../data/portfolio';
import { motion } from 'framer-motion';

export const Experience = () => {
  return (
    <section id="experience" className="py-20 border-t border-border">
      <div className="max-w-6xl mx-auto px-4">
        <div className="font-mono text-sm text-accent mb-4">GET /profile/experience</div>
        <h2 className="text-3xl font-bold mb-12">Work Experience</h2>

        <div className="space-y-12 border-l-2 border-border ml-2 md:ml-6">
          {portfolioData.experience.map((exp, index) => (
            <motion.div 
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline Node */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 bg-background border-2 border-accent rounded-full"></div>
              
              <div className="p-6 border border-border bg-card rounded-xl shadow-sm hover:border-muted-foreground/30 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{exp.role}</h3>
                    <div className="text-primary font-medium">{exp.company}</div>
                  </div>
                  <div className="font-mono text-sm text-muted-foreground bg-muted px-3 py-1 rounded inline-block">
                    {exp.date}
                  </div>
                </div>
                
                <p className="text-muted-foreground text-sm mb-4">{exp.description}</p>
                
                <ul className="space-y-2">
                  {exp.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-accent mt-1">▹</span>
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
