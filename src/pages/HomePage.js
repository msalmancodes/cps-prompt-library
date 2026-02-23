import React from 'react';
import { Search, ChevronRight, Sparkles, BookOpen, Copy, Send, Eye, MessageSquare, CheckCircle, Users, Plus } from 'lucide-react';
import NEBrandBar from '../components/layout/NEBrandBar';
import Header from '../components/layout/Header';
import Toast from '../components/layout/Toast';
import PromptCard from '../components/shared/PromptCard';

const HomePage = ({
  currentPage,
  setCurrentPage,
  prompts,
  allPrograms,
  handlePromptClick,
  toast
}) => {
  const popularPrompts = [...prompts].sort((a, b) => b.views - a.views).slice(0, 6);

  return (
    <div className="min-h-screen bg-white">
      <NEBrandBar />
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* ── Hero Section ──────────────────────────────────────────────── */}
      <div className="bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-6 py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-1.5 rounded-full text-sm text-gray-300 mb-6">
            <Sparkles className="w-4 h-4 text-neu-red" />
            AI at CPS
          </div>
          <h1 className="text-5xl font-light mb-4 tracking-tight">Prompt Library</h1>
          <p className="text-xl text-gray-400 mb-2">AI prompts curated and tested for real courses</p>
          <div className="w-16 h-0.5 bg-neu-red mx-auto mt-6 mb-10"></div>

          <div className="flex justify-center gap-16 text-sm">
            <div>
              <div className="text-4xl font-light text-white">{prompts.length}</div>
              <div className="text-gray-500 mt-1">Prompts</div>
            </div>
            <div>
              <div className="text-4xl font-light text-white">{allPrograms.length}</div>
              <div className="text-gray-500 mt-1">Programs</div>
            </div>
            <div>
              <div className="text-4xl font-light text-white">{prompts.filter(p => p.hasVideo).length}</div>
              <div className="text-gray-500 mt-1">Videos</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* ── Search ──────────────────────────────────────────────────── */}
        <div className="max-w-2xl mx-auto mb-16 -mt-8 relative z-10">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search prompts..."
              className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-neu-red focus:border-transparent text-gray-900"
              onFocus={() => setCurrentPage('browse')}
            />
          </div>
        </div>

        {/* ── What Is This Library ────────────────────────────────────── */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-light text-gray-900 mb-3">Welcome to the CPS Prompt Library</h2>
            <div className="w-12 h-0.5 bg-neu-red mx-auto"></div>
          </div>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-gray-600 leading-relaxed mb-4">
              The Prompt Library is a shared collection of AI prompts built by and for the Northeastern CPS community.
              Faculty, students, and staff contribute prompts that have been tested in real academic settings — from
              research and writing to coding and lesson planning.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Whether you're new to AI or looking for better ways to integrate it into your coursework,
              this library gives you a starting point with prompts you can copy, adapt, and use right away.
            </p>
          </div>
        </div>

        {/* ── How It Works ────────────────────────────────────────────── */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-light text-gray-900 mb-3">How It Works</h2>
            <div className="w-12 h-0.5 bg-neu-red mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-14 h-14 bg-gray-900 rounded-xl flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-medium text-gray-900 mb-2">Browse & Search</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Explore prompts by program, use case, or keyword. Filter by whether you're faculty or a student to find what's relevant to you.
              </p>
            </div>

            <div className="text-center">
              <div className="w-14 h-14 bg-gray-900 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Copy className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-medium text-gray-900 mb-2">Copy & Adapt</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Found a prompt you like? Copy it with one click, then customize the bracketed placeholders to fit your specific course or task.
              </p>
            </div>

            <div className="text-center">
              <div className="w-14 h-14 bg-gray-900 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Send className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-medium text-gray-900 mb-2">Share Your Own</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Have a prompt that works well? Sign in and submit it. After a quick review, it'll be available for the entire CPS community.
              </p>
            </div>
          </div>
        </div>

        {/* ── Who Can Contribute ──────────────────────────────────────── */}
        <div className="mb-16 bg-gray-50 rounded-2xl p-10">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-light text-gray-900 mb-3">Contributing a Prompt</h2>
              <div className="w-12 h-0.5 bg-neu-red mx-auto"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-neu-red flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-gray-900 text-sm mb-1">Create a free account</h4>
                  <p className="text-sm text-gray-600">Sign up with your email to get started — takes less than a minute.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-neu-red flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-gray-900 text-sm mb-1">Fill in the details</h4>
                  <p className="text-sm text-gray-600">Add your prompt text, select the relevant program and use case, and describe what it does.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-neu-red flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-gray-900 text-sm mb-1">Add a video (optional)</h4>
                  <p className="text-sm text-gray-600">Link a YouTube or Google Drive video to walk others through how to use your prompt.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-neu-red flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-gray-900 text-sm mb-1">Submit for review</h4>
                  <p className="text-sm text-gray-600">An admin will review your submission and approve it for the library.</p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <button
                onClick={() => setCurrentPage('contribute')}
                className="px-6 py-2.5 bg-neu-red text-white rounded-lg hover:bg-red-800 transition-colors inline-flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Contribute a Prompt
              </button>
            </div>
          </div>
        </div>

        {/* ── Popular Prompts ─────────────────────────────────────────── */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-light text-gray-900">Popular This Week</h2>
            <button
              onClick={() => setCurrentPage('browse')}
              className="text-sm text-neu-red hover:underline flex items-center gap-1"
            >
              View all <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          {popularPrompts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularPrompts.map(prompt => (
                <PromptCard key={prompt.id} prompt={prompt} onClick={() => handlePromptClick(prompt)} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-xl">
              <MessageSquare className="w-10 h-10 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 mb-1">No prompts yet</p>
              <p className="text-sm text-gray-400">Be the first to contribute!</p>
            </div>
          )}
        </div>

        {/* ── Bottom CTA ──────────────────────────────────────────────── */}
        <div className="text-center pb-8">
          <button
            onClick={() => setCurrentPage('browse')}
            className="px-8 py-3 bg-neu-red text-white rounded-lg hover:bg-red-800 transition-colors"
          >
            Browse All Prompts
          </button>
        </div>
      </div>

      {toast && <Toast message={toast} />}
    </div>
  );
};

export default HomePage;