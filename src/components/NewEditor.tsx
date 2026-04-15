"use client";
import { useState } from "react";
import { Trash2, GripVertical } from "lucide-react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

// Sortable Item Component
function SortableElement({ id, el, selectedId, setSelectedId, updateElementContent, deleteElement }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={() => setSelectedId(el.id)}
      className={`relative p-3 mb-2 border-2 group bg-white ${selectedId === el.id ? 'border-blue-500 bg-blue-50' : 'border-transparent hover:border-gray-200'}`}
    >
      {/* Drag Handle */}
      <div 
        {...attributes} 
        {...listeners}
        className="absolute -left-3 top-1/2 -translate-y-1/2 p-1 cursor-grab opacity-0 group-hover:opacity-100 text-gray-400 hover:text-gray-600"
      >
        <GripVertical size={16} />
      </div>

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
        <img src={el.content} alt="Builder Element" className="w-full h-auto rounded-lg object-cover pointer-events-none" referrerPolicy="no-referrer" />
      )}
      {el.type === "card" && (
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm pointer-events-none">
          <h3 className="text-xl font-bold mb-2">Card Title</h3>
          <p className="text-gray-600">This is a card component. You can add more text here.</p>
        </div>
      )}
      {el.type === "divider" && (
        <hr className="my-4 border-t-2 border-gray-200 pointer-events-none" />
      )}
      
      <button 
        onClick={(e) => deleteElement(e, el.id)}
        className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}

export default function NewEditor() {
  const [elements, setElements] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const addElement = (type) => {
    let defaultContent = "";
    if (type === "text") defaultContent = "Edit text...";
    if (type === "heading") defaultContent = "New Heading";
    if (type === "button") defaultContent = "Click Me";
    if (type === "image") defaultContent = "https://picsum.photos/seed/picsum/600/300";
    
    const newElement = {
      id: Date.now().toString(),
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

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setElements((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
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
          <DndContext 
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext 
              items={elements.map(e => e.id)}
              strategy={verticalListSortingStrategy}
            >
              {elements.map((el) => (
                <SortableElement 
                  key={el.id} 
                  id={el.id} 
                  el={el} 
                  selectedId={selectedId} 
                  setSelectedId={setSelectedId} 
                  updateElementContent={updateElementContent} 
                  deleteElement={deleteElement} 
                />
              ))}
            </SortableContext>
          </DndContext>
          {elements.length === 0 && (
            <div className="h-full flex items-center justify-center text-gray-400 mt-10">
              Click elements from the left to start building
            </div>
          )}
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="w-1/5 bg-white border-l p-4">
        <h2 className="font-bold mb-4 text-lg">Settings</h2>
        {selectedId ? (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">Editing element: <span className="font-mono text-xs bg-gray-100 p-1 rounded">{selectedId}</span></p>
            <div className="p-4 bg-gray-50 rounded border border-gray-100">
              <p className="text-xs text-gray-500 text-center">Style settings coming soon...</p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-gray-500">Select an element to edit</p>
        )}
      </div>
    </div>
  );
}
