import React, { useState, useRef, useEffect } from "react";
import { Globe, Languages, Check, ChevronDown, Sparkles } from "lucide-react";
import { useLanguage, REGIONAL_LANGUAGES, RegionalLanguageCode } from "../context/LanguageContext";

interface RegionalLanguageSelectorProps {
  compact?: boolean;
}

export const RegionalLanguageSelector: React.FC<RegionalLanguageSelectorProps> = ({ compact = false }) => {
  const { currentLanguage, setLanguage, selectedOption } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`glass-btn flex items-center gap-2 rounded-xl cursor-pointer whitespace-nowrap shrink-0 ${
          compact
            ? "px-2.5 py-1.5 text-xs text-slate-700 dark:text-slate-200"
            : "h-9 px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400"
        }`}
        title="Select Regional Language (क्षेत्रीय भाषा)"
      >
        <span className="text-sm leading-none">{selectedOption.flag}</span>
        <Languages className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
        <span className="font-bold tracking-tight">
          {selectedOption.nativeName}
        </span>
        <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 shrink-0 ${isOpen ? "rotate-180 text-blue-500" : ""}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2.5 w-64 rounded-2xl glass-dropdown py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
          <div className="px-3.5 py-2 border-b border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-tight text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-blue-500" />
              <span>Regional Language</span>
            </span>
            <span className="text-[11px] text-blue-600 dark:text-blue-400 font-semibold">
              13 Languages
            </span>
          </div>

          <div className="max-h-72 overflow-y-auto py-1 px-1.5 space-y-0.5 custom-scrollbar">
            {REGIONAL_LANGUAGES.map((lang) => {
              const isSelected = currentLanguage === lang.code;
              return (
                <button
                  key={lang.code}
                  onClick={() => {
                    setLanguage(lang.code as RegionalLanguageCode);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl flex items-center justify-between transition text-xs cursor-pointer ${
                    isSelected
                      ? "glass-btn-active font-bold text-white"
                      : "text-slate-700 dark:text-slate-200 hover:bg-blue-500/10 dark:hover:bg-white/5"
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <span className="text-base">{lang.flag}</span>
                    <div>
                      <div className="font-semibold flex items-center space-x-1.5">
                        <span>{lang.nativeName}</span>
                        {lang.code !== "en" && (
                          <span className={`text-[10px] font-normal ${isSelected ? "text-blue-100" : "text-slate-400"}`}>
                            ({lang.name})
                          </span>
                        )}
                      </div>
                      <span className={`text-[10px] block ${isSelected ? "text-blue-100/90" : "text-slate-400"}`}>
                        {lang.scriptHint}
                      </span>
                    </div>
                  </div>

                  {isSelected && <Check className="w-4 h-4 text-white shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="px-3 pt-2 pb-1 border-t border-slate-200/60 dark:border-slate-700/60 text-[10px] text-slate-500 dark:text-slate-400 text-center flex items-center justify-center space-x-1">
            <Sparkles className="w-3 h-3 text-amber-500 shrink-0" />
            <span>AI Tutor replies in your chosen language</span>
          </div>
        </div>
      )}
    </div>
  );
};
