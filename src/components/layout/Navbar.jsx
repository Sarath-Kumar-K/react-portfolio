import { portfolioData } from '../../data/portfolio';
import { ThemeToggle } from '../ui/ThemeToggle';
import { Server } from 'lucide-react';

export const Navbar = ({ theme, toggleTheme }) => {
  const links = ['About', 'Experience', 'Projects', 'Skills'];

  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 font-mono font-bold text-lg tracking-tighter">
          <Server className="w-5 h-5 text-accent" />
          <span>{portfolioData.personal.name.split(' ')[0]}_sys</span>
        </div>
        
        <nav className="hidden md:flex gap-6 items-center">
          {links.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-sm font-mono text-muted-foreground hover:text-foreground transition-colors"
            >
              /{link.toLowerCase()}
            </button>
          ))}
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </nav>
        
        {/* Mobile Nav Toggle can be added here or just keep the theme toggle visible */}
        <div className="flex md:hidden items-center gap-4">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>
      </div>
    </header>
  );
};
