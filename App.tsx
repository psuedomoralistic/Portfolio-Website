
import React from 'react';
import { RESUME_DATA } from './constants';
import { Section } from './components/Section';
import { AIAssistant } from './components/AIAssistant';
import { PortfolioAssets } from './components/PortfolioAssets';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white selection:bg-black selection:text-white px-6 md:px-12 lg:px-24">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-sm z-40 border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex justify-between items-end">
          <div className="flex flex-col">
            <h1 className="text-lg font-bold tracking-tighter uppercase leading-none">{RESUME_DATA.name}</h1>
            <span className="text-[10px] tracking-widest uppercase mt-1 opacity-60">IT Project Manager</span>
          </div>
          <div className="hidden md:flex gap-8 text-[10px] font-bold tracking-widest uppercase">
            <a href="#experience" className="hover:line-through">Experience</a>
            <a href="#projects" className="hover:line-through">Projects</a>
            <a href="#skills" className="hover:line-through">Skills</a>
            <a href="#contact" className="hover:line-through">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-40 pb-24 border-b border-black">
        <div className="max-w-6xl flex flex-col md:flex-row gap-12 items-start">
          {/* Profile Picture */}
          {RESUME_DATA.profilePicture && (
            <div className="w-48 h-48 md:w-64 md:h-64 flex-shrink-0 bg-gray-100 border border-black overflow-hidden relative group">
              <img 
                src={RESUME_DATA.profilePicture} 
                alt={RESUME_DATA.name}
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
              />
            </div>
          )}
          
          <div className="flex-1">
            <p className="mono text-sm mb-6 opacity-60 tracking-tight">Based in {RESUME_DATA.location}</p>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-light leading-tight tracking-tight mb-12">
              Delivering business value through <span className="font-bold">scalable IT systems</span> and <span className="font-bold italic">data-driven insights</span>.
            </h2>
            <div className="flex flex-wrap gap-x-12 gap-y-4">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest opacity-50 mb-1">Email</span>
                <a href={`mailto:${RESUME_DATA.email}`} className="text-sm font-medium hover:underline decoration-1">{RESUME_DATA.email}</a>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest opacity-50 mb-1">Phone</span>
                <span className="text-sm font-medium">{RESUME_DATA.phone}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Summary */}
      <Section title="Overview">
        <p className="text-xl md:text-2xl font-normal leading-relaxed text-gray-800">
          {RESUME_DATA.summary}
        </p>
      </Section>

      {/* Experience */}
      <Section title="Experience & Portfolio" id="experience">
        <div className="space-y-24">
          {RESUME_DATA.professionalExperience.map((exp, idx) => (
            <div key={idx} className="group">
              <div className="flex flex-col md:flex-row justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold uppercase">{exp.company}</h3>
                  <p className="text-lg text-gray-600 mt-1">{exp.title}</p>
                </div>
                <div className="text-right mt-2 md:mt-0">
                  <span className="mono text-sm font-medium">{exp.period}</span>
                  <p className="text-xs text-gray-400 tracking-wider uppercase">{exp.location}</p>
                </div>
              </div>
              <ul className="space-y-4 max-w-3xl">
                {exp.points.map((point, pIdx) => (
                  <li key={pIdx} className="flex gap-4 group">
                    <span className="text-black font-bold opacity-0 group-hover:opacity-100 transition-opacity">—</span>
                    <span className="text-sm md:text-base text-gray-700 leading-relaxed translate-x-[-12px] group-hover:translate-x-0 transition-transform">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
              {/* Portfolio Assets for Experience */}
              <PortfolioAssets assets={exp.assets} />
            </div>
          ))}
        </div>
      </Section>

      {/* Early Career */}
      <Section title="Early Career">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {RESUME_DATA.earlyCareerExperience.map((exp, idx) => (
            <div key={idx} className="border-l border-gray-100 pl-6 hover:border-black transition-colors">
              <span className="mono text-[10px] uppercase text-gray-400 mb-2 block">{exp.period}</span>
              <h3 className="text-lg font-bold uppercase">{exp.company}</h3>
              <p className="text-sm mb-4 text-gray-600">{exp.title}</p>
              <ul className="space-y-2">
                {exp.points.map((p, i) => (
                  <li key={i} className="text-xs text-gray-500 leading-normal">{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Projects & Awards */}
      <Section title="Selected Projects" id="projects">
        <div className="space-y-24">
          {RESUME_DATA.projects.map((proj, idx) => (
            <div key={idx}>
              <div className="flex flex-col md:flex-row justify-between items-baseline mb-4 gap-2">
                <h3 className="text-xl font-bold uppercase">{proj.name}</h3>
                <span className="mono text-xs opacity-60">{proj.period}</span>
              </div>
              {proj.award && (
                <div className="inline-block bg-black text-white text-[10px] font-bold tracking-widest px-3 py-1 uppercase mb-6">
                  {proj.award}
                </div>
              )}
              <ul className="space-y-3 max-w-3xl mb-8">
                {proj.points.map((pt, i) => (
                  <li key={i} className="text-base text-gray-700 leading-relaxed flex gap-3">
                    <span className="opacity-40">•</span>
                    {pt}
                  </li>
                ))}
              </ul>
              {/* Portfolio Assets for Projects */}
              <PortfolioAssets assets={proj.assets} />
            </div>
          ))}
        </div>
      </Section>

      {/* Skills */}
      <Section title="Expertise & Tools" id="skills">
        <div className="space-y-12">
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-6 opacity-40">Core Competencies</h4>
            <div className="flex flex-wrap gap-3">
              {RESUME_DATA.skills.core.map((skill, i) => (
                <span key={i} className="px-4 py-2 border border-black text-sm uppercase tracking-tight hover:bg-black hover:text-white transition-colors cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-6 opacity-40">Technical Stack</h4>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {RESUME_DATA.skills.tools.map((tool, i) => (
                  <span key={i} className="mono text-sm border-b border-transparent hover:border-black transition-colors cursor-default">{tool}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-6 opacity-40">Languages</h4>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {RESUME_DATA.skills.languages.map((lang, i) => (
                  <span key={i} className="text-sm font-medium border-l-2 border-black pl-2">{lang}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Education */}
      <Section title="Education">
        <div className="space-y-12">
          {RESUME_DATA.education.map((edu, idx) => (
            <div key={idx} className="flex flex-col md:flex-row justify-between gap-4 group">
              <div>
                <h3 className="text-lg font-bold group-hover:underline decoration-1 underline-offset-4 transition-all">{edu.school}</h3>
                <p className="text-sm text-gray-600">{edu.degree}</p>
              </div>
              <div className="md:text-right">
                <span className="mono text-xs font-medium block">{edu.period}</span>
                <span className="text-[10px] uppercase text-gray-400 block tracking-widest">{edu.location}</span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Footer */}
      <footer id="contact" className="pt-24 pb-12 border-t border-black mt-24">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 uppercase tracking-tighter">Ready to scale?</h2>
            <div className="space-y-6">
              <a href={`mailto:${RESUME_DATA.email}`} className="block text-2xl md:text-3xl font-light hover:line-through transition-all underline decoration-1 underline-offset-8">
                {RESUME_DATA.email}
              </a>
              <p className="text-lg opacity-60 leading-relaxed italic">
                Currently exploring opportunities to leverage CRM expertise and technical program delivery in global environments. 
                Based in {RESUME_DATA.location}, open to remote & hybrid roles.
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-[0.3em] font-bold mb-6 opacity-40">Interests</p>
            <div className="flex flex-col items-end gap-2">
              {RESUME_DATA.interests.map((interest, i) => (
                <span key={i} className="text-sm font-medium uppercase tracking-tighter opacity-80 hover:opacity-100 hover:tracking-normal transition-all">{interest}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-32 pt-12 flex justify-between items-end border-t border-gray-100">
          <p className="mono text-[10px] opacity-30">© 2024 JEN-CHUAN CHENG. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-4">
             <span className="text-[10px] font-bold tracking-widest uppercase opacity-40">VERSION 2.0 // PORTFOLIO MODE</span>
          </div>
        </div>
      </footer>

      {/* AI Sidekick */}
      <AIAssistant />
    </div>
  );
};

export default App;
