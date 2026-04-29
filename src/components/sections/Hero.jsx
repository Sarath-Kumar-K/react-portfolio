import { useState, useEffect } from 'react';
import { portfolioData } from '../../data/portfolio';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Database, Code, Shield, Server, Activity } from 'lucide-react';

const slides = [
  { id: 'java', label: 'SoftwareEngineer.java', icon: Code },
  { id: 'terminal', label: 'spring-boot-server.log', icon: Terminal },
  { id: 'architecture', label: 'system-architecture.graph', icon: Server },
  { id: 'sql', label: 'optimize_queries.sql', icon: Database }
];

export const Hero = () => {
  const { name, role, headline, email } = portfolioData.personal;
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const renderSlideContent = (id) => {
    switch(id) {
      case 'java':
        return (
          <div className="p-6 font-mono text-sm overflow-hidden flex-1 relative bg-card/20 h-full">
            <div className="text-primary/70 mb-3 hover:text-primary transition-colors duration-300">// Developer Identity Protocol</div>
            <div className="text-foreground"><span className="text-accent font-bold">public class</span> <span className="text-blue-400 font-bold">SoftwareEngineer</span> {'{'}</div>
            <div className="ml-4 mt-3">
              <span className="text-accent font-bold">String</span> name = <span className="text-green-400">"Sarath Kumar K"</span>;
            </div>
            <div className="ml-4 mt-2">
              <span className="text-accent font-bold">String</span> role = <span className="text-green-400">"Java Full-Stack Developer"</span>;
            </div>
            <div className="ml-4 mt-2">
              <span className="text-accent font-bold">String</span>[] coreStack = {'{'}
            </div>
            <div className="ml-8 text-green-400 mt-1 hover:text-green-300 transition-colors duration-300">"Java", "Spring Boot", "React", "MySQL"</div>
            <div className="ml-4 mt-1">{'}'};</div>
            <div className="ml-4 mt-4">
              <span className="text-accent font-bold">public void</span> <span className="text-blue-400">buildScalableSystems</span>() {'{'}
            </div>
            <div className="ml-8 mt-2 text-primary/70 hover:text-primary transition-colors duration-300">// Architecting multi-tenant SaaS platforms</div>
            <div className="ml-8 text-primary/70 hover:text-primary transition-colors duration-300">// Optimizing APIs & driving system efficiency</div>
            <div className="ml-8 mt-2 line-clamp-1"><span className="text-foreground">System.out.</span><span className="text-blue-400">println</span>(<span className="text-green-400">"Success: Reliable logic deployed."</span>);</div>
            <div className="ml-4 mt-2">{'}'}</div>
            <div className="mt-2 text-foreground">{'}'}</div>

            <div className="absolute bottom-6 right-6 opacity-10 pointer-events-none">
              <Code className="w-24 h-24 text-accent" />
            </div>
          </div>
        );
      case 'terminal':
        return (
          <div className="p-6 font-mono text-sm overflow-hidden flex-1 relative bg-[#0a0a0c] text-green-400 h-full border-t border-white/5">
            <div className="flex flex-col gap-1.5 opacity-90 text-xs sm:text-sm">
              <div><span className="text-muted-foreground">[INFO]</span> Starting Tomcat on port 8080 (http)</div>
              <div><span className="text-muted-foreground">[INFO]</span> Initializing Spring embedded WebApplicationContext</div>
              <div><span className="text-blue-400">[DEBUG]</span> HikariPool-1 - Starting...</div>
              <div><span className="text-blue-400">[DEBUG]</span> HikariPool-1 - Start completed.</div>
              <div><span className="text-purple-400">[TRACE]</span> Connected to PostgreSQL cluster</div>
              <div><span className="text-muted-foreground">[INFO]</span> Building JPA container EntityManagerFactory</div>
              <div className="mt-4 break-words whitespace-pre-wrap"><span className="text-yellow-400">Hibernate:</span> select t.id, t.status from tenants t where t.active = true</div>
              <div className="mt-2"><span className="text-green-500 font-bold max-w-full truncate inline-block">[SUCCESS]</span> Vembu Portal REST APIs Initialized in 2.14s</div>
              <div className="animate-pulse mt-1 w-2 h-4 bg-green-500"></div>
            </div>
            <Terminal className="absolute bottom-6 right-6 w-24 h-24 text-green-500/10 pointer-events-none" />
          </div>
        );
      case 'architecture':
        return (
          <div className="p-6 flex-1 relative bg-card/20 h-full flex items-center justify-center overflow-hidden" style={{ perspective: '1000px' }}>
            <motion.div 
               animate={{ rotateY: [0, 10, -10, 0], rotateX: [0, 5, -5, 0] }}
               transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
               className="relative w-full h-full flex items-center justify-center transform-style-3d"
            >
               {/* Center Node */}
               <div className="absolute w-20 h-20 bg-primary/20 border-2 border-primary rounded-xl flex items-center justify-center shadow-[0_0_30px_rgba(var(--primary),0.3)] z-10 backdrop-blur-md">
                 <Server className="w-10 h-10 text-primary animate-pulse" />
               </div>
               
               {/* Attached Nodes rotating around */}
               <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute w-64 h-64 border border-dashed border-border/50 rounded-full pointer-events-none" />
               
               {/* Node 1 */}
               <motion.div animate={{ rotate: -360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute top-8 left-1/2 -translate-x-1/2 w-12 h-12 bg-card border border-border rounded-lg flex items-center justify-center shadow-[0_4px_10px_rgba(0,0,0,0.5)]">
                 <Database className="w-6 h-6 text-accent" />
               </motion.div>

               {/* Node 2 */}
               <motion.div animate={{ rotate: -360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute bottom-12 right-6 w-12 h-12 bg-card border border-border rounded-lg flex items-center justify-center shadow-[0_4px_10px_rgba(0,0,0,0.5)]">
                 <Shield className="w-6 h-6 text-green-400" />
               </motion.div>

               {/* Node 3 */}
               <motion.div animate={{ rotate: -360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute bottom-12 left-6 w-12 h-12 bg-card border border-border rounded-lg flex items-center justify-center shadow-[0_4px_10px_rgba(0,0,0,0.5)]">
                 <Activity className="w-6 h-6 text-blue-400" />
               </motion.div>
            </motion.div>
          </div>
        );
      case 'sql':
        return (
          <div className="p-6 font-mono text-sm overflow-hidden flex-1 relative bg-card/20 h-full">
            <div className="text-primary/70 mb-3">// Optimizing Dashboard Load Time</div>
            <div className="text-purple-400"><span className="text-accent">EXPLAIN ANALYZE</span></div>
            <div className="ml-4 mt-2 text-foreground">
              <span className="text-accent font-bold">SELECT</span> c.id, c.name, 
            </div>
            <div className="ml-8 text-foreground">
              <span className="text-blue-400 font-bold">COUNT</span>(s.id) <span className="text-accent">AS</span> active_subscriptions
            </div>
            <div className="ml-4 text-foreground mt-1">
              <span className="text-accent font-bold">FROM</span> customers c
            </div>
            <div className="ml-4 text-foreground mt-1">
              <span className="text-accent font-bold">LEFT JOIN</span> subscriptions s <span className="text-accent">ON</span> c.id = s.customer_id
            </div>
            <div className="ml-4 text-foreground mt-1">
              <span className="text-accent font-bold">WHERE</span> c.status = <span className="text-green-400">'ACTIVE'</span>
            </div>
            <div className="ml-4 text-foreground mt-1">
              <span className="text-accent font-bold">GROUP BY</span> c.id
            </div>
            <div className="ml-4 text-foreground mt-1">
              <span className="text-accent font-bold">ORDER BY</span> active_subscriptions <span className="text-accent font-bold">DESC</span>;
            </div>
            
            <div className="mt-6 border-t border-border pt-4">
               <div className="text-green-400 flex items-center gap-2">
                 <Activity className="w-4 h-4" /> Execution Time: 45.2ms
               </div>
               <div className="text-muted-foreground text-xs mt-1 text-primary">✓ Improved performance by 30% via index on (status, id)</div>
            </div>

            <Database className="absolute bottom-6 right-6 w-24 h-24 text-accent/10 pointer-events-none" />
          </div>
        );
      default: return null;
    }
  };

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
        
        {/* Animated Carousel 3D Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="hidden md:block relative h-[420px] w-full"
          style={{ perspective: 1500 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ rotateX: 90, opacity: 0, z: -100 }}
              animate={{ rotateX: 0, opacity: 1, z: 0 }}
              exit={{ rotateX: -90, opacity: 0, z: -100 }}
              transition={{ duration: 0.8, type: 'spring', bounce: 0.2 }}
              className="absolute inset-0 rounded-xl bg-gradient-to-tr from-accent/5 to-primary/5 border border-border shadow-[0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden backdrop-blur-sm flex flex-col origin-center"
            >
              {/* Mac-style Window Header */}
              <div className="h-10 border-b border-border bg-card/50 flex items-center justify-between px-4 z-20">
                <div className="flex gap-2 items-center">
                  <div className="w-3 h-3 rounded-full bg-red-500/80 shadow-[0_0_5px_rgba(239,68,68,0.5)]"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80 shadow-[0_0_5px_rgba(234,179,8,0.5)]"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80 shadow-[0_0_5px_rgba(34,197,94,0.5)]"></div>
                  <div className="ml-2 font-mono text-xs text-muted-foreground flex items-center gap-2">
                    {(() => {
                      const Icon = slides[currentSlide].icon;
                      return <Icon className="w-3 h-3 text-primary" />;
                    })()}
                    <span className="opacity-80">{slides[currentSlide].label}</span>
                  </div>
                </div>
                
                {/* Dots for slide position */}
                <div className="flex gap-1.5 z-20">
                  {slides.map((_, i) => (
                    <button 
                      key={i} 
                      onClick={() => setCurrentSlide(i)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${i === currentSlide ? 'bg-primary w-4' : 'bg-border hover:bg-muted-foreground'}`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
              
              {/* Dynamic Content */}
              {renderSlideContent(slides[currentSlide].id)}

            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
