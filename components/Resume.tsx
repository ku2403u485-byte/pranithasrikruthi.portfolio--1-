import React, { useRef, useState } from 'react';

declare var html2pdf: any;

export const Resume: React.FC = () => {
  const printableRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const designSkills = [
    'Editorial Design',
    'Typography',
    'Poster Design',
    'Book Design',
    'Layout Systems',
    'Illustration (basic)'
  ];

  const softwareSkills = [
    'Adobe Illustrator',
    'Photoshop',
    'InDesign',
    'Figma'
  ];

  const softSkills = [
    'Communication',
    'Leadership',
    'Problem Solving',
    'Time Management',
    'Adaptability'
  ];

  const handleDownloadPDF = async () => {
    if (!printableRef.current || isDownloading) return;

    setIsDownloading(true);

    const element = printableRef.current;
    
    const opt = {
      margin: 10,
      filename: 'Pranitha_Srikruthi_Resume.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 3, // Higher scale for professional clarity
        useCORS: true, 
        backgroundColor: '#F6F1E9',
        scrollY: 0,
        scrollX: 0,
        windowWidth: 1000,
        logging: false
      },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    };

    try {
      await html2pdf().set(opt).from(element).save();
    } catch (error) {
      console.error('PDF Generation failed:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section 
      id="resume" 
      className="section-beige px-6 py-40 max-w-full mx-auto scroll-mt-0 relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        {/* Printable Container optimized for A4 proportions */}
        <div 
          ref={printableRef} 
          className="bg-[#F6F1E9] p-10 md:p-14 border border-black/5 shadow-sm overflow-hidden"
          style={{ minHeight: '1100px' }} // Approximate A4 height to prevent cutting
        >
          {/* Header Section with Image */}
          <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-8">
            <div className="space-y-6 flex-grow">
              <div className="space-y-1">
                <div className="relative inline-block">
                  <h2 className="font-display text-5xl font-bold text-[#121212]">Resume</h2>
                  <div className="absolute -bottom-1 left-0 w-8 h-0.5 bg-black/10 rounded-full" />
                </div>
                <div className="pt-8">
                  <h3 className="font-display text-3xl font-bold text-zinc-900 leading-tight">Pranitha Srikruthi</h3>
                  <p className="font-display text-emerald-600 text-xl font-semibold mt-1">Visual Communication Student</p>
                </div>
              </div>
              
              <div className="space-y-4 pt-6 border-t border-black/5 max-w-xl">
                 <h4 className="text-zinc-400 uppercase tracking-[0.4em] text-[10px] font-bold">Profile</h4>
                 <p className="font-display text-lg text-zinc-800 leading-relaxed font-medium">
                  Visual Communication student focused on graphic design, typography, and editorial systems. Interested in building concept-driven visual identities and publication design. Seeking opportunities to gain industry experience through internships and apprenticeships.
                </p>
              </div>
            </div>

            {/* User Image in Resume */}
            <div className="shrink-0">
              <div className="w-36 h-48 md:w-44 md:h-56 rounded-2xl overflow-hidden border-4 border-white shadow-lg bg-zinc-100">
                <img 
                  src="https://i.ibb.co/KcBm9vTF/portfolio-pic-of-myself.jpg" 
                  alt="Pranitha Srikruthi" 
                  className="w-full h-full object-cover"
                  crossOrigin="anonymous"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            {/* Main Content Column */}
            <div className="md:col-span-7 space-y-12">
              <div className="space-y-6">
                <h4 className="text-zinc-400 uppercase tracking-[0.4em] text-[10px] font-bold">Education</h4>
                <div className="border-l-2 border-emerald-500/20 pl-6 space-y-3">
                  <h5 className="font-display text-xl font-bold text-zinc-900">Unitedworld Institute of Design, Karnavati University</h5>
                  <p className="text-base text-zinc-600 font-medium">B.Des Visual Communication</p>
                  <p className="text-[11px] uppercase tracking-widest text-emerald-600 font-bold">2024 – Present</p>
                </div>
              </div>

              <div className="space-y-6">
                 <h4 className="text-zinc-400 uppercase tracking-[0.4em] text-[10px] font-bold">Involvement</h4>
                 <div className="border-l-2 border-zinc-200 pl-6 space-y-3">
                   <h5 className="font-display text-lg font-bold text-zinc-900">Student Portfolio Curation</h5>
                   <p className="text-sm md:text-base text-zinc-600 leading-relaxed">Developing visual systems for academic projects and exploring experimental typography through self-initiated studies.</p>
                 </div>
              </div>
            </div>

            {/* Sidebar Column */}
            <div className="md:col-span-5 space-y-12">
              <div className="space-y-6">
                <h4 className="text-zinc-400 uppercase tracking-[0.4em] text-[10px] font-bold">Technical Skills</h4>
                <div className="space-y-6">
                  <div>
                    <p className="text-[11px] font-bold text-zinc-500 mb-3 uppercase tracking-widest">Design</p>
                    <div className="flex flex-wrap gap-2.5">
                      {designSkills.map((skill) => (
                        <span key={skill} className="px-3.5 py-1.5 bg-white rounded border border-black/5 text-[10.5px] font-bold uppercase tracking-widest text-zinc-600 shadow-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-zinc-500 mb-3 uppercase tracking-widest">Software</p>
                    <div className="flex flex-wrap gap-2.5">
                      {softwareSkills.map((item) => (
                        <span key={item} className="px-3.5 py-1.5 bg-white rounded border border-black/5 text-[10.5px] font-bold uppercase tracking-widest text-zinc-600 shadow-sm">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="text-zinc-400 uppercase tracking-[0.4em] text-[10px] font-bold">Interpersonal</h4>
                <div className="flex flex-wrap gap-2.5">
                  {softSkills.map((skill) => (
                    <span key={skill} className="px-3.5 py-1.5 bg-white rounded border border-black/5 text-[10.5px] font-bold uppercase tracking-widest text-zinc-600 shadow-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Details in Resume for Professionalism */}
          <div className="mt-20 pt-10 border-t border-black/5 grid grid-cols-2 gap-4">
             <div>
                <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mb-1.5">Email</p>
                <p className="text-[14px] font-bold text-zinc-800">pranithasrikruthiparupalli@gmail.com</p>
             </div>
             <div className="text-right">
                <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mb-1.5">Phone</p>
                <p className="text-[14px] font-bold text-zinc-800">+91 89194 89957</p>
             </div>
          </div>
        </div>

        {/* Download Button - At the end, outside the printable box */}
        <div className="flex justify-start mt-12" data-html2canvas-ignore="true">
          <button 
            onClick={handleDownloadPDF}
            disabled={isDownloading}
            className={`group flex items-center gap-2 text-black hover:text-emerald-600 transition-all font-bold text-[11px] uppercase tracking-[0.3em] ${isDownloading ? 'opacity-50 cursor-wait' : ''}`}
          >
            {isDownloading ? 'Generating PDF...' : 'Download Resume'}
            {!isDownloading && (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-y-0.5 transition-transform">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </section>
  );
};
