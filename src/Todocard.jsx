import React from "react";
import { PencilSquareIcon, TrashIcon } from '@heroicons/react/24/solid';

export default function Todocard({ todo, onEdit, onDelete, animationClass = '' }) {
  const cardClasses = `
    relative p-6 rounded-xl shadow-xl bg-white/80 dark:bg-white/10 backdrop-blur-md border border-gray-300 dark:border-gray-700 transition-all duration-300 ease-in-out
    hover:scale-105 hover:shadow-2xl ${animationClass}
  `;
  return (
    <div className={cardClasses}>
      <h3 className="text-2xl font-bold mb-2 text-gray-800 dark:text-pink-200">{todo.title}</h3>
      <p className="text-gray-700 dark:text-gray-300 text-sm mb-4 line-clamp-3">
        {todo.description || "No description provided."}
      </p>
      {todo.isImportant ? (
        <span className="absolute top-3 right-3 bg-pink-600/90 text-white text-xs font-bold px-3 py-1 rounded-full shadow animate-pulse">
          IMPORTANT
        </span>
      ) : (
        <span className="absolute top-3 right-3 bg-green-600/90 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
          Normal
        </span>
      )}
      <div className="flex justify-between mt-4 space-x-3">
        <button
          onClick={() => onEdit(todo.id)}
          className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md text-sm font-semibold transition hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-800"
          aria-label="Edit todo"
        >
          <PencilSquareIcon className="w-5 h-5" />
          Edit
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-md text-sm font-semibold transition hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-800"
          aria-label="Delete todo"
        >
          <TrashIcon className="w-5 h-5" />
          Delete
        </button>
      </div>
    </div>
  );
}
