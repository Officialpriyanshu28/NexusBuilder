import React, { useState } from 'react';
import { 
  Layout, Type, Image as ImageIcon, Square, Trash2, 
  Monitor, Tablet, Smartphone, Play, Save, 
  AlignLeft, AlignCenter, AlignRight, Plus, MoveUp, MoveDown,
  Settings, Layers, MousePointer2, Eye, EyeOff, Minus,
  Sparkles, Github, Database, Video, FormInput, Navigation, PanelBottom,
  Box, AlignJustify
} from 'lucide-react';

type ElementType = 'heading' | 'paragraph' | 'button' | 'image' | 'container' | 'divider' | 'video' | 'form' | 'navbar' | 'footer' | 'icon' | 'card' | 'list' | 'accordion' | 'tabs' | 'gallery';

interface BuilderElement {
  id: string;
  type: ElementType;
  content?: string;
  styles: React.CSSProperties;
  src?: string;
}

interface Theme {
  primaryColor: string;
  fontFamily: string;
  borderRadius: string;
}

interface Page {
  id: string;
  name: string;
  elements: BuilderElement[];
}

const DEFAULT_ELEMENTS: BuilderElement[] = [
  {
    id: '1',
    type: 'container',
    styles: { padding: '64px 24px', backgroundColor: '#ffffff', textAlign: 'center' },
  },
  {
    id: '2',
    type: 'heading',
    content: 'Build Your Dream Website',
    styles: { fontSize: '48px', fontWeight: 'bold', color: '#111827', marginBottom: '24px' },
  },
  {
    id: '3',
    type: 'paragraph',
    content: 'Create stunning, responsive websites visually without writing a single line of code. Our intuitive drag-and-drop builder makes it easy for anyone to launch a professional online presence.',
    styles: { fontSize: '18px', color: '#4b5563', marginBottom: '32px', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto', lineHeight: '1.6' },
  },
  {
    id: '4',
    type: 'button',
    content: 'Start Building Free',
    styles: { backgroundColor: '#6366f1', color: '#ffffff', padding: '12px 24px', borderRadius: '8px', fontSize: '16px', fontWeight: '500', border: 'none', cursor: 'pointer', display: 'inline-block' },
  }
];

export default function WebBuilderPrototype() {
  const [pages, setPages] = useState<Page[]>([
    { id: 'page1', name: 'Home', elements: DEFAULT_ELEMENTS }
  ]);
  const [currentPageId, setCurrentPageId] = useState<string>('page1');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  
  // Modals state
  const [showAIModal, setShowAIModal] = useState(false);
  const [showGithubModal, setShowGithubModal] = useState(false);
  const [showFirebaseModal, setShowFirebaseModal] = useState(false);
  const [rightPanelTab, setRightPanelTab] = useState<'properties' | 'layers' | 'theme'>('properties');
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiTone, setAiTone] = useState('professional');
  const [aiAudience, setAiAudience] = useState('');
  const [theme, setTheme] = useState<Theme>({ primaryColor: '#6366f1', fontFamily: 'Inter', borderRadius: '8px' });

  const currentPage = pages.find(p => p.id === currentPageId) || pages[0];
  const elements = currentPage.elements;

  const setElements = (newElements: BuilderElement[]) => {
    setPages(pages.map(p => p.id === currentPageId ? { ...p, elements: newElements } : p));
  };

  const addPage = () => {
    const newPage: Page = {
      id: Date.now().toString(),
      name: `New Page ${pages.length + 1}`,
      elements: []
    };
    setPages([...pages, newPage]);
    setCurrentPageId(newPage.id);
  };

  const selectedElement = elements.find(e => e.id === selectedId);

  const addElement = (type: ElementType) => {
    const newElement: BuilderElement = {
      id: Date.now().toString(),
      type,
      styles: { padding: '16px', margin: '8px 0' },
    };

    switch (type) {
      case 'heading':
        newElement.content = 'New Heading';
        newElement.styles = { ...newElement.styles, fontSize: '32px', fontWeight: 'bold', color: '#111827' };
        break;
      case 'paragraph':
        newElement.content = 'This is a new paragraph block. Click to edit its properties.';
        newElement.styles = { ...newElement.styles, fontSize: '16px', color: '#4b5563', lineHeight: '1.5' };
        break;
      case 'button':
        newElement.content = 'Click Me';
        newElement.styles = { ...newElement.styles, backgroundColor: theme.primaryColor, color: '#ffffff', padding: '12px 24px', borderRadius: theme.borderRadius, display: 'inline-block', textAlign: 'center' };
        break;
      case 'image':
        newElement.src = 'https://picsum.photos/seed/builder/800/400';
        newElement.styles = { ...newElement.styles, width: '100%', borderRadius: '8px', objectFit: 'cover' };
        break;
      case 'container':
        newElement.styles = { ...newElement.styles, padding: '48px 24px', backgroundColor: '#f3f4f6', minHeight: '100px', borderRadius: theme.borderRadius };
        break;
      case 'divider':
        newElement.styles = { ...newElement.styles, height: '1px', backgroundColor: '#e5e7eb', margin: '24px 0', padding: '0' };
        break;
      case 'video':
        newElement.content = 'Video Placeholder';
        newElement.styles = { ...newElement.styles, width: '100%', height: '300px', backgroundColor: '#e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9ca3af', borderRadius: '8px' };
        break;
      case 'form':
        newElement.content = 'Contact Form';
        newElement.styles = { ...newElement.styles, padding: '24px', backgroundColor: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '8px' };
        break;
      case 'navbar':
        newElement.content = 'Navigation Bar';
        newElement.styles = { ...newElement.styles, padding: '16px 24px', backgroundColor: '#ffffff', borderBottom: '1px solid #e5e7eb', display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' };
        break;
      case 'footer':
        newElement.content = 'Footer Section';
        newElement.styles = { ...newElement.styles, padding: '48px 24px', backgroundColor: '#111827', color: '#ffffff', textAlign: 'center', width: '100%', marginTop: 'auto' };
        break;
      case 'icon':
        newElement.content = 'Icon';
        newElement.styles = { ...newElement.styles, fontSize: '40px', color: '#6366f1', textAlign: 'center' };
        break;
      case 'card':
        newElement.content = 'Card Content';
        newElement.styles = { ...newElement.styles, padding: '24px', backgroundColor: '#ffffff', border: '1px solid #e5e7eb', borderRadius: theme.borderRadius, boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' };
        break;
      case 'list':
        newElement.content = 'List Item';
        newElement.styles = { ...newElement.styles, padding: '8px 0', borderBottom: '1px solid #e5e7eb' };
        break;
      case 'accordion':
        newElement.content = 'Accordion Item';
        newElement.styles = { ...newElement.styles, padding: '16px', backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: '8px' };
        break;
      case 'tabs':
        newElement.content = 'Tab Item';
        newElement.styles = { ...newElement.styles, padding: '16px', backgroundColor: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '8px' };
        break;
      case 'gallery':
        newElement.content = 'Gallery Item';
        newElement.styles = { ...newElement.styles, padding: '16px', backgroundColor: '#f3f4f6', borderRadius: '8px' };
        break;
    }

    setElements([...elements, newElement]);
    setSelectedId(newElement.id);
  };

  const updateSelectedElement = (updates: Partial<BuilderElement>) => {
    if (!selectedId) return;
    setElements(elements.map(el => el.id === selectedId ? { ...el, ...updates } : el));
  };

  const updateSelectedStyles = (styleUpdates: React.CSSProperties) => {
    if (!selectedId) return;
    setElements(elements.map(el => 
      el.id === selectedId ? { ...el, styles: { ...el.styles, ...styleUpdates } } : el
    ));
  };

  const removeElement = (id: string) => {
    setElements(elements.filter(e => e.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  const moveElement = (id: string, direction: 'up' | 'down') => {
    const index = elements.findIndex(e => e.id === id);
    if (index < 0) return;
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === elements.length - 1) return;

    const newElements = [...elements];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    [newElements[index], newElements[targetIndex]] = [newElements[targetIndex], newElements[index]];
    setElements(newElements);
  };

  const renderElement = (el: BuilderElement) => {
    const isSelected = selectedId === el.id && !isPreviewMode;
    const baseClasses = `relative group transition-all duration-200 ${isSelected ? 'ring-2 ring-[#6366f1] ring-offset-2' : !isPreviewMode ? 'hover:ring-2 hover:ring-[#a1a1aa] hover:ring-offset-2' : ''}`;

    const content = () => {
      switch (el.type) {
        case 'heading': return <h2 style={el.styles}>{el.content}</h2>;
        case 'paragraph': return <p style={el.styles}>{el.content}</p>;
        case 'button': return <button style={el.styles}>{el.content}</button>;
        case 'image': return <img src={el.src} alt="Builder block" style={el.styles} referrerPolicy="no-referrer" />;
        case 'divider': return <div style={el.styles} />;
        case 'video': return <div style={el.styles}><Video className="w-8 h-8 opacity-50 mb-2" /></div>;
        case 'form': return (
          <div style={el.styles}>
            <h3 style={{marginBottom: '16px', fontSize: '18px', fontWeight: 'bold'}}>{el.content}</h3>
            <input type="text" placeholder="Name" style={{width: '100%', padding: '8px 12px', marginBottom: '12px', border: '1px solid #d1d5db', borderRadius: '4px'}} disabled={!isPreviewMode} />
            <input type="email" placeholder="Email" style={{width: '100%', padding: '8px 12px', marginBottom: '12px', border: '1px solid #d1d5db', borderRadius: '4px'}} disabled={!isPreviewMode} />
            <button style={{backgroundColor: '#6366f1', color: 'white', padding: '8px 16px', borderRadius: '4px', border: 'none', width: '100%'}}>Submit</button>
          </div>
        );
        case 'navbar': return (
          <div style={el.styles}>
            <div style={{fontWeight: 'bold', fontSize: '20px'}}>Logo</div>
            <div style={{display: 'flex', gap: '16px'}}>
              <span>Home</span><span>About</span><span>Contact</span>
            </div>
          </div>
        );
        case 'footer': return <div style={el.styles}>© 2026 Your Company. All rights reserved.</div>;
        case 'icon': return <div style={el.styles}><Sparkles /></div>;
        case 'card': return <div style={el.styles}><h3>Card Title</h3><p>Card content goes here.</p></div>;
        case 'list': return <ul style={el.styles}><li>{el.content}</li><li>List Item 2</li></ul>;
        case 'accordion': return <div style={el.styles}><strong>{el.content}</strong><p>Accordion content...</p></div>;
        case 'tabs': return <div style={el.styles}><strong>{el.content}</strong><p>Tab content...</p></div>;
        case 'gallery': return <div style={el.styles}><strong>{el.content}</strong><p>Gallery images...</p></div>;
        case 'container': return <div style={el.styles}>{el.content || (!isPreviewMode && <span className="text-gray-400 border border-dashed border-gray-300 p-4 block text-center">Empty Container</span>)}</div>;
        default: return null;
      }
    };

    return (
      <div 
        key={el.id} 
        className={baseClasses}
        onClick={(e) => { 
          if (isPreviewMode) return;
          e.stopPropagation(); 
          setSelectedId(el.id); 
        }}
      >
        {content()}
        
        {/* Element Controls (visible on hover or select) */}
        {(!isPreviewMode && (isSelected || true)) && (
          <div className={`absolute -top-8 right-0 bg-[#111113] border border-[#27272a] rounded-md shadow-lg flex items-center p-1 gap-1 z-10 ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition-opacity`}>
            <button onClick={(e) => { e.stopPropagation(); moveElement(el.id, 'up'); }} className="p-1.5 text-[#a1a1aa] hover:text-white hover:bg-[#27272a] rounded"><MoveUp className="w-3.5 h-3.5" /></button>
            <button onClick={(e) => { e.stopPropagation(); moveElement(el.id, 'down'); }} className="p-1.5 text-[#a1a1aa] hover:text-white hover:bg-[#27272a] rounded"><MoveDown className="w-3.5 h-3.5" /></button>
            <div className="w-px h-4 bg-[#27272a] mx-1"></div>
            <button onClick={(e) => { e.stopPropagation(); removeElement(el.id); }} className="p-1.5 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded"><Trash2 className="w-3.5 h-3.5" /></button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full w-full bg-[#09090b] text-[#fafafa] overflow-hidden">
      {/* Top Navigation Bar */}
      <div className="h-14 border-b border-[#27272a] bg-[#111113] flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm font-medium">
            <span className="text-[#a1a1aa]">Page:</span>
            <select 
              value={currentPageId} 
              onChange={(e) => { setCurrentPageId(e.target.value); setSelectedId(null); }}
              className="bg-[#27272a] px-3 py-1.5 rounded-md text-white hover:bg-[#3f3f46] transition-colors focus:outline-none"
            >
              {pages.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
            <button onClick={addPage} className="bg-[#27272a] p-1.5 rounded-md hover:bg-[#3f3f46] transition-colors"><Plus className="w-4 h-4" /></button>
          </div>
          
          <div className="h-6 w-px bg-[#27272a] mx-2 hidden md:block"></div>
          
          <div className="hidden md:flex items-center gap-2">
            <button onClick={() => setShowAIModal(true)} className="flex items-center gap-1.5 text-xs font-medium bg-[rgba(99,102,241,0.1)] text-[#6366f1] hover:bg-[rgba(99,102,241,0.2)] px-3 py-1.5 rounded-md transition-colors border border-[#6366f1]/20">
              <Sparkles className="w-3.5 h-3.5" /> AI Builder
            </button>
            <button onClick={() => setShowGithubModal(true)} className="flex items-center gap-1.5 text-xs font-medium text-[#a1a1aa] hover:text-white hover:bg-[#27272a] px-3 py-1.5 rounded-md transition-colors">
              <Github className="w-3.5 h-3.5" /> Export Code
            </button>
            <button onClick={() => setShowFirebaseModal(true)} className="flex items-center gap-1.5 text-xs font-medium text-[#a1a1aa] hover:text-white hover:bg-[#27272a] px-3 py-1.5 rounded-md transition-colors">
              <Database className="w-3.5 h-3.5" /> Firebase
            </button>
          </div>
        </div>

        {/* Viewport Toggles */}
        <div className="flex items-center bg-[#09090b] border border-[#27272a] rounded-lg p-1">
          <button onClick={() => setViewMode('desktop')} className={`p-1.5 rounded-md transition-colors ${viewMode === 'desktop' ? 'bg-[#27272a] text-white' : 'text-[#a1a1aa] hover:text-white'}`}><Monitor className="w-4 h-4" /></button>
          <button onClick={() => setViewMode('tablet')} className={`p-1.5 rounded-md transition-colors ${viewMode === 'tablet' ? 'bg-[#27272a] text-white' : 'text-[#a1a1aa] hover:text-white'}`}><Tablet className="w-4 h-4" /></button>
          <button onClick={() => setViewMode('mobile')} className={`p-1.5 rounded-md transition-colors ${viewMode === 'mobile' ? 'bg-[#27272a] text-white' : 'text-[#a1a1aa] hover:text-white'}`}><Smartphone className="w-4 h-4" /></button>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => {
              setIsPreviewMode(!isPreviewMode);
              setSelectedId(null);
            }}
            className={`flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-md transition-colors ${isPreviewMode ? 'bg-[#6366f1] text-white' : 'text-[#a1a1aa] hover:text-white hover:bg-[#27272a]'}`}
          >
            {isPreviewMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />} 
            {isPreviewMode ? 'Exit Preview' : 'Preview'}
          </button>
          <button className="flex items-center gap-2 text-sm font-medium bg-[#6366f1] hover:bg-[#4f46e5] text-white px-4 py-1.5 rounded-md transition-colors shadow-sm shadow-indigo-500/20">
            <Save className="w-4 h-4" /> Publish
          </button>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Left Sidebar - Elements Panel */}
        {!isPreviewMode && (
        <div className="w-64 border-r border-[#27272a] bg-[#111113] flex flex-col shrink-0">
          <div className="p-4 border-b border-[#27272a]">
            <h3 className="text-sm font-semibold text-[#a1a1aa] uppercase tracking-wider flex items-center gap-2">
              <Plus className="w-4 h-4" /> Add Elements
            </h3>
          </div>
          <div className="p-4 overflow-y-auto flex-1 space-y-6">
            
            {/* Layout Elements */}
            <div>
              <h4 className="text-xs font-medium text-[#52525b] mb-3 uppercase tracking-wider">Layout</h4>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={() => addElement('navbar')} className="flex flex-col items-center justify-center gap-2 p-3 bg-[#09090b] border border-[#27272a] rounded-lg hover:border-[#6366f1] hover:bg-[rgba(99,102,241,0.05)] transition-all group">
                  <Navigation className="w-5 h-5 text-[#a1a1aa] group-hover:text-[#6366f1]" />
                  <span className="text-xs font-medium text-[#a1a1aa] group-hover:text-white">Navbar</span>
                </button>
                <button onClick={() => addElement('container')} className="flex flex-col items-center justify-center gap-2 p-3 bg-[#09090b] border border-[#27272a] rounded-lg hover:border-[#6366f1] hover:bg-[rgba(99,102,241,0.05)] transition-all group">
                  <Square className="w-5 h-5 text-[#a1a1aa] group-hover:text-[#6366f1]" />
                  <span className="text-xs font-medium text-[#a1a1aa] group-hover:text-white">Section</span>
                </button>
                <button onClick={() => addElement('divider')} className="flex flex-col items-center justify-center gap-2 p-3 bg-[#09090b] border border-[#27272a] rounded-lg hover:border-[#6366f1] hover:bg-[rgba(99,102,241,0.05)] transition-all group">
                  <Minus className="w-5 h-5 text-[#a1a1aa] group-hover:text-[#6366f1]" />
                  <span className="text-xs font-medium text-[#a1a1aa] group-hover:text-white">Divider</span>
                </button>
                <button onClick={() => addElement('footer')} className="flex flex-col items-center justify-center gap-2 p-3 bg-[#09090b] border border-[#27272a] rounded-lg hover:border-[#6366f1] hover:bg-[rgba(99,102,241,0.05)] transition-all group">
                  <PanelBottom className="w-5 h-5 text-[#a1a1aa] group-hover:text-[#6366f1]" />
                  <span className="text-xs font-medium text-[#a1a1aa] group-hover:text-white">Footer</span>
                </button>
              </div>
            </div>

            {/* Basic Elements */}
            <div>
              <h4 className="text-xs font-medium text-[#52525b] mb-3 uppercase tracking-wider">Basic</h4>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={() => addElement('heading')} className="flex flex-col items-center justify-center gap-2 p-3 bg-[#09090b] border border-[#27272a] rounded-lg hover:border-[#6366f1] hover:bg-[rgba(99,102,241,0.05)] transition-all group">
                  <Type className="w-5 h-5 text-[#a1a1aa] group-hover:text-[#6366f1]" />
                  <span className="text-xs font-medium text-[#a1a1aa] group-hover:text-white">Heading</span>
                </button>
                <button onClick={() => addElement('paragraph')} className="flex flex-col items-center justify-center gap-2 p-3 bg-[#09090b] border border-[#27272a] rounded-lg hover:border-[#6366f1] hover:bg-[rgba(99,102,241,0.05)] transition-all group">
                  <AlignLeft className="w-5 h-5 text-[#a1a1aa] group-hover:text-[#6366f1]" />
                  <span className="text-xs font-medium text-[#a1a1aa] group-hover:text-white">Text</span>
                </button>
                <button onClick={() => addElement('button')} className="flex flex-col items-center justify-center gap-2 p-3 bg-[#09090b] border border-[#27272a] rounded-lg hover:border-[#6366f1] hover:bg-[rgba(99,102,241,0.05)] transition-all group">
                  <MousePointer2 className="w-5 h-5 text-[#a1a1aa] group-hover:text-[#6366f1]" />
                  <span className="text-xs font-medium text-[#a1a1aa] group-hover:text-white">Button</span>
                </button>
                <button onClick={() => addElement('image')} className="flex flex-col items-center justify-center gap-2 p-3 bg-[#09090b] border border-[#27272a] rounded-lg hover:border-[#6366f1] hover:bg-[rgba(99,102,241,0.05)] transition-all group">
                  <ImageIcon className="w-5 h-5 text-[#a1a1aa] group-hover:text-[#6366f1]" />
                  <span className="text-xs font-medium text-[#a1a1aa] group-hover:text-white">Image</span>
                </button>
                <button onClick={() => addElement('video')} className="flex flex-col items-center justify-center gap-2 p-3 bg-[#09090b] border border-[#27272a] rounded-lg hover:border-[#6366f1] hover:bg-[rgba(99,102,241,0.05)] transition-all group">
                  <Video className="w-5 h-5 text-[#a1a1aa] group-hover:text-[#6366f1]" />
                  <span className="text-xs font-medium text-[#a1a1aa] group-hover:text-white">Video</span>
                </button>
                <button onClick={() => addElement('form')} className="flex flex-col items-center justify-center gap-2 p-3 bg-[#09090b] border border-[#27272a] rounded-lg hover:border-[#6366f1] hover:bg-[rgba(99,102,241,0.05)] transition-all group">
                  <FormInput className="w-5 h-5 text-[#a1a1aa] group-hover:text-[#6366f1]" />
                  <span className="text-xs font-medium text-[#a1a1aa] group-hover:text-white">Form</span>
                </button>
                <button onClick={() => addElement('icon')} className="flex flex-col items-center justify-center gap-2 p-3 bg-[#09090b] border border-[#27272a] rounded-lg hover:border-[#6366f1] hover:bg-[rgba(99,102,241,0.05)] transition-all group">
                  <Sparkles className="w-5 h-5 text-[#a1a1aa] group-hover:text-[#6366f1]" />
                  <span className="text-xs font-medium text-[#a1a1aa] group-hover:text-white">Icon</span>
                </button>
                <button onClick={() => addElement('card')} className="flex flex-col items-center justify-center gap-2 p-3 bg-[#09090b] border border-[#27272a] rounded-lg hover:border-[#6366f1] hover:bg-[rgba(99,102,241,0.05)] transition-all group">
                  <Square className="w-5 h-5 text-[#a1a1aa] group-hover:text-[#6366f1]" />
                  <span className="text-xs font-medium text-[#a1a1aa] group-hover:text-white">Card</span>
                </button>
                <button onClick={() => addElement('list')} className="flex flex-col items-center justify-center gap-2 p-3 bg-[#09090b] border border-[#27272a] rounded-lg hover:border-[#6366f1] hover:bg-[rgba(99,102,241,0.05)] transition-all group">
                  <AlignJustify className="w-5 h-5 text-[#a1a1aa] group-hover:text-[#6366f1]" />
                  <span className="text-xs font-medium text-[#a1a1aa] group-hover:text-white">List</span>
                </button>
                <button onClick={() => addElement('accordion')} className="flex flex-col items-center justify-center gap-2 p-3 bg-[#09090b] border border-[#27272a] rounded-lg hover:border-[#6366f1] hover:bg-[rgba(99,102,241,0.05)] transition-all group">
                  <AlignLeft className="w-5 h-5 text-[#a1a1aa] group-hover:text-[#6366f1]" />
                  <span className="text-xs font-medium text-[#a1a1aa] group-hover:text-white">Accordion</span>
                </button>
                <button onClick={() => addElement('tabs')} className="flex flex-col items-center justify-center gap-2 p-3 bg-[#09090b] border border-[#27272a] rounded-lg hover:border-[#6366f1] hover:bg-[rgba(99,102,241,0.05)] transition-all group">
                  <Layout className="w-5 h-5 text-[#a1a1aa] group-hover:text-[#6366f1]" />
                  <span className="text-xs font-medium text-[#a1a1aa] group-hover:text-white">Tabs</span>
                </button>
                <button onClick={() => addElement('gallery')} className="flex flex-col items-center justify-center gap-2 p-3 bg-[#09090b] border border-[#27272a] rounded-lg hover:border-[#6366f1] hover:bg-[rgba(99,102,241,0.05)] transition-all group">
                  <ImageIcon className="w-5 h-5 text-[#a1a1aa] group-hover:text-[#6366f1]" />
                  <span className="text-xs font-medium text-[#a1a1aa] group-hover:text-white">Gallery</span>
                </button>
              </div>
            </div>

          </div>
        </div>
        )}

        {/* Center Canvas Area */}
        <div className={`flex-1 bg-[#09090b] overflow-y-auto ${isPreviewMode ? 'p-0' : 'p-4 lg:p-8'} flex justify-center`} onClick={() => setSelectedId(null)}>
          <div 
            className={`bg-white min-h-full ${isPreviewMode ? '' : 'shadow-2xl'} transition-all duration-300 ease-in-out ${
              viewMode === 'desktop' ? 'w-full max-w-[1200px]' : 
              viewMode === 'tablet' ? 'w-[768px]' : 
              'w-[375px]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {elements.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-400">
                <Layout className="w-16 h-16 mb-4 opacity-20" />
                <p className="text-lg font-medium">Your canvas is empty</p>
                <p className="text-sm mt-2">Click elements in the sidebar to add them here.</p>
              </div>
            ) : (
              <div className="flex flex-col min-h-full">
                {elements.map(renderElement)}
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar - Properties Panel */}
        {!isPreviewMode && (
        <div className="w-72 border-l border-[#27272a] bg-[#111113] flex flex-col shrink-0">
          <div className="flex border-b border-[#27272a]">
            <button 
              onClick={() => setRightPanelTab('properties')}
              className={`flex-1 py-3 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 ${rightPanelTab === 'properties' ? 'text-white border-b-2 border-[#6366f1]' : 'text-[#a1a1aa] hover:text-white'}`}
            >
              <Settings className="w-4 h-4" /> Properties
            </button>
            <button 
              onClick={() => setRightPanelTab('layers')}
              className={`flex-1 py-3 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 ${rightPanelTab === 'layers' ? 'text-white border-b-2 border-[#6366f1]' : 'text-[#a1a1aa] hover:text-white'}`}
            >
              <Layers className="w-4 h-4" /> Layers
            </button>
            <button 
              onClick={() => setRightPanelTab('theme')}
              className={`flex-1 py-3 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 ${rightPanelTab === 'theme' ? 'text-white border-b-2 border-[#6366f1]' : 'text-[#a1a1aa] hover:text-white'}`}
            >
              <Layout className="w-4 h-4" /> Theme
            </button>
          </div>
          
          <div className="p-4 overflow-y-auto flex-1">
            {rightPanelTab === 'theme' ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#a1a1aa] mb-2 uppercase tracking-wider">Primary Color</label>
                  <input type="color" value={theme.primaryColor} onChange={(e) => setTheme({...theme, primaryColor: e.target.value})} className="w-full h-10 rounded cursor-pointer bg-transparent" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#a1a1aa] mb-2 uppercase tracking-wider">Border Radius</label>
                  <input type="text" value={theme.borderRadius} onChange={(e) => setTheme({...theme, borderRadius: e.target.value})} className="w-full bg-[#09090b] border border-[#27272a] rounded-md p-2 text-sm text-white" />
                </div>
              </div>
            ) : rightPanelTab === 'layers' ? (
              <div className="space-y-2">
                {elements.map((el, idx) => (
                  <div key={el.id} className={`flex items-center gap-2 p-2 rounded border ${selectedId === el.id ? 'bg-[#27272a] border-[#6366f1]' : 'bg-[#09090b] border-[#27272a]'}`} onClick={() => setSelectedId(el.id)}>
                    <span className="text-xs text-[#a1a1aa] capitalize flex-1 truncate">{el.type}</span>
                    <button onClick={(e) => { e.stopPropagation(); moveElement(el.id, 'up'); }} className="text-[#a1a1aa] hover:text-white"><MoveUp className="w-3 h-3" /></button>
                    <button onClick={(e) => { e.stopPropagation(); moveElement(el.id, 'down'); }} className="text-[#a1a1aa] hover:text-white"><MoveDown className="w-3 h-3" /></button>
                    <button onClick={(e) => { e.stopPropagation(); removeElement(el.id); }} className="text-red-400 hover:text-red-300"><Trash2 className="w-3 h-3" /></button>
                  </div>
                ))}
              </div>
            ) : !selectedElement ? (
              <div className="h-full flex flex-col items-center justify-center text-[#a1a1aa] text-center px-4">
                <MousePointer2 className="w-8 h-8 mb-3 opacity-20" />
                <p className="text-sm">Select an element on the canvas to edit its properties.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Content Settings */}
                {(selectedElement.type === 'heading' || selectedElement.type === 'paragraph' || selectedElement.type === 'button') && (
                  <div>
                    <label className="block text-xs font-medium text-[#a1a1aa] mb-2 uppercase tracking-wider">Content</label>
                    {selectedElement.type === 'paragraph' ? (
                      <textarea 
                        value={selectedElement.content || ''} 
                        onChange={(e) => updateSelectedElement({ content: e.target.value })}
                        className="w-full bg-[#09090b] border border-[#27272a] rounded-md p-2 text-sm text-white focus:border-[#6366f1] focus:outline-none min-h-[100px] resize-y"
                      />
                    ) : (
                      <input 
                        type="text" 
                        value={selectedElement.content || ''} 
                        onChange={(e) => updateSelectedElement({ content: e.target.value })}
                        className="w-full bg-[#09090b] border border-[#27272a] rounded-md p-2 text-sm text-white focus:border-[#6366f1] focus:outline-none"
                      />
                    )}
                  </div>
                )}

                {/* Advanced Styling */}
                <div className="space-y-4">
                  <label className="block text-xs font-medium text-[#a1a1aa] uppercase tracking-wider">Advanced Styling</label>
                  
                  {/* Flexbox */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#a1a1aa]">Flexbox</span>
                    <button onClick={() => updateSelectedStyles({ display: selectedElement.styles.display === 'flex' ? 'block' : 'flex' })} className={`p-1.5 rounded ${selectedElement.styles.display === 'flex' ? 'bg-[#6366f1] text-white' : 'bg-[#27272a] text-[#a1a1aa]'}`}><AlignJustify className="w-4 h-4" /></button>
                  </div>

                  {/* Border */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#a1a1aa]">Border</span>
                    <input 
                      type="text" 
                      value={selectedElement.styles.border || ''} 
                      onChange={(e) => updateSelectedStyles({ border: e.target.value })}
                      className="w-24 bg-[#09090b] border border-[#27272a] rounded-md p-1.5 text-sm text-white focus:border-[#6366f1] focus:outline-none text-right"
                      placeholder="e.g. 1px solid #ccc"
                    />
                  </div>

                  {/* Shadow */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#a1a1aa]">Shadow</span>
                    <input 
                      type="text" 
                      value={selectedElement.styles.boxShadow || ''} 
                      onChange={(e) => updateSelectedStyles({ boxShadow: e.target.value })}
                      className="w-24 bg-[#09090b] border border-[#27272a] rounded-md p-1.5 text-sm text-white focus:border-[#6366f1] focus:outline-none text-right"
                      placeholder="e.g. 0 4px 6px rgba(0,0,0,0.1)"
                    />
                  </div>
                </div>

                {/* Typography Settings */}
                {(selectedElement.type === 'heading' || selectedElement.type === 'paragraph' || selectedElement.type === 'button') && (
                  <div>
                    <label className="block text-xs font-medium text-[#a1a1aa] mb-2 uppercase tracking-wider">Typography</label>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-[#a1a1aa]">Font Size</span>
                        <input 
                          type="text" 
                          value={selectedElement.styles.fontSize || ''} 
                          onChange={(e) => updateSelectedStyles({ fontSize: e.target.value })}
                          className="w-20 bg-[#09090b] border border-[#27272a] rounded-md p-1.5 text-sm text-white focus:border-[#6366f1] focus:outline-none text-right"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-[#a1a1aa]">Color</span>
                        <div className="flex items-center gap-2">
                          <input 
                            type="color" 
                            value={selectedElement.styles.color as string || '#000000'} 
                            onChange={(e) => updateSelectedStyles({ color: e.target.value })}
                            className="w-6 h-6 rounded cursor-pointer bg-transparent border-0 p-0"
                          />
                          <input 
                            type="text" 
                            value={selectedElement.styles.color as string || ''} 
                            onChange={(e) => updateSelectedStyles({ color: e.target.value })}
                            className="w-20 bg-[#09090b] border border-[#27272a] rounded-md p-1.5 text-sm text-white focus:border-[#6366f1] focus:outline-none font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
        )}

      </div>

      {/* Modals */}
      {showAIModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-[#111113] border border-[#27272a] rounded-xl w-full max-w-md p-6 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#6366f1]" /> AI Section Builder
            </h3>
            <p className="text-[#a1a1aa] text-sm mb-4">Describe the section you want to build, and AI will generate the layout and copy.</p>
            <textarea 
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="e.g. A pricing section with 3 tiers, highlighting the middle 'Pro' tier..."
              className="w-full bg-[#09090b] border border-[#27272a] rounded-lg p-3 text-white placeholder:text-[#52525b] focus:border-[#6366f1] focus:outline-none min-h-[100px] mb-4"
            />
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-medium text-[#a1a1aa] mb-1">Tone</label>
                <select 
                  value={aiTone}
                  onChange={(e) => setAiTone(e.target.value)}
                  className="w-full bg-[#09090b] border border-[#27272a] rounded-lg p-2 text-white focus:border-[#6366f1] focus:outline-none"
                >
                  <option value="professional">Professional</option>
                  <option value="casual">Casual</option>
                  <option value="enthusiastic">Enthusiastic</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#a1a1aa] mb-1">Target Audience</label>
                <input 
                  type="text"
                  value={aiAudience}
                  onChange={(e) => setAiAudience(e.target.value)}
                  placeholder="e.g. Tech enthusiasts"
                  className="w-full bg-[#09090b] border border-[#27272a] rounded-lg p-2 text-white focus:border-[#6366f1] focus:outline-none"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <button onClick={() => setShowAIModal(false)} className="px-4 py-2 text-sm font-medium text-[#a1a1aa] hover:text-white transition-colors">Cancel</button>
              <button onClick={() => {
                // Mock AI generation
                addElement('container');
                setShowAIModal(false);
                setAiPrompt('');
                setAiAudience('');
              }} className="px-4 py-2 text-sm font-medium text-[#a1a1aa] hover:text-white transition-colors">Regenerate</button>
              <button onClick={() => {
                // Mock AI generation
                addElement('container');
                setShowAIModal(false);
                setAiPrompt('');
                setAiAudience('');
              }} className="px-4 py-2 text-sm font-medium bg-[#6366f1] hover:bg-[#4f46e5] text-white rounded-lg transition-colors flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> Generate
              </button>
            </div>
          </div>
        </div>
      )}

      {showGithubModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-[#111113] border border-[#27272a] rounded-xl w-full max-w-md p-6 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
              <Github className="w-5 h-5" /> Export to GitHub
            </h3>
            <p className="text-[#a1a1aa] text-sm mb-4">Export your visual design as clean React and Tailwind CSS code directly to your repository.</p>
            <div className="space-y-3 mb-6">
              <div>
                <label className="block text-xs font-medium text-[#a1a1aa] mb-1">Repository Name</label>
                <input type="text" defaultValue="my-nexus-website" className="w-full bg-[#09090b] border border-[#27272a] rounded-lg p-2 text-white focus:border-[#6366f1] focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#a1a1aa] mb-1">Framework</label>
                <select className="w-full bg-[#09090b] border border-[#27272a] rounded-lg p-2 text-white focus:border-[#6366f1] focus:outline-none">
                  <option>Next.js (App Router)</option>
                  <option>React (Vite)</option>
                  <option>HTML/CSS (Static)</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <button onClick={() => setShowGithubModal(false)} className="px-4 py-2 text-sm font-medium text-[#a1a1aa] hover:text-white transition-colors">Cancel</button>
              <button onClick={() => setShowGithubModal(false)} className="px-4 py-2 text-sm font-medium bg-white text-black hover:bg-gray-200 rounded-lg transition-colors flex items-center gap-2">
                <Github className="w-4 h-4" /> Push to GitHub
              </button>
            </div>
          </div>
        </div>
      )}

      {showFirebaseModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-[#111113] border border-[#27272a] rounded-xl w-full max-w-md p-6 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
              <Database className="w-5 h-5 text-yellow-500" /> Connect Firebase
            </h3>
            <p className="text-[#a1a1aa] text-sm mb-4">Connect your own Firebase project to enable dynamic CMS collections, user authentication, and forms.</p>
            <div className="space-y-3 mb-6">
              <div>
                <label className="block text-xs font-medium text-[#a1a1aa] mb-1">Firebase Config JSON</label>
                <textarea 
                  placeholder='{\n  "apiKey": "...",\n  "authDomain": "..."\n}'
                  className="w-full bg-[#09090b] border border-[#27272a] rounded-lg p-3 text-white placeholder:text-[#52525b] focus:border-[#6366f1] focus:outline-none min-h-[120px] font-mono text-xs"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <button onClick={() => setShowFirebaseModal(false)} className="px-4 py-2 text-sm font-medium text-[#a1a1aa] hover:text-white transition-colors">Cancel</button>
              <button onClick={() => setShowFirebaseModal(false)} className="px-4 py-2 text-sm font-medium bg-yellow-500 hover:bg-yellow-600 text-black rounded-lg transition-colors flex items-center gap-2">
                Connect Project
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
