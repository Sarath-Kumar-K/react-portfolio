import { portfolioData } from '../../data/portfolio';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';

export const Projects = () => {
  return (
    <section id="projects" className="py-20 border-t border-border">
      <div className="max-w-6xl mx-auto px-4">
        <div className="font-mono text-sm text-accent mb-4">GET /work/highlights</div>
        <h2 className="text-3xl font-bold mb-12">System Implementations</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {portfolioData.projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col h-full border border-border bg-card rounded-xl overflow-hidden shadow-sm"
            >
              {/* Project Header Bar mimicking a terminal frame */}
              <div className="h-10 bg-muted border-b border-border flex items-center px-4 justify-between">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400/80"></div>
                </div>
                <div className="font-mono text-xs text-muted-foreground">~/projects/{project.id}</div>
              </div>

              <div className="p-6 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold group">
                    {project.title}
                    <Activity className="inline-block ml-2 w-4 h-4 text-accent animate-pulse opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <div className="font-mono text-xs px-2 py-1 bg-muted rounded text-muted-foreground whitespace-nowrap">
                    {project.date}
                  </div>
                </div>

                <p className="text-muted-foreground mb-6 max-w-sm">
                  {project.description}
                </p>

                <ul className="mb-6 space-y-2 text-sm flex-grow">
                  {project.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-primary mt-1">↳</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-border/50">
                  {project.techStack.map((tech) => (
                    <span 
                      key={tech}
                      className="px-2 py-1 font-mono text-[10px] uppercase border border-border bg-background rounded-sm text-foreground/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
