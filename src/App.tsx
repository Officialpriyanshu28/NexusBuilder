/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Menu, X, BookOpen, Layout, Code, Database, Shield, Rocket, Users, FileText, Zap, DollarSign, Settings, FolderTree, Image as ImageIcon, MousePointer2, ArrowRight, Github } from 'lucide-react';
import { blueprintSections } from './data/blueprint';
import MediaLibraryPrototype from './components/MediaLibraryPrototype';
import WebBuilderPrototype from './components/WebBuilderPrototype';

export default function App() {
  const [activeSection, setActiveSection] = useState('landing');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu when a section is clicked
  const handleSectionClick = (id: string) => {
    setActiveSection(id);
    setIsMobileMenuOpen(false);
  };

  // Scroll to top when section changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeSection]);

  return (
    <div className="flex h-screen bg-[#09090b] font-sans text-[#fafafa] overflow-hidden">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[#09090b] border-b border-[#27272a] flex items-center justify-between px-4 z-50">
        <div className="flex items-center gap-2 font-bold text-lg cursor-pointer" onClick={() => handleSectionClick('landing')}>
          <div className="w-8 h-8 bg-[#6366f1] rounded-[6px] flex items-center justify-center text-white">
            <Layout className="w-5 h-5" />
          </div>
          NexusBuilder
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-[#a1a1aa] hover:bg-[#27272a] rounded-md"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-40 w-[260px] bg-[#09090b] border-r border-[#27272a] transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:flex-shrink-0 flex flex-col
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div 
          className="hidden lg:flex h-16 items-center gap-3 px-6 border-b border-[#27272a] cursor-pointer hover:bg-[#111113] transition-colors"
          onClick={() => handleSectionClick('landing')}
        >
          <div className="w-8 h-8 bg-[#6366f1] rounded-[6px] flex items-center justify-center text-white">
            <Layout className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg tracking-tight">NexusBuilder</span>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1 mt-16 lg:mt-0 custom-scrollbar">
          
          <div className="mb-6">
            <div className="text-[0.85rem] font-semibold text-[#a1a1aa] uppercase tracking-[0.05em] mb-3 px-3">
              Interactive Prototypes
            </div>
            <button
              onClick={() => handleSectionClick('web-builder')}
              className={`
                w-full flex items-center gap-3 px-3 py-[10px] text-[0.9rem] font-medium rounded-[8px] transition-colors text-left mb-1
                ${activeSection === 'web-builder' 
                  ? 'bg-[rgba(99,102,241,0.1)] text-[#6366f1]' 
                  : 'text-[#a1a1aa] hover:bg-[#27272a] hover:text-[#fafafa]'}
              `}
            >
              <span className={`${activeSection === 'web-builder' ? 'text-[#6366f1]' : 'text-[#a1a1aa]'}`}>
                <MousePointer2 className="w-4 h-4" />
              </span>
              <span className="truncate">Advanced Web Builder</span>
            </button>
            <button
              onClick={() => handleSectionClick('media-library')}
              className={`
                w-full flex items-center gap-3 px-3 py-[10px] text-[0.9rem] font-medium rounded-[8px] transition-colors text-left mb-1
                ${activeSection === 'media-library' 
                  ? 'bg-[rgba(99,102,241,0.1)] text-[#6366f1]' 
                  : 'text-[#a1a1aa] hover:bg-[#27272a] hover:text-[#fafafa]'}
              `}
            >
              <span className={`${activeSection === 'media-library' ? 'text-[#6366f1]' : 'text-[#a1a1aa]'}`}>
                <ImageIcon className="w-4 h-4" />
              </span>
              <span className="truncate">AI Media Library</span>
            </button>
          </div>

          <div className="text-[0.85rem] font-semibold text-[#a1a1aa] uppercase tracking-[0.05em] mb-3 px-3">
            Master Plan
          </div>
          <button
            onClick={() => handleSectionClick('master-plan')}
            className={`
              w-full flex items-center gap-3 px-3 py-[8px] text-[0.85rem] font-medium rounded-[8px] transition-colors text-left mb-1
              ${activeSection === 'master-plan' 
                ? 'bg-[rgba(99,102,241,0.1)] text-[#6366f1]' 
                : 'text-[#a1a1aa] hover:bg-[#27272a] hover:text-[#fafafa]'}
            `}
          >
            <span className={`${activeSection === 'master-plan' ? 'text-[#6366f1]' : 'text-[#a1a1aa]'}`}>
              <BookOpen className="w-4 h-4" />
            </span>
            <span className="truncate">Full 24-Section Plan</span>
          </button>
        </div>
        
        <div className="p-4 border-t border-[#27272a] text-xs text-[#a1a1aa] flex items-center gap-2">
          <Github className="w-4 h-4" /> v1.0.0-alpha
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto bg-[#09090b] pt-16 lg:pt-0 flex flex-col relative">
        {activeSection === 'landing' ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center max-w-4xl mx-auto w-full">
            <div className="w-20 h-20 bg-[#6366f1] rounded-2xl flex items-center justify-center text-white mb-8 shadow-[0_0_40px_rgba(99,102,241,0.3)]">
              <Layout className="w-10 h-10" />
            </div>
            <h1 className="text-5xl font-bold text-white mb-6 tracking-tight">
              NexusBuilder <span className="text-[#6366f1]">Master Plan</span>
            </h1>
            <p className="text-xl text-[#a1a1aa] mb-12 max-w-2xl leading-relaxed">
              The complete blueprint and interactive prototype for a modern, AI-powered website builder SaaS. Designed to replace WordPress with the simplicity of Canva and the power of Webflow.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
              <div 
                onClick={() => handleSectionClick('web-builder')}
                className="bg-[#111113] border border-[#27272a] hover:border-[#6366f1] rounded-xl p-6 text-left cursor-pointer transition-all group hover:shadow-[0_0_30px_rgba(99,102,241,0.1)]"
              >
                <div className="w-12 h-12 bg-[rgba(99,102,241,0.1)] rounded-lg flex items-center justify-center text-[#6366f1] mb-4 group-hover:scale-110 transition-transform">
                  <MousePointer2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Advanced Web Builder</h3>
                <p className="text-[#a1a1aa] text-sm mb-4">Interactive drag-and-drop canvas with AI generation, GitHub export, and Firebase connect.</p>
                <div className="flex items-center text-[#6366f1] text-sm font-medium">
                  Launch Prototype <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              <div 
                onClick={() => handleSectionClick('master-plan')}
                className="bg-[#111113] border border-[#27272a] hover:border-[#6366f1] rounded-xl p-6 text-left cursor-pointer transition-all group hover:shadow-[0_0_30px_rgba(99,102,241,0.1)]"
              >
                <div className="w-12 h-12 bg-[rgba(99,102,241,0.1)] rounded-lg flex items-center justify-center text-[#6366f1] mb-4 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Read the Blueprint</h3>
                <p className="text-[#a1a1aa] text-sm mb-4">Explore the 24-section master plan covering architecture, database, MVP features, and roadmap.</p>
                <div className="flex items-center text-[#6366f1] text-sm font-medium">
                  Start Reading <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </div>
        ) : activeSection === 'web-builder' ? (
          <WebBuilderPrototype />
        ) : activeSection === 'media-library' ? (
          <div className="max-w-4xl mx-auto px-6 py-8 lg:py-12 lg:px-12 w-full">
            <MediaLibraryPrototype />
          </div>
        ) : activeSection === 'master-plan' ? (
          <div className="max-w-4xl mx-auto px-6 py-8 lg:py-12 lg:px-12 w-full">
            <div className="bg-[#111113] lg:rounded-[16px] lg:border lg:border-[#27272a] p-6 lg:p-8 relative flex flex-col">
              <h1 className="text-3xl font-bold text-[#fafafa] mb-8 pb-4 border-b border-[#27272a]">
                Master Plan (24 Sections)
              </h1>
              
              <div className="prose prose-invert max-w-none prose-headings:font-semibold prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-4 prose-p:text-[#a1a1aa] prose-p:leading-relaxed prose-li:text-[#a1a1aa] prose-strong:text-[#fafafa] prose-a:text-[#6366f1]">
                {blueprintSections.map(section => (
                  <div key={section.id} className="mb-12">
                    <h2 className="text-2xl font-bold text-white mb-4">{section.title}</h2>
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {section.content}
                    </ReactMarkdown>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </div>
      
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-gray-900/50 z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}
