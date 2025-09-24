import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  loading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, loading }) => {
  const [query, setQuery] = useState('');


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuery = e.target.value;
    setQuery(newQuery);
    
    // Only trigger search after user stops typing for 500ms
    const delayedSearch = setTimeout(() => {
      onSearch(newQuery);
    }, 500);

    // Clear previous timeout
    return () => clearTimeout(delayedSearch);
  };
  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className="relative">
        <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 ${loading ? 'animate-pulse' : ''}`} />
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          placeholder="Search for recipes..."
          className="w-full sm:w-80 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all duration-200 bg-white/90 backdrop-blur-sm"
          disabled={loading}
        />
      </div>
    </form>
  );
};

export default SearchBar;