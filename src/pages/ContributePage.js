import React, { useState } from 'react';
import { User } from 'lucide-react';
import { useAuth } from '../lib/useAuth';
import { submitPrompt } from '../lib/usePrompts';
import NEBrandBar from '../components/layout/NEBrandBar';
import Header from '../components/layout/Header';
import Toast from '../components/layout/Toast';

const ContributePage = ({ setCurrentPage, showToast, programOptions, useCaseOptions, refetch, toast }) => {
  const { user, profile } = useAuth();
  const [formData, setFormData] = useState({
    title: '', description: '', promptText: '', userType: '', videoUrl: '', programIds: [], useCaseIds: []
  });
  const [submitting, setSubmitting] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <NEBrandBar />
        <Header currentPage="contribute" setCurrentPage={setCurrentPage} />
        <div className="max-w-md mx-auto px-6 py-16 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="text-2xl font-light text-gray-900 mb-2">Sign in to Contribute</h2>
          <p className="text-gray-600 mb-6">You need to be logged in to submit prompts to the library.</p>
          <button onClick={() => setCurrentPage('auth')} className="px-6 py-2.5 bg-neu-red text-white rounded-lg hover:bg-red-800 transition-colors">
            Sign In
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = async () => {
    if (!formData.title || !formData.description || !formData.promptText || !formData.userType) {
      showToast('Please fill in all required fields');
      return;
    }
    if (!profile) {
      showToast('Profile not loaded yet. Please try again.');
      return;
    }
    try {
      setSubmitting(true);
      await submitPrompt(formData, profile.id);
      showToast('Prompt submitted for review!');
      await refetch();
      setTimeout(() => setCurrentPage('browse'), 1500);
    } catch (err) {
      showToast('Error submitting prompt: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const toggleProgram = (id) => {
    setFormData(prev => ({ ...prev, programIds: prev.programIds.includes(id) ? prev.programIds.filter(p => p !== id) : [...prev.programIds, id] }));
  };
  const toggleUseCase = (id) => {
    setFormData(prev => ({ ...prev, useCaseIds: prev.useCaseIds.includes(id) ? prev.useCaseIds.filter(uc => uc !== id) : [...prev.useCaseIds, id] }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <NEBrandBar />
      <Header currentPage="contribute" setCurrentPage={setCurrentPage} />

      <div className="max-w-3xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-light text-gray-900 mb-2">Contribute a Prompt</h1>
        <p className="text-gray-600 mb-8">Share your AI prompts with the CPS community</p>

        <div className="bg-white rounded-lg border border-gray-200 p-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Prompt Title <span className="text-neu-red">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g., Business Case Study Analysis Framework"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neu-red focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description <span className="text-neu-red">*</span>
              </label>
              <textarea
                placeholder="Brief description of what this prompt does..."
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neu-red focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Prompt Text <span className="text-neu-red">*</span>
              </label>
              <textarea
                placeholder="Enter your full prompt here..."
                rows={8}
                value={formData.promptText}
                onChange={(e) => setFormData(prev => ({ ...prev, promptText: e.target.value }))}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neu-red focus:border-transparent font-mono text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Programs</label>
              <div className="flex flex-wrap gap-2">
                {programOptions.map(prog => (
                  <button
                    key={prog.id}
                    onClick={() => toggleProgram(prog.id)}
                    className={`px-3 py-1.5 border rounded-full text-sm transition-colors ${formData.programIds.includes(prog.id)
                        ? 'bg-neu-red text-white border-neu-red'
                        : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                  >
                    {prog.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                User Type <span className="text-neu-red">*</span>
              </label>
              <select
                value={formData.userType}
                onChange={(e) => setFormData(prev => ({ ...prev, userType: e.target.value }))}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neu-red focus:border-transparent"
              >
                <option value="">Select user type...</option>
                <option value="Faculty">Faculty</option>
                <option value="Student">Student</option>
                <option value="Both">Both</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Use Cases</label>
              <div className="flex flex-wrap gap-2">
                {useCaseOptions.map(uc => (
                  <button
                    key={uc.id}
                    onClick={() => toggleUseCase(uc.id)}
                    className={`px-3 py-1.5 border rounded-full text-sm transition-colors ${formData.useCaseIds.includes(uc.id)
                        ? 'bg-neu-red text-white border-neu-red'
                        : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                  >
                    {uc.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Video URL (optional)</label>
              <input
                type="url"
                placeholder="https://youtube.com/... or Google Drive link"
                value={formData.videoUrl}
                onChange={(e) => setFormData(prev => ({ ...prev, videoUrl: e.target.value }))}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neu-red focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">Link to YouTube, Google Drive, OneDrive, etc. Make sure it's set to "Anyone with link can view"</p>
            </div>

            <div className="flex gap-4 pt-6 border-t border-gray-200">
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="px-6 py-2.5 bg-neu-red text-white rounded-lg hover:bg-red-800 disabled:opacity-50 transition-colors"
              >
                {submitting ? 'Submitting...' : 'Submit Prompt'}
              </button>
              <button
                onClick={() => setCurrentPage('browse')}
                className="px-6 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>

      {toast && <Toast message={toast} />}
    </div>
  );
};

export default ContributePage;