import React, { useState } from "react";
import { Search, MapPin } from "lucide-react";

const Header = ({ onExploreSearch }) => {
  const [input, setInput] = useState("");

  const handleExplore = () => {
    if (onExploreSearch) {
      onExploreSearch(input);
    }
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/90 shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 md:px-10 py-4 gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-600 p-3 rounded-2xl shadow-lg">
            <MapPin className="text-white" size={28} />
          </div>

          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Voyexa</h1>
            <p className="text-sm text-slate-500">Explore amazing places</p>
          </div>
        </div>

        <div className="w-full md:w-[420px] relative">
          <input
            type="text"
            value={input}
            placeholder="Search restaurant, hotel, place..."
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleExplore();
            }}
            className="w-full bg-white border border-gray-200 rounded-2xl py-3 pl-12 pr-4 shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-700"
          />

          <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
        </div>

        <button
          onClick={handleExplore}
          className="bg-emerald-600 hover:bg-emerald-700 transition text-white px-8 py-3 rounded-2xl shadow-lg font-semibold"
        >
          Explore
        </button>
      </div>
    </header>
  );
};

export default Header;