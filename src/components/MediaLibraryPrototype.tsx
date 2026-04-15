import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Loader2, Image as ImageIcon, Sparkles, Download, Plus } from 'lucide-react';

export default function MediaLibraryPrototype() {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setError('');
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: {
          parts: [
            {
              text: prompt,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: aspectRatio as any,
            imageSize: "1K"
          }
        }
      });
      
      let newImage = '';
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          const base64EncodeString = part.inlineData.data;
          newImage = `data:image/png;base64,${base64EncodeString}`;
          break;
        }
      }
      
      if (newImage) {
        setGeneratedImages(prev => [newImage, ...prev]);
      } else {
        setError('No image was generated. Please try a different prompt.');
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to generate image.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-[#111113] lg:rounded-[16px] lg:border lg:border-[#27272a] p-6 lg:p-8 relative flex flex-col min-h-[600px]">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#27272a]">
        <div>
          <h1 className="text-3xl font-bold text-[#fafafa] flex items-center gap-3">
            <ImageIcon className="w-8 h-8 text-[#6366f1]" />
            Media Library & AI Studio
          </h1>
          <p className="text-[#a1a1aa] mt-2">Generate custom assets for your website using AI.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Panel: Generator Controls */}
        <div className="col-span-1 space-y-6">
          <div className="bg-[#09090b] border border-[#27272a] rounded-[12px] p-5">
            <h3 className="text-[#fafafa] font-semibold mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#6366f1]" />
              AI Image Generator
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-[#a1a1aa] mb-2">Image Prompt</label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g. A modern minimalist living room with natural light, highly detailed, 4k..."
                  className="w-full bg-[#111113] border border-[#27272a] rounded-[8px] p-3 text-[#fafafa] placeholder:text-[#52525b] focus:outline-none focus:border-[#6366f1] transition-colors resize-none h-28"
                />
              </div>

              <div>
                <label className="block text-sm text-[#a1a1aa] mb-2">Aspect Ratio</label>
                <div className="grid grid-cols-3 gap-2">
                  {['1:1', '16:9', '9:16'].map((ratio) => (
                    <button
                      key={ratio}
                      onClick={() => setAspectRatio(ratio)}
                      className={`py-2 text-sm rounded-[6px] border transition-colors ${
                        aspectRatio === ratio
                          ? 'bg-[rgba(99,102,241,0.1)] border-[#6366f1] text-[#6366f1]'
                          : 'bg-[#111113] border-[#27272a] text-[#a1a1aa] hover:border-[#52525b]'
                      }`}
                    >
                      {ratio}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
                className="w-full bg-[#6366f1] hover:bg-[#4f46e5] disabled:bg-[#27272a] disabled:text-[#a1a1aa] text-white font-medium py-3 rounded-[8px] transition-colors flex items-center justify-center gap-2"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate Image
                  </>
                )}
              </button>

              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-[8px] text-red-400 text-sm">
                  {error}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Panel: Gallery */}
        <div className="col-span-1 lg:col-span-2">
          <h3 className="text-[#fafafa] font-semibold mb-4">Generated Assets</h3>
          
          {generatedImages.length === 0 ? (
            <div className="bg-[#09090b] border border-[#27272a] border-dashed rounded-[12px] h-64 flex flex-col items-center justify-center text-[#a1a1aa]">
              <ImageIcon className="w-12 h-12 mb-3 opacity-20" />
              <p>No images generated yet.</p>
              <p className="text-sm mt-1">Use the panel on the left to create some!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {generatedImages.map((img, idx) => (
                <div key={idx} className="group relative aspect-square bg-[#09090b] border border-[#27272a] rounded-[12px] overflow-hidden">
                  <img src={img} alt="Generated asset" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <button className="p-2 bg-[#6366f1] text-white rounded-full hover:bg-[#4f46e5] transition-colors" title="Add to Canvas">
                      <Plus className="w-5 h-5" />
                    </button>
                    <a href={img} download={`generated-asset-${idx}.png`} className="p-2 bg-[#27272a] text-white rounded-full hover:bg-[#3f3f46] transition-colors" title="Download">
                      <Download className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
