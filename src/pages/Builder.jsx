import { useState, useRef } from 'react';
import { useStore } from '../store/useStore';
import { polishText, simulateAIDelay } from '../utils/aiPolish';
import ResumePreview from '../components/ResumePreview';
import { Sparkles, Download, Loader2, Trash2, Plus } from 'lucide-react';
import html2pdf from 'html2pdf.js';

function Builder() {
  const { resumeData, updatePersonalInfo, addExperience, updateExperience, removeExperience, loadSampleData, clearData } = useStore();
  const [isPolishing, setIsPolishing] = useState(false);
  const resumeRef = useRef();

  const handleDownloadPDF = () => {
    const element = resumeRef.current;
    const opt = {
      margin: 0,
      filename: `${resumeData.personalInfo.fullName.replace(/\\s+/g, '_') || 'Resume'}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
  };

  const handlePolishSummary = async () => {
    setIsPolishing(true);
    const polished = await polishText(resumeData.personalInfo.summary, 'summary');
    updatePersonalInfo({ summary: polished });
    setIsPolishing(false);
  };

  return (
    <div className="max-w-[1600px] mx-auto px-4 py-8 grid lg:grid-cols-2 gap-8 h-[calc(100vh-8rem)]">
      {/* Editor Panel */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-y-auto p-6 custom-scrollbar">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Edit Details</h2>
          <div className="flex gap-2">
            <button onClick={loadSampleData} className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-md font-medium transition-colors">Load Sample</button>
            <button onClick={clearData} className="px-3 py-1.5 text-sm text-red-600 bg-red-50 hover:bg-red-100 rounded-md font-medium transition-colors">Clear</button>
          </div>
        </div>

        {/* Personal Info */}
        <section className="space-y-4 mb-8">
          <h3 className="text-lg font-semibold border-b pb-2">Personal Information</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input type="text" value={resumeData.personalInfo.fullName} onChange={(e) => updatePersonalInfo({ fullName: e.target.value })} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
              <input type="text" value={resumeData.personalInfo.title} onChange={(e) => updatePersonalInfo({ title: e.target.value })} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" value={resumeData.personalInfo.email} onChange={(e) => updatePersonalInfo({ email: e.target.value })} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <input type="text" value={resumeData.personalInfo.location} onChange={(e) => updatePersonalInfo({ location: e.target.value })} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" />
            </div>
          </div>
          
          <div className="mt-4">
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-medium text-gray-700">Professional Summary</label>
              <button 
                onClick={handlePolishSummary}
                disabled={isPolishing || !resumeData.personalInfo.summary}
                className="text-xs flex items-center gap-1 text-primary-600 hover:text-primary-700 font-medium disabled:opacity-50"
              >
                {isPolishing ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                AI Polish
              </button>
            </div>
            <textarea 
              rows={4}
              value={resumeData.personalInfo.summary} 
              onChange={(e) => updatePersonalInfo({ summary: e.target.value })} 
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none resize-none"
            />
          </div>
        </section>

        {/* Experience - Simplified for brevity */}
        <section className="space-y-4">
          <div className="flex justify-between items-center border-b pb-2">
            <h3 className="text-lg font-semibold">Experience</h3>
            <button onClick={() => addExperience({ company: '', role: '', startDate: '', endDate: '', bullets: [''] })} className="text-sm flex items-center gap-1 text-primary-600 font-medium hover:text-primary-700">
              <Plus className="w-4 h-4" /> Add
            </button>
          </div>
          
          {resumeData.experience.map((exp, index) => (
            <div key={exp.id} className="p-4 border rounded-xl bg-gray-50 relative group">
              <button onClick={() => removeExperience(exp.id)} className="absolute top-4 right-4 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                <Trash2 className="w-4 h-4" />
              </button>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <input type="text" placeholder="Company" value={exp.company} onChange={(e) => updateExperience(exp.id, { company: e.target.value })} className="w-full px-3 py-2 border rounded-lg bg-white" />
                <input type="text" placeholder="Role" value={exp.role} onChange={(e) => updateExperience(exp.id, { role: e.target.value })} className="w-full px-3 py-2 border rounded-lg bg-white" />
              </div>
              <textarea 
                placeholder="Achievements (one per line)" 
                rows={3} 
                value={exp.bullets.join('\\n')}
                onChange={(e) => updateExperience(exp.id, { bullets: e.target.value.split('\\n') })}
                className="w-full px-3 py-2 border rounded-lg bg-white resize-none" 
              />
            </div>
          ))}
        </section>

      </div>

      {/* Preview Panel */}
      <div className="bg-gray-200 rounded-2xl overflow-y-auto flex justify-center p-8 relative custom-scrollbar">
        <div className="absolute top-4 right-4 z-10">
          <button 
            onClick={handleDownloadPDF}
            className="flex items-center gap-2 px-4 py-2 bg-gray-900 hover:bg-black text-white rounded-lg font-medium shadow-xl transition-transform hover:scale-105"
          >
            <Download className="w-4 h-4" />
            Download PDF
          </button>
        </div>
        <div ref={resumeRef} className="bg-white w-[8.5in] min-h-[11in] shadow-2xl origin-top sm:scale-100 md:scale-90 lg:scale-100 xl:scale-100">
          <ResumePreview data={resumeData} />
        </div>
      </div>
    </div>
  );
}

export default Builder;