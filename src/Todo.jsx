import React, { useState, useEffect } from "react";
import Todocard from "./Todocard";
import Todoform from "./Todoform";

export default function Todo() {
  // State for the list of todos. Initialized as an empty array.
  const [todos, setTodos] = useState(() => {
    try {
      const savedTodos = JSON.parse(localStorage.getItem("todos"));
      if (savedTodos && Array.isArray(savedTodos)) {
        console.log(
          "Todos successfully loaded from local storage:",
          savedTodos
        );
        return savedTodos;
      }
    } catch (error) {
      console.error("Error loading todos from local storage:", error);
      return []; // Fallback to empty array on error
    }
  });
  // const [todos, setTodos] = useState([]);
  // State to control the visibility of the add/edit todo form pop-up.
  const [isFormVisible, setIsFormVisible] = useState(false);
  // State for the search input field.
  const [searchTerm, setSearchTerm] = useState("");
  // State to hold the todo item currently being edited. Null if not editing.
  const [editingTodo, setEditingTodo] = useState(null);


  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Function to handle adding a new todo or updating an existing one.
  // It receives the todo data (now `formData`) from the TodoForm component.
  const handleAddOrUpdateTodo = (todoData) => {
    // todoData now directly corresponds to formData
    if (editingTodo) {
      // If `editingTodo` is not null, it means we are in edit mode.
      setTodos((prevTodos) =>
        prevTodos.map((todo) =>
          // Find the todo by its ID and replace it with the updated data.
          // We preserve the original ID for the updated todo.
          todo.id === editingTodo.id
            ? { ...todoData, id: editingTodo.id }
            : todo
        )
      );
      setEditingTodo(null); // Clear the editing state after the update.
    } else {
      setTodos((prevTodos) => [
        ...prevTodos,
        { ...todoData, id: todos.length + 1 },
      ]);
    }
    setIsFormVisible(false); // Hide the form after adding or updating.
  };

  // Function to handle deleting a todo.
  // It receives the ID of the todo to be deleted.
  const handleDeleteTodo = (id) => {
    // Show a confirmation dialog before deleting.
    if (window.confirm("Are you sure you want to delete this todo?")) {
      // Filter out the todo with the matching ID to create a new array without it.
      setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
      // The `useEffect` hook above will automatically save this updated array to local storage.
    }
  };

  // Function to initiate the edit process for a todo.
  // It receives the ID of the todo to be edited.
  const handleEditTodo = (id) => {
    // Find the todo object from the current todos list.
    const todoToEdit = todos.find((todo) => todo.id === id);
    if (todoToEdit) {
      setEditingTodo(todoToEdit); // Set the found todo object to `editingTodo` state.
      setIsFormVisible(true); // Make the form visible.
    }
  };

  // Filter todos based on the search term.
  // This array is used for rendering, so the search is dynamic.
  const filteredTodos = todos.filter(
    (todo) =>
      todo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      todo.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full h-screen bg-gray-900 text-white px-4 font-serif">
      {/* Conditional rendering for the pop-up form. */}
      {isFormVisible && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
          <Todoform
            onAddOrUpdate={handleAddOrUpdateTodo}
            onCancel={() => {
              setIsFormVisible(false);
              setEditingTodo(null);
            }}
            initialData={editingTodo}
          />
        </div>
      )}

      {/* Redesigned header section */}
      <div className="flex flex-col items-center justify-center mt-8 mb-12">
        <h1 className="text-4xl sm:text-6xl font-extrabold text-pink-400 drop-shadow-lg mb-6 text-center tracking-tight">
          Todo List
        </h1>
        <input
          type="text"
          placeholder="Search your todos..."
          className="w-full max-w-md p-4 rounded-2xl bg-gray-800 border-2 border-pink-400 text-white placeholder-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-colors mb-4 shadow-md text-lg"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button
          onClick={() => {
            setEditingTodo(null);
            setIsFormVisible(true);
          }}
          className="mt-2 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold py-3 px-10 rounded-full shadow-xl transition transform hover:scale-105 text-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2"
        >
          + Add Todo
        </button>
      </div>

      {/* Grid container for displaying Todo Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTodos.length > 0 ? (
          filteredTodos.map((todo) => (
            <Todocard
              key={todo.id}
              todo={todo}
              onEdit={handleEditTodo}
              onDelete={handleDeleteTodo}
            />
          ))
        ) : (
          <p className="col-span-full text-center text-gray-400 text-lg py-10">
            No todos found. Click "Add" to create one!
          </p>
        )}
      </div>
    </div>
  );
}
