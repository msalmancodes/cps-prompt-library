import React, { useState, useMemo } from 'react';
import { AuthProvider } from './lib/useAuth';
import { usePrompts, useFilterOptions, incrementViews } from './lib/usePrompts';
import AdminPanel from './components/AdminPanel';
import HomePage from './pages/HomePage';
import BrowsePage from './pages/BrowsePage';
import DetailPage from './pages/DetailPage';
import ContributePage from './pages/ContributePage';
import AuthPage from './pages/AuthPage';
import EthicsPage from './pages/EthicsPage';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPrompt, setSelectedPrompt] = useState(null);
  const [filters, setFilters] = useState({
    programs: [],
    userType: [],
    useCases: []
  });
  const [showFilters, setShowFilters] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [toast, setToast] = useState(null);

  // Fetch data from Supabase
  const { prompts, loading, error, refetch } = usePrompts();
  const { programs: programOptions, useCases: useCaseOptions } = useFilterOptions();

  // Extract unique values for filters
  const allPrograms = programOptions.map(p => p.name);
  const allUserTypes = ['Faculty', 'Student', 'Both'];
  const allUseCases = useCaseOptions.map(uc => uc.name);

  // Filter and search prompts
  const filteredPrompts = useMemo(() => {
    return prompts.filter(prompt => {
      const matchesSearch = searchTerm === '' ||
        prompt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prompt.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPrograms = filters.programs.length === 0 ||
        filters.programs.some(p => prompt.programs.includes(p));
      const matchesUserType = filters.userType.length === 0 ||
        filters.userType.includes(prompt.user_type);
      const matchesUseCases = filters.useCases.length === 0 ||
        filters.useCases.some(uc => prompt.useCases.includes(uc));
      return matchesSearch && matchesPrograms && matchesUserType && matchesUseCases;
    });
  }, [searchTerm, filters, prompts]);

  const toggleFilter = (category, value) => {
    setFilters(prev => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter(v => v !== value)
        : [...prev[category], value]
    }));
  };

  const clearAllFilters = () => {
    setFilters({ programs: [], userType: [], useCases: [] });
    setSearchTerm('');
  };

  const copyPrompt = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    showToast('Prompt copied to clipboard');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const handlePromptClick = async (prompt) => {
    setSelectedPrompt(prompt);
    setCurrentPage('detail');
    await incrementViews(prompt.id);
  };

  const activeFilterCount = filters.programs.length + filters.userType.length + filters.useCases.length;

  // Loading state
  if (loading && currentPage === 'home') {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-neu-red mx-auto mb-4"></div>
          <p className="text-gray-600">Loading prompts...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-neu-red mb-4">Error loading prompts: {error}</p>
          <button onClick={refetch} className="px-4 py-2 bg-neu-red text-white rounded-lg hover:bg-red-800 transition-colors">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Render pages
  if (currentPage === 'home') {
    return (
      <HomePage
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        prompts={prompts}
        allPrograms={allPrograms}
        handlePromptClick={handlePromptClick}
        toast={toast}
      />
    );
  }

  if (currentPage === 'browse') {
    return (
      <BrowsePage
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filters={filters}
        showFilters={showFilters}
        setShowFilters={setShowFilters}
        allPrograms={allPrograms}
        allUserTypes={allUserTypes}
        allUseCases={allUseCases}
        filteredPrompts={filteredPrompts}
        toggleFilter={toggleFilter}
        clearAllFilters={clearAllFilters}
        activeFilterCount={activeFilterCount}
        handlePromptClick={handlePromptClick}
        toast={toast}
      />
    );
  }

  if (currentPage === 'detail' && selectedPrompt) {
    return (
      <DetailPage
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        selectedPrompt={selectedPrompt}
        prompts={prompts}
        copyPrompt={copyPrompt}
        copiedId={copiedId}
        handlePromptClick={handlePromptClick}
        toast={toast}
      />
    );
  }

  if (currentPage === 'contribute') {
    return (
      <ContributePage
        setCurrentPage={setCurrentPage}
        showToast={showToast}
        programOptions={programOptions}
        useCaseOptions={useCaseOptions}
        refetch={refetch}
        toast={toast}
      />
    );
  }

  if (currentPage === 'auth') {
    return <AuthPage setCurrentPage={setCurrentPage} toast={toast} />;
  }

  if (currentPage === 'ethics') {
    return <EthicsPage currentPage={currentPage} setCurrentPage={setCurrentPage} toast={toast} />;
  }

  if (currentPage === 'admin') {
    return <AdminPanel setCurrentPage={setCurrentPage} />;
  }

  return null;
};

// Main export with AuthProvider
const AppWithAuth = () => (
  <AuthProvider>
    <App />
  </AuthProvider>
);

export default AppWithAuth;