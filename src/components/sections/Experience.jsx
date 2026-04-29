import { portfolioData } from '../../data/portfolio';
import { motion } from 'framer-motion';

export const Experience = () => {
  // Group experience by company to render nested roles
  const groupedExperience = portfolioData.experience.reduce((acc, curr) => {
    const last = acc[acc.length - 1];
    if (last && last.company === curr.company) {
      last.roles.push(curr);
    } else {
      acc.push({
        id: curr.company,
        company: curr.company,
        roles: [curr]
      });
    }
    return acc;
  }, []);

  return (
    <section id="experience" className="py-20 border-t border-border">
      <div className="max-w-6xl mx-auto px-4">
        <div className="font-mono text-sm text-accent mb-4">GET /profile/experience</div>
        <h2 className="text-3xl font-bold mb-12">Work Experience</h2>

        <div className="space-y-12 border-l-2 border-border ml-2 md:ml-6">
          {groupedExperience.map((group, index) => (
            <motion.div 
              key={group.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Main Company Timeline Node */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 bg-background border-2 border-primary rounded-full"></div>
              
              <div className="p-6 md:p-8 border border-border bg-card/50 backdrop-blur-sm rounded-xl shadow-sm hover:border-border/80 hover:bg-card/80 transition-all duration-300">
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 border-b border-border/50 pb-4">
                  <h3 className="text-2xl font-bold text-foreground flex items-center gap-2">
                    <span className="text-primary">@</span> {group.company}
                  </h3>
                  {group.roles[0]?.location && (
                    <div className="text-sm text-muted-foreground">{group.roles[0].location}</div>
                  )}
                </div>
                
                <div className="space-y-10 pl-2">
                  {group.roles.map((role, roleIndex) => (
                    <div key={role.id} className="relative pl-6">
                       {/* Line connecting roles */}
                       {roleIndex !== group.roles.length - 1 && (
                         <div className="absolute left-[5px] top-5 w-[2px] h-[calc(100%+24px)] bg-border"></div>
                       )}
                       {/* Role Timeline Dot */}
                       <div className="absolute left-0 top-1.5 w-3 h-3 bg-accent/20 border border-accent rounded-full"></div>

                       <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                         <div className="text-lg font-bold text-foreground">{role.role}</div>
                         <div className="font-mono text-xs text-muted-foreground bg-muted/50 border border-border/50 px-2 py-1 rounded inline-block w-fit">
                           {role.date}
                         </div>
                       </div>
                       
                       <p className="text-muted-foreground text-sm mb-3">{role.description}</p>
                       
                       <ul className="space-y-2">
                         {role.bullets.map((bullet, i) => (
                           <li key={i} className="flex items-start gap-2 text-muted-foreground/80 text-sm">
                             <span className="text-accent/70 mt-0.5">▹</span>
                             <span className="leading-relaxed">{bullet}</span>
                           </li>
                         ))}
                       </ul>
                    </div>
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
