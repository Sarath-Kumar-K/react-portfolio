import { portfolioData } from '../../data/portfolio';
import { motion } from 'framer-motion';
import { Terminal, Database, Globe, Layers, Settings, Code } from 'lucide-react';

const categoryConfig = {
  languages: { icon: Code, label: "Core Languages" },
  frontend: { icon: Globe, label: "Frontend Layer" },
  backend: { icon: Server, label: "Backend Core" },
  databases: { icon: Database, label: "Data Persistence" },
  core: { icon: Settings, label: "System Architecture" }
};

// Assuming Server was meant to replace Layers for Backend, let's just make sure imports are correct
import { Server } from 'lucide-react';

export const Skills = () => {
  const categories = Object.entries(portfolioData.skills);

  return (
    <section id="skills" className="py-20 border-t border-border bg-muted/30">
      <div className="max-w-6xl mx-auto px-4">
        <div className="font-mono text-sm text-accent mb-4">GET /system/capabilities</div>
        <h2 className="text-3xl font-bold mb-12">Technical Skills</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map(([key, skills], index) => {
            const config = categoryConfig[key] || { icon: Terminal, label: key };
            const Icon = config.icon;

            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 border border-border bg-card rounded-xl group relative overflow-hidden shadow-sm"
              >
                {/* Node interconnection dashed line effect on hover */}
                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-2 h-2 rounded-full bg-accent animate-ping duration-1000"></div>
                </div>

                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/50">
                  <div className="p-2 bg-muted rounded-md text-foreground">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-lg">{config.label}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span 
                      key={skill} 
                      className="px-3 py-1 font-mono text-xs border border-border bg-background rounded text-muted-foreground hover:border-accent/50 hover:text-foreground transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
