import { portfolioData } from '../../data/portfolio';
import { motion } from 'framer-motion';
import { Terminal, Database, Code, Shield } from 'lucide-react';

export const Hero = () => {
  const { name, role, headline, email } = portfolioData.personal;

  return (
    <section id="hero" className="min-h-screen flex items-center pt-20 pb-12 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-40"></div>
      
      <div className="max-w-6xl mx-auto px-4 w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent font-mono text-sm mb-6 border border-accent/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            System Online
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">
            Hi, I'm <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/50">
              {name}
            </span>
          </h1>
          
          <div className="font-mono text-xl md:text-2xl text-muted-foreground mb-6 flex items-center gap-2">
            <Terminal className="w-6 h-6" />
            <span>&gt; {role}</span>
          </div>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
            {headline}
          </p>
          
          <div className="flex gap-4">
            <a 
              href={`mailto:${email}`}
              className="px-6 py-3 bg-foreground text-background font-medium rounded-md hover:opacity-90 transition-opacity"
            >
              Initialize Contact
            </a>
            <a 
              href="#projects"
              className="px-6 py-3 border border-border rounded-md hover:bg-muted font-medium transition-colors"
            >
              View Outputs
            </a>
          </div>
        </motion.div>
        
        {/* Architecture Node Visualization */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="hidden md:block relative h-[400px]"
        >
          <div className="absolute inset-0 border border-dashed border-border rounded-xl p-8 bg-card/30 backdrop-blur-sm flex flex-col justify-center items-center">
            
            {/* Mock Server Nodes */}
            <div className="flex justify-between w-full h-full relative">
              {/* Lines bridging nodes */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: -1 }}>
                <line x1="20%" y1="50%" x2="50%" y2="20%" stroke="var(--border)" strokeWidth="2" strokeDasharray="4" />
                <line x1="20%" y1="50%" x2="50%" y2="80%" stroke="var(--border)" strokeWidth="2" strokeDasharray="4" />
                <line x1="50%" y1="20%" x2="80%" y2="50%" stroke="var(--border)" strokeWidth="2" strokeDasharray="4" />
                <line x1="50%" y1="80%" x2="80%" y2="50%" stroke="var(--border)" strokeWidth="2" strokeDasharray="4" />
              </svg>

              {/* Node 1 */}
              <div className="absolute top-1/2 left-[20%] -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-card border border-border rounded-lg flex items-center justify-center shadow-lg">
                <Code className="w-8 h-8 text-foreground/80" />
              </div>
              
              {/* Node 2 */}
              <div className="absolute top-[20%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-card border border-border rounded-lg flex items-center justify-center shadow-lg">
                <Shield className="w-8 h-8 text-foreground/80" />
              </div>

              {/* Node 3 */}
              <div className="absolute top-[80%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-card border border-border rounded-lg flex items-center justify-center shadow-lg">
                <Terminal className="w-8 h-8 text-accent" />
              </div>

              {/* Node 4 */}
              <div className="absolute top-1/2 left-[80%] -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-primary/5 border border-primary/20 rounded-xl flex items-center justify-center shadow-lg relative">
                <div className="absolute -top-3 -right-3 bg-accent w-4 h-4 rounded-full border-2 border-background animate-pulse"></div>
                <Database className="w-10 h-10 text-foreground" />
              </div>
            </div>

            <div className="absolute bottom-4 font-mono text-xs text-muted-foreground bg-card px-2 py-1 border border-border rounded">
              ARCHITECTURE_OVERVIEW_V1
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
