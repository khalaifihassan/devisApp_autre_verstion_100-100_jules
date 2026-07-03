import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Trash2 } from 'lucide-react';

interface SortableItemProps {
  id: string;
  children: React.ReactNode;
  onRemove: () => void;
}

const SortableItem: React.FC<SortableItemProps> = ({ id, children, onRemove }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white p-4 rounded-lg border border-gray-200 mb-4 shadow-sm group"
    >
      <div className="flex gap-4">
        <div
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 flex items-center"
        >
          <GripVertical size={20} />
        </div>

        <div className="flex-1">
          {children}
        </div>

        <button
          onClick={onRemove}
          className="text-gray-300 hover:text-red-500 transition-colors self-start pt-2"
          aria-label="Supprimer"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default SortableItem;
