/**
 * SearchFilter Component
 * Provides search and sorting functionality for video grid
 * Features: real-time search, sort options, responsive design
 */

'use client';

import React from 'react';
import { Search, X } from 'lucide-react';

interface SearchFilterProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  sortBy: 'newest' | 'oldest' | 'title';
  onSortChange: (sort: 'newest' | 'oldest' | 'title') => void;
  resultCount?: number;
  isLoading?: boolean;
}

export const SearchFilter: React.FC<SearchFilterProps> = ({
  searchTerm,
  onSearchChange,
  sortBy,
  onSortChange,
  resultCount,
  isLoading = false,
}) => {
  const handleClear = () => {
    onSearchChange('');
  };

  return (
    <div className="space-y-4 mb-8">
      {/* Search input */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="w-5 h-5 text-slate-400" />
        </div>
        <input
          type="text"
          placeholder="Search videos by title..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          disabled={isLoading}
          className="w-full pl-12 pr-12 py-3 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
          aria-label="Search videos"
        />
        {searchTerm && (
          <button
            onClick={handleClear}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
            aria-label="Clear search"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Filter and sort controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        {/* Sort dropdown */}
        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-sm font-medium text-slate-700">
            Sort by:
          </label>
          <select
            id="sort"
            value={sortBy}
            onChange={(e) =>
              onSortChange(e.target.value as 'newest' | 'oldest' | 'title')
            }
            disabled={isLoading}
            className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="title">Title (A-Z)</option>
          </select>
        </div>

        {/* Result count */}
        {resultCount !== undefined && (
          <div className="text-sm text-slate-600">
            <span className="font-semibold text-slate-900">{resultCount}</span>
            {resultCount === 1 ? ' video' : ' videos'} found
          </div>
        )}
      </div>

      {/* Search hint */}
      {!searchTerm && resultCount === 0 && !isLoading && (
        <p className="text-sm text-slate-500">
          💡 Tip: Use the search bar above to find specific sermons or topics.
        </p>
      )}
    </div>
  );
};

export default SearchFilter;
