function ResumePreview({ data }) {
  const { personalInfo, experience, education, skills, projects } = data;

  return (
    <div className="w-full h-full p-[0.75in] bg-white text-black font-sans leading-relaxed">
      
      {/* Header */}
      <header className="text-center mb-6">
        <h1 className="text-4xl font-bold font-heading mb-1">{personalInfo.fullName || 'Full Name'}</h1>
        <div className="text-lg text-gray-700 mb-2">{personalInfo.title || 'Professional Title'}</div>
        <div className="text-sm text-gray-600 flex flex-wrap justify-center gap-x-3 gap-y-1">
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.email && <span>• {personalInfo.email}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.linkedin && <span>• {personalInfo.linkedin}</span>}
          {personalInfo.github && <span>• {personalInfo.github}</span>}
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-6">
          <p className="text-sm text-gray-800 leading-relaxed text-justify">
            {personalInfo.summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider border-b-2 border-gray-900 pb-1 mb-3">Professional Experience</h2>
          <div className="space-y-4">
            {experience.map(exp => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-[15px] text-gray-900">{exp.company}</h3>
                  <span className="text-sm text-gray-600 font-medium">{exp.startDate} – {exp.endDate}</span>
                </div>
                <div className="flex justify-between items-baseline mb-2">
                  <div className="italic text-sm text-gray-700">{exp.role}</div>
                  <div className="text-sm text-gray-600">{exp.location}</div>
                </div>
                <ul className="list-disc list-outside ml-4 space-y-1">
                  {exp.bullets.filter(b => b.trim()).map((bullet, i) => (
                    <li key={i} className="text-[13px] text-gray-800 pl-1 leading-snug">{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider border-b-2 border-gray-900 pb-1 mb-3">Key Projects</h2>
          <div className="space-y-3">
            {projects.map(proj => (
              <div key={proj.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-[14px] text-gray-900">
                    {proj.name} {proj.link && <span className="font-normal text-gray-500 text-sm ml-1">| {proj.link}</span>}
                  </h3>
                </div>
                <p className="text-[13px] text-gray-800 leading-snug mb-1">{proj.description}</p>
                <div className="text-xs text-gray-600 font-mono">
                  <span className="font-semibold text-gray-800 font-sans">Technologies:</span> {proj.techStack.join(', ')}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider border-b-2 border-gray-900 pb-1 mb-3">Education</h2>
          <div className="space-y-2">
            {education.map(edu => (
              <div key={edu.id} className="flex justify-between items-baseline">
                <div>
                  <h3 className="font-bold text-[14px] text-gray-900">{edu.institution}</h3>
                  <div className="italic text-sm text-gray-700">{edu.degree}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600 font-medium">{edu.startDate} – {edu.endDate}</div>
                  {edu.gpa && <div className="text-sm text-gray-600">GPA: {edu.gpa}</div>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {(skills.languages.length > 0 || skills.frameworks.length > 0 || skills.tools.length > 0) && (
        <section>
          <h2 className="text-sm font-bold uppercase tracking-wider border-b-2 border-gray-900 pb-1 mb-3">Technical Skills</h2>
          <div className="text-[13px] text-gray-800 space-y-1">
            {skills.languages.length > 0 && (
              <div><span className="font-bold">Languages:</span> {skills.languages.join(', ')}</div>
            )}
            {skills.frameworks.length > 0 && (
              <div><span className="font-bold">Frameworks & Libraries:</span> {skills.frameworks.join(', ')}</div>
            )}
            {skills.tools.length > 0 && (
              <div><span className="font-bold">Tools & Platforms:</span> {skills.tools.join(', ')}</div>
            )}
          </div>
        </section>
      )}

    </div>
  );
}

export default ResumePreview;