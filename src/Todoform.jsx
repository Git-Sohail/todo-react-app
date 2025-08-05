import React, { useState, useEffect } from "react";

function Todoform({ onAddOrUpdate, onCancel, initialData, loading }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    isImportant: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title,
        description: initialData.description,
        isImportant: initialData.isImportant,
      });
    } else {
      setFormData({
        title: '',
        description: '',
        isImportant: false,
      });
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      alert('Title cannot be empty!');
      return;
    }
    onAddOrUpdate(formData);
  };

  return (
    <div className="fixed inset-0 w-full h-full flex items-center justify-center bg-gray-950 bg-opacity-95 z-50">
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="bg-gray-900 border-2 border-pink-500 rounded-xl p-8 w-full max-w-lg shadow-2xl animate-fade-in-up mx-4">
          <button
            onClick={onCancel}
            className="absolute top-4 right-4 text-gray-400 hover:text-white text-3xl font-bold transition-transform hover:scale-110 focus:outline-none"
            aria-label="Close modal"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-7 h-7">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            {initialData ? 'Edit Todo' : 'Add Todo'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-gray-300 text-sm font-semibold mb-1">
                Title
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full p-3 rounded-md bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
                placeholder="Enter todo title"
                required
                aria-label="Todo title"
              />
            </div>
            <div>
              <label htmlFor="description" className="block text-gray-300 text-sm font-semibold mb-1">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full p-3 rounded-md bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 h-24 resize-y"
                placeholder="Enter todo description (optional)"
                aria-label="Todo description"
              ></textarea>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="isImportant"
                name="isImportant"
                checked={formData.isImportant}
                onChange={handleChange}
                className="form-checkbox h-5 w-5 text-pink-600 rounded focus:ring-pink-500 border-gray-700 bg-gray-800"
                aria-label="Mark as important"
              />
              <label htmlFor="isImportant" className="text-gray-300 select-none">
                Important
              </label>
            </div>
            <button
              type="submit"
              className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 rounded-md shadow-lg transition transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 focus:ring-offset-gray-900 flex items-center justify-center"
              aria-label={initialData ? 'Update todo' : 'Submit todo'}
              disabled={loading}
            >
              {loading ? (
                <svg className="animate-spin h-5 w-5 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
                </svg>
              ) : null}
              {initialData ? 'Update Todo' : 'Submit'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Todoform;
