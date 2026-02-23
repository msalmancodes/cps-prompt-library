import React from 'react';
import { Copy, Check, Video, ChevronRight, Eye } from 'lucide-react';
import NEBrandBar from '../components/layout/NEBrandBar';
import Header from '../components/layout/Header';
import Toast from '../components/layout/Toast';
import PromptCard from '../components/shared/PromptCard';

const DetailPage = ({
  currentPage,
  setCurrentPage,
  selectedPrompt,
  prompts,
  copyPrompt,
  copiedId,
  handlePromptClick,
  toast
}) => {
  const relatedPrompts = prompts
    .filter(p => p.id !== selectedPrompt.id && p.programs.some(prog => selectedPrompt.programs.includes(prog)))
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      <NEBrandBar />
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

      <div className="max-w-4xl mx-auto px-6 py-8">
        <button
          onClick={() => setCurrentPage('browse')}
          className="text-sm text-gray-600 hover:text-gray-900 mb-6 flex items-center gap-1"
        >
          ← Back to Browse
        </button>

        <div className="bg-white rounded-lg border border-gray-200 p-8 mb-6">
          {/* Title & Description */}
          <div className="flex items-start gap-3 mb-1">
            <span className="inline-block px-2.5 py-0.5 bg-gray-900 text-white text-xs font-medium rounded mt-1.5">
              {selectedPrompt.user_type}
            </span>
          </div>
          <h1 className="text-3xl font-light text-gray-900 mb-4 mt-3">{selectedPrompt.title}</h1>
          <p className="text-gray-600 mb-6">{selectedPrompt.description}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {selectedPrompt.programs.map(prog => (
              <span key={prog} className="px-3 py-1 bg-red-50 text-neu-red text-sm rounded-full font-medium">
                {prog}
              </span>
            ))}
            {selectedPrompt.useCases.map(uc => (
              <span key={uc} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                {uc}
              </span>
            ))}
          </div>

          {/* Prompt Text */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-5 mb-6">
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs text-gray-500 uppercase font-semibold tracking-wider">Prompt</span>
              <button
                onClick={() => copyPrompt(selectedPrompt.prompt_text, selectedPrompt.id)}
                className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-700 hover:text-gray-900 bg-white border border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
              >
                {copiedId === selectedPrompt.id ? (
                  <><Check className="w-4 h-4 text-green-600" /> Copied</>
                ) : (
                  <><Copy className="w-4 h-4" /> Copy</>
                )}
              </button>
            </div>
            <pre className="text-gray-900 text-sm leading-relaxed whitespace-pre-wrap font-sans">{selectedPrompt.prompt_text}</pre>
          </div>

          {/* Metadata */}
          <div className="border-t border-gray-200 pt-6">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Author:</span>
                <span className="ml-2 text-gray-900 font-medium">{selectedPrompt.author_name}</span>
              </div>
              <div>
                <span className="text-gray-500">User Type:</span>
                <span className="ml-2 text-gray-900">{selectedPrompt.user_type}</span>
              </div>
              <div className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5 text-gray-400" />
                <span className="text-gray-500">Views:</span>
                <span className="ml-1 text-gray-900">{selectedPrompt.views}</span>
              </div>
              <div>
                <span className="text-gray-500">Added:</span>
                <span className="ml-2 text-gray-900">{new Date(selectedPrompt.created_at).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          {/* Video Link */}
          {selectedPrompt.hasVideo && selectedPrompt.video_url && (
            <div className="mt-6 p-4 bg-gray-900 rounded-lg">
              <a href={selectedPrompt.video_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white hover:opacity-90">
                <div className="w-10 h-10 bg-neu-red rounded-lg flex items-center justify-center flex-shrink-0">
                  <Video className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-medium text-sm">Video Walkthrough Available</div>
                  <div className="text-xs text-gray-400">Click to watch the explanation</div>
                </div>
                <ChevronRight className="w-4 h-4 ml-auto text-gray-500" />
              </a>
            </div>
          )}
        </div>

        {/* Related Prompts */}
        {relatedPrompts.length > 0 && (
          <div>
            <h2 className="text-xl font-light text-gray-900 mb-4">Related Prompts</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {relatedPrompts.map(prompt => (
                <PromptCard key={prompt.id} prompt={prompt} onClick={() => handlePromptClick(prompt)} compact />
              ))}
            </div>
          </div>
        )}
      </div>

      {toast && <Toast message={toast} />}
    </div>
  );
};

export default DetailPage;

