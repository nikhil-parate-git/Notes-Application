import React, { useState, useEffect } from "react";
import "./index.css";

const App = () => {
  const [allvalues, setvalues] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return {
      title: "",
      details: "",
      task: savedTasks ? JSON.parse(savedTasks) : [],
    };
  });

  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      setvalues((prev) => ({ ...prev, task: JSON.parse(savedTasks) }));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(allvalues.task));
  }, [allvalues.task]);

  const submithandler = (e) => {
    e.preventDefault();
    const newnote = {
      id: Date.now(),
      title: allvalues.title,
      details: allvalues.details,
    };
    const newtask = [...allvalues.task, newnote];
    setvalues({ title: "", details: "", task: newtask });
  };

  const deletenote = (index) => {
    const mytask = [...allvalues.task];
    mytask.splice(index, 1);
    setvalues((prev) => ({ ...prev, task: mytask }));
  };

  return (
    <div
      className="min-h-screen flex flex-col lg:flex-row p-10 gap-12 text-gray-900"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?auto=format&fit=crop&w=1950&q=80')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <form
        onSubmit={submithandler}
        className="bg-white bg-opacity-90 backdrop-blur-md rounded-2xl shadow-xl p-8 flex flex-col gap-6 w-full max-w-md hover:shadow-2xl transition duration-300"
      >
        <h1 className="text-4xl font-bold text-gradient bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 to-orange-500 mb-4">
          Add Notes
        </h1>
        <input
          className="border border-gray-300 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-lg shadow-inner"
          type="text"
          value={allvalues.title}
          onChange={(e) => setvalues({ ...allvalues, title: e.target.value })}
          placeholder="Enter Notes Heading"
          required
        />
        <textarea
          className="border border-gray-300 rounded-xl px-5 py-3 h-40 resize-none focus:outline-none focus:ring-2 focus:ring-yellow-400 text-lg shadow-inner"
          typeof="text"
          value={allvalues.details}
          onChange={(e) => setvalues({ ...allvalues, details: e.target.value })}
          placeholder="Enter your task here!!!!"
          required
        ></textarea>
        <button
          type="submit"
          className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-orange-500 hover:to-yellow-400 transition transform active:scale-95 rounded-xl py-3 text-white font-bold shadow-lg"
        >
          Add Notes
        </button>
      </form>

      <div className="bg-white bg-opacity-90 backdrop-blur-md rounded-2xl shadow-xl p-8 w-full max-w-5xl max-h-[75vh] overflow-y-auto hover:shadow-2xl transition duration-300">
        <h1 className="text-4xl font-bold text-gradient bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 to-orange-500 mb-6">
          Your Notes
        </h1>

        {allvalues.task.length === 0 ? (
          <p className="text-gray-700 italic font-bold text-lg">
            No notes yet. Add some above!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allvalues.task.map((e, idx) => (
              <div
                key={e.id}
                className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-2xl p-6 shadow-lg flex flex-col justify-between min-h-[180px] hover:scale-105 transition transform duration-300
                min-w-[200px] max-w-sm "
                style={{
                  padding: 20 + e.details.length / 25, 
                  width: "auto",
                  maxWidth: "300px",
                  minHeight: "150px",
                  maxHeight: "fit-content", 
                }}
              >
                <h2 className="text-2xl font-bold text-yellow-800 truncate">
                  {e.title}
                </h2>
                <p className="mt-3 text-gray-700 whitespace-pre-wrap">
                  {e.details}
                </p>
                <button
                  onClick={() => deletenote(idx)}
                  className="mt-4 bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl font-semibold transition transform active:scale-95 shadow"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
