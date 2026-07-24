import { useStore } from '../store/useStore';
import { motion } from 'framer-motion';
import { Mail, ExternalLink, Code } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

function Portfolio() {
  const { resumeData } = useStore();
  const { personalInfo, experience, projects, skills } = resumeData;

  if (!personalInfo.fullName) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-gray-500">
        <p className="text-xl">Your portfolio is empty.</p>
        <p className="text-sm mt-2">Go to the Builder and fill out your details or load sample data.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 pb-20">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-heading font-extrabold text-white mb-6"
          >
            Hi, I'm <span className="text-blue-500">{personalInfo.fullName}</span>.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-2xl text-slate-400 font-light mb-8 max-w-2xl"
          >
            {personalInfo.title} based in {personalInfo.location}.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="flex gap-4"
          >
            {personalInfo.github && <a href={`https://${personalInfo.github}`} target="_blank" rel="noreferrer" className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-colors"><FaGithub className="w-6 h-6" /></a>}
            {personalInfo.linkedin && <a href={`https://${personalInfo.linkedin}`} target="_blank" rel="noreferrer" className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-colors"><FaLinkedin className="w-6 h-6" /></a>}
            {personalInfo.email && <a href={`mailto:${personalInfo.email}`} className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-colors"><Mail className="w-6 h-6" /></a>}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-slate-800/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-heading font-bold mb-8">About Me</h2>
          <p className="text-lg text-slate-300 leading-relaxed max-w-3xl">{personalInfo.summary}</p>
          
          <div className="mt-12 flex flex-wrap gap-2">
            {skills.languages.map((skill, i) => (
              <span key={i} className="px-4 py-2 bg-blue-500/10 text-blue-400 rounded-full text-sm font-medium border border-blue-500/20">{skill}</span>
            ))}
            {skills.frameworks.map((skill, i) => (
              <span key={i} className="px-4 py-2 bg-emerald-500/10 text-emerald-400 rounded-full text-sm font-medium border border-emerald-500/20">{skill}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-heading font-bold mb-12">Experience</h2>
          <div className="space-y-12">
            {experience.map((exp) => (
              <div key={exp.id} className="relative pl-8 border-l border-slate-700">
                <div className="absolute w-4 h-4 bg-blue-500 rounded-full -left-[9px] top-1.5 border-4 border-slate-900" />
                <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                <div className="text-lg text-blue-400 mb-4">{exp.company} <span className="text-slate-500 text-sm ml-2">{exp.startDate} - {exp.endDate}</span></div>
                <ul className="space-y-3">
                  {exp.bullets.filter(b => b.trim()).map((bullet, i) => (
                    <li key={i} className="text-slate-300 text-lg leading-relaxed flex items-start gap-3">
                      <span className="text-blue-500 mt-1.5">•</span> {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      {projects.length > 0 && (
        <section className="py-20 px-4 bg-slate-800/50">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-heading font-bold mb-12">Projects</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((proj) => (
                <div key={proj.id} className="bg-slate-900 p-8 rounded-2xl border border-slate-700 hover:border-blue-500/50 transition-colors group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                      <Code className="w-6 h-6" />
                    </div>
                    {proj.link && <a href={`https://${proj.link}`} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white"><ExternalLink className="w-5 h-5" /></a>}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{proj.name}</h3>
                  <p className="text-slate-400 mb-6 line-clamp-3">{proj.description}</p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {proj.techStack.map((tech, i) => (
                      <span key={i} className="text-xs font-mono px-2 py-1 bg-slate-800 text-slate-300 rounded">{tech}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default Portfolio;