import React from 'react';
import { Search, Filter } from 'lucide-react';
import NEBrandBar from '../components/layout/NEBrandBar';
import Header from '../components/layout/Header';
import Toast from '../components/layout/Toast';
import PromptCard from '../components/shared/PromptCard';
import FilterSection from '../components/shared/FilterSection';
import FilterChip from '../components/shared/FilterChip';

const BrowsePage = ({
  currentPage,
  setCurrentPage,
  searchTerm,
  setSearchTerm,
  filters,
  showFilters,
  setShowFilters,
  allPrograms,
  allUserTypes,
  allUseCases,
  filteredPrompts,
  toggleFilter,
  clearAllFilters,
  activeFilterCount,
  handlePromptClick,
  toast
}) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <NEBrandBar />
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Search & Filter Bar */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 mb-6 sticky top-0 z-10">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search prompts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neu-red focus:border-transparent"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-4 py-2.5 border rounded-lg flex items-center gap-2 transition-colors ${showFilters ? 'bg-gray-900 text-white border-gray-900' : 'border-gray-300 hover:bg-gray-50'}`}
            >
              <Filter className="w-4 h-4" />
              Filters
              {activeFilterCount > 0 && (
                <span className="bg-neu-red text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>

          {activeFilterCount > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {filters.programs.map(p => (
                <FilterChip key={p} label={p} onRemove={() => toggleFilter('programs', p)} />
              ))}
              {filters.userType.map(ut => (
                <FilterChip key={ut} label={ut} onRemove={() => toggleFilter('userType', ut)} />
              ))}
              {filters.useCases.map(uc => (
                <FilterChip key={uc} label={uc} onRemove={() => toggleFilter('useCases', uc)} />
              ))}
              <button onClick={clearAllFilters} className="text-sm text-gray-600 hover:text-gray-900 underline">
                Clear all
              </button>
            </div>
          )}
        </div>

        <div className="flex gap-6">
          {/* Filter Sidebar */}
          {showFilters && (
            <div className="w-64 flex-shrink-0">
              <div className="bg-white p-6 rounded-lg border border-gray-200 sticky top-24">
                <FilterSection title="Program" options={allPrograms} selected={filters.programs} onToggle={(v) => toggleFilter('programs', v)} />
                <FilterSection title="User Type" options={allUserTypes} selected={filters.userType} onToggle={(v) => toggleFilter('userType', v)} />
                <FilterSection title="Use Case" options={allUseCases} selected={filters.useCases} onToggle={(v) => toggleFilter('useCases', v)} />
              </div>
            </div>
          )}

          {/* Prompt Grid */}
          <div className="flex-1">
            <div className="mb-4 text-sm text-gray-600">
              Showing {filteredPrompts.length} prompt{filteredPrompts.length !== 1 ? 's' : ''}
            </div>
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredPrompts.map(prompt => (
                <PromptCard key={prompt.id} prompt={prompt} onClick={() => handlePromptClick(prompt)} />
              ))}
            </div>
            {filteredPrompts.length === 0 && (
              <div className="text-center py-16 text-gray-500">
                <Search className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p className="text-lg mb-2">No prompts found</p>
                <p className="text-sm">Try adjusting your filters or search term</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {toast && <Toast message={toast} />}
    </div>
  );
};

export default BrowsePage;

