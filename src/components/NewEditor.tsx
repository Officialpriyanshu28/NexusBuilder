"use client";
import { useState } from "react";
import { Trash2 } from "lucide-react";

export default function NewEditor() {
  const [elements, setElements] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  const addElement = (type) => {
    let defaultContent = "";
    if (type === "text") defaultContent = "Edit text...";
    if (type === "heading") defaultContent = "New Heading";
    if (type === "button") defaultContent = "Click Me";
    if (type === "image") defaultContent = "https://picsum.photos/seed/picsum/600/300";
    
    const newElement = {
      id: Date.now(),
      type,
      content: defaultContent,
    };
    setElements([...elements, newElement]);
    setSelectedId(newElement.id);
  };

  const updateElementContent = (id, newContent) => {
    setElements(elements.map(el => el.id === id ? { ...el, content: newContent } : el));
  };

  const deleteElement = (e, id) => {
    e.stopPropagation();
    setElements(elements.filter(el => el.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* LEFT PANEL */}
      <div className="w-1/5 bg-white border-r p-4 overflow-y-auto">
        <h2 className="font-bold mb-4 text-lg">Elements</h2>
        <div className="space-y-2">
          <button onClick={() => addElement("heading")} className="block w-full p-2 bg-indigo-100 text-indigo-700 rounded hover:bg-indigo-200 font-medium text-left px-4">Heading</button>
          <button onClick={() => addElement("text")} className="block w-full p-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 font-medium text-left px-4">Text Paragraph</button>
          <button onClick={() => addElement("button")} className="block w-full p-2 bg-green-100 text-green-700 rounded hover:bg-green-200 font-medium text-left px-4">Button</button>
          <button onClick={() => addElement("image")} className="block w-full p-2 bg-purple-100 text-purple-700 rounded hover:bg-purple-200 font-medium text-left px-4">Image</button>
          <button onClick={() => addElement("card")} className="block w-full p-2 bg-orange-100 text-orange-700 rounded hover:bg-orange-200 font-medium text-left px-4">Card</button>
          <button onClick={() => addElement("divider")} className="block w-full p-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 font-medium text-left px-4">Divider</button>
        </div>
      </div>

      {/* CANVAS */}
      <div className="w-3/5 p-8 overflow-auto">
        <h2 className="mb-4 font-bold text-xl">Canvas</h2>
        <div className="bg-white min-h-[500px] border-2 border-dashed border-gray-200 p-4 rounded-lg">
          {elements.map((el) => (
            <div
              key={el.id}
              onClick={() => setSelectedId(el.id)}
              className={`relative p-3 mb-2 border-2 cursor-pointer group ${selectedId === el.id ? 'border-blue-500 bg-blue-50' : 'border-transparent hover:border-gray-200'}`}
            >
              {el.type === "heading" && (
                <h2
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => updateElementContent(el.id, e.target.innerText)}
                  className="outline-none text-3xl font-bold text-gray-900"
                >
                  {el.content}
                </h2>
              )}
              {el.type === "text" && (
                <div
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => updateElementContent(el.id, e.target.innerText)}
                  className="outline-none text-gray-600 leading-relaxed"
                >
                  {el.content}
                </div>
              )}
              {el.type === "button" && (
                <button className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium pointer-events-none">
                  {el.content || "Button"}
                </button>
              )}
              {el.type === "image" && (
                <img src={el.content} alt="Builder Element" className="w-full h-auto rounded-lg object-cover" referrerPolicy="no-referrer" />
              )}
              {el.type === "card" && (
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                  <h3 className="text-xl font-bold mb-2">Card Title</h3>
                  <p className="text-gray-600">This is a card component. You can add more text here.</p>
                </div>
              )}
              {el.type === "divider" && (
                <hr className="my-4 border-t-2 border-gray-200" />
              )}
              
              <button 
                onClick={(e) => deleteElement(e, el.id)}
                className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="w-1/5 bg-white border-l p-4">
        <h2 className="font-bold mb-4 text-lg">Settings</h2>
        {selectedId ? (
          <p className="text-sm text-gray-600">Editing element: {selectedId}</p>
        ) : (
          <p className="text-sm text-gray-500">Select an element to edit</p>
        )}
      </div>
    </div>
  );
}
