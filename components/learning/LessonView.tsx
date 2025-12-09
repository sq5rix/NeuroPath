import React from 'react';
import { useNeuro } from '../../context/NeuroContext';
import { determineComplexity, getAdaptedContent, mockLessonContent } from '../../services/ContentAdaptor';
import { Layers, ChevronRight, Info } from 'lucide-react';

const LessonView: React.FC = () => {
  const { brainState } = useNeuro();
  
  // Real-time adaptation
  const complexity = determineComplexity(brainState);

  return (
    <div className="flex-1 overflow-y-auto p-6 lg:p-10 relative">
      
      {/* Adaptation Indicator */}
      <div className="sticky top-0 z-10 flex justify-end mb-6">
        <div className={`
          px-4 py-2 rounded-full border backdrop-blur-md text-xs font-bold uppercase tracking-wider transition-all duration-500
          ${complexity === 'high' ? 'bg-emerald-900/50 border-emerald-500/50 text-emerald-400' : ''}
          ${complexity === 'medium' ? 'bg-blue-900/50 border-blue-500/50 text-blue-400' : ''}
          ${complexity === 'low' ? 'bg-amber-900/50 border-amber-500/50 text-amber-400' : ''}
        `}>
          Mode: {complexity} Density
        </div>
      </div>

      <div className="max-w-3xl mx-auto space-y-12">
        
        {/* Header */}
        <div>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-4">
            Quantum Mechanics 101
          </h1>
          <p className="text-slate-400 flex items-center gap-2">
            <Layers size={16} /> Module 3: Fundamentals of Matter
          </p>
        </div>

        {/* Content Blocks */}
        {mockLessonContent.map((block) => {
          const content = getAdaptedContent(block, complexity);
          
          return (
            <div key={block.id} className="transition-all duration-700 ease-in-out">
              <h3 className="text-xl font-semibold text-slate-200 mb-4 flex items-center gap-2">
                <ChevronRight className="text-blue-500" />
                {block.baseContent}
              </h3>
              
              <div className={`
                p-6 rounded-xl border transition-all duration-700
                ${complexity === 'low' ? 'bg-slate-800/80 border-slate-600 text-lg leading-relaxed text-slate-100' : ''}
                ${complexity === 'medium' ? 'bg-slate-900/50 border-slate-800 text-base leading-7 text-slate-300' : ''}
                ${complexity === 'high' ? 'bg-transparent border-transparent text-sm font-mono text-slate-400' : ''}
              `}>
                {content}
                
                {complexity === 'low' && (
                  <div className="mt-4 p-3 bg-blue-900/20 border border-blue-800 rounded-lg flex gap-3 items-start">
                    <Info className="text-blue-400 shrink-0 mt-0.5" size={18} />
                    <p className="text-sm text-blue-200">
                      <strong>Helper Tip:</strong> We simplified this concept because your focus seems a bit low right now. Take a deep breath!
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Dynamic Image Placeholder */}
        <div className="w-full h-64 rounded-xl overflow-hidden relative group">
           <img 
            src={complexity === 'low' ? "https://picsum.photos/800/400?blur=2" : "https://picsum.photos/800/400"} 
            alt="Quantum Visualization" 
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
          />
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
            <p className="text-sm text-slate-300 font-mono">fig 1.2: Wave Function Collapse</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LessonView;