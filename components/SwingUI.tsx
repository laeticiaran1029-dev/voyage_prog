import React from 'react';

// Common border styles for the 3D Swing look
const BORDER_OUTSET = "border-t-white border-l-white border-b-gray-600 border-r-gray-600 border-2";
const BORDER_INSET = "border-t-gray-600 border-l-gray-600 border-b-white border-r-white border-2";

export const SwingFrame: React.FC<{ title: string; children: React.ReactNode; width?: string; height?: string }> = ({ title, children, width = "w-full", height = "h-full" }) => (
  <div className={`flex flex-col bg-[#c0c0c0] ${BORDER_OUTSET} shadow-2xl ${width} ${height} max-w-6xl max-h-[90vh]`}>
    {/* Title Bar */}
    <div className="bg-[#000080] text-white px-2 py-1 flex justify-between items-center select-none font-bold text-sm">
      <div className="flex items-center gap-2">
        <div className="w-4 h-4 bg-white/20 border border-white/40"></div> {/* Mock Icon */}
        <span>{title}</span>
      </div>
      <div className="flex gap-1">
        <button className="w-5 h-5 bg-[#c0c0c0] text-black text-xs font-bold leading-none border-t-white border-l-white border-b-black border-r-black border flex items-center justify-center">_</button>
        <button className="w-5 h-5 bg-[#c0c0c0] text-black text-xs font-bold leading-none border-t-white border-l-white border-b-black border-r-black border flex items-center justify-center">□</button>
        <button className="w-5 h-5 bg-[#c0c0c0] text-black text-xs font-bold leading-none border-t-white border-l-white border-b-black border-r-black border flex items-center justify-center">X</button>
      </div>
    </div>
    {/* Content Area */}
    <div className="flex-1 p-1 overflow-hidden flex flex-col">
       {children}
    </div>
  </div>
);

export const SwingPanel: React.FC<{ children: React.ReactNode; className?: string; title?: string }> = ({ children, className = "", title }) => (
  <div className={`bg-[#c0c0c0] ${className}`}>
    {title && (
       <fieldset className={`border border-gray-500 p-2 mb-2 ${className}`}>
         <legend className="px-1 text-xs text-black ml-2">{title}</legend>
         {children}
       </fieldset>
    )}
    {!title && children}
  </div>
);

export const SwingButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ children, className = "", disabled, ...props }) => (
  <button 
    className={`
      bg-[#c0c0c0] px-4 py-1 text-sm text-black 
      active:border-t-gray-600 active:border-l-gray-600 active:border-b-white active:border-r-white 
      ${disabled ? 'text-gray-500' : 'active:bg-[#b0b0b0]'}
      ${BORDER_OUTSET}
      ${className}
    `}
    disabled={disabled}
    {...props}
  >
    {children}
  </button>
);

export const SwingTextField: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input 
    className={`bg-white px-1 py-0.5 text-sm text-black ${BORDER_INSET} outline-none w-full`}
    {...props}
  />
);

export const SwingTextArea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = (props) => (
  <textarea 
    className={`bg-white px-1 py-0.5 text-sm text-black ${BORDER_INSET} outline-none w-full font-mono resize-none`}
    {...props}
  />
);

export const SwingLabel: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <label className={`text-black text-xs select-none ${className}`}>
    {children}
  </label>
);

export const SwingTabPane: React.FC<{ 
  tabs: { id: string; label: string; content: React.ReactNode }[] 
}> = ({ tabs }) => {
  const [activeTab, setActiveTab] = React.useState(tabs[0].id);

  return (
    <div className="flex flex-col h-full">
      <div className="flex border-b border-gray-600 px-1 pt-1 gap-0.5">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              px-3 py-1 text-xs rounded-t mr-0.5 mb-[-1px] z-10
              ${activeTab === tab.id 
                ? `bg-[#c0c0c0] ${BORDER_OUTSET} border-b-[#c0c0c0] pb-1.5` 
                : 'bg-[#a0a0a0] border border-gray-600 pb-1 mt-1 text-gray-700 hover:bg-[#b0b0b0]'}
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className={`flex-1 bg-[#c0c0c0] ${BORDER_OUTSET} p-4 overflow-auto`}>
        {tabs.find(t => t.id === activeTab)?.content}
      </div>
    </div>
  );
};

export const SwingScrollPanel: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className="" }) => (
    <div className={`bg-white ${BORDER_INSET} overflow-auto ${className}`}>
        {children}
    </div>
);