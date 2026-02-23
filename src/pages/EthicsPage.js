import React from 'react';
import { ShieldCheck, ExternalLink, AlertTriangle, UserCheck, Eye, Scale, Heart } from 'lucide-react'; import NEBrandBar from '../components/layout/NEBrandBar';
import Header from '../components/layout/Header';
import Toast from '../components/layout/Toast';

const EthicsPage = ({ currentPage, setCurrentPage, toast }) => {
    return (
        <div className="min-h-screen bg-white">
            <NEBrandBar />
            <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

            {/* ── Hero ──────────────────────────────────────────────────────── */}
            <div className="bg-gray-900 text-white">
                <div className="max-w-4xl mx-auto px-6 py-16 text-center">
                    <div className="w-14 h-14 bg-neu-red rounded-xl flex items-center justify-center mx-auto mb-6">
                        <ShieldCheck className="w-7 h-7 text-white" />
                    </div>
                    <h1 className="text-4xl font-light mb-4 tracking-tight">Responsible Use of AI</h1>
                    <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                        AI is a powerful tool — but using it well means using it thoughtfully. Here's what the CPS community should keep in mind.
                    </p>
                    <div className="w-16 h-0.5 bg-neu-red mx-auto mt-8"></div>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-6 py-14">

                {/* ── Intro ───────────────────────────────────────────────────── */}
                <div className="mb-14">
                    <p className="text-gray-600 leading-relaxed mb-4">
                        Northeastern University encourages the use of AI to enhance teaching, research, and professional development. At the same time, the university expects all members of the community to use AI in a way that is honest, transparent, and consistent with academic integrity.
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                        The prompts in this library are designed to help you get started with AI — but how you use them matters just as much as the prompts themselves. Below are key principles and university resources to guide your use.
                    </p>
                </div>

                {/* ── Core Principles ─────────────────────────────────────────── */}
                <div className="mb-14">
                    <h2 className="text-2xl font-light text-gray-900 mb-3">Core Principles</h2>
                    <div className="w-12 h-0.5 bg-neu-red mb-8"></div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="border border-gray-200 rounded-lg p-6">
                            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                                <UserCheck className="w-5 h-5 text-gray-900" />
                            </div>
                            <h3 className="font-medium text-gray-900 mb-2">Human in the Loop</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                AI should assist your work, not replace your judgment. Always review, verify, and refine AI-generated outputs before using them in coursework, research, or professional tasks.
                            </p>
                        </div>

                        <div className="border border-gray-200 rounded-lg p-6">
                            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                                <Eye className="w-5 h-5 text-gray-900" />
                            </div>
                            <h3 className="font-medium text-gray-900 mb-2">Transparency & Attribution</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                Be upfront about when and how you use AI. If a prompt or AI tool contributed to your work, disclose that clearly. Follow your instructor's or program's specific guidelines on attribution.
                            </p>
                        </div>

                        <div className="border border-gray-200 rounded-lg p-6">
                            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                                <AlertTriangle className="w-5 h-5 text-gray-900" />
                            </div>
                            <h3 className="font-medium text-gray-900 mb-2">Accuracy & Critical Thinking</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                AI can generate plausible-sounding content that is factually incorrect. Always fact-check AI outputs, especially for research, citations, data analysis, and any claims presented as facts.
                            </p>
                        </div>

                        <div className="border border-gray-200 rounded-lg p-6">
                            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                                <Scale className="w-5 h-5 text-gray-900" />
                            </div>
                            <h3 className="font-medium text-gray-900 mb-2">Fairness & Non-Discrimination</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                AI systems can reflect biases present in their training data. Be aware of potential biases in AI outputs and take steps to ensure your use of AI does not result in unfair or discriminatory outcomes.
                            </p>
                        </div>

                        <div className="border border-gray-200 rounded-lg p-6">
                            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                                <ShieldCheck className="w-5 h-5 text-gray-900" />
                            </div>
                            <h3 className="font-medium text-gray-900 mb-2">Privacy & Data Protection</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                Never input confidential, personal, or restricted research data into AI tools unless you are using a university-approved platform. Text inputs can be used to train models and may surface in future responses.
                            </p>
                        </div>

                        <div className="border border-gray-200 rounded-lg p-6">
                            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                                <Heart className="w-5 h-5 text-gray-900" />
                            </div>
                            <h3 className="font-medium text-gray-900 mb-2">Academic Integrity</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                Each course may have different policies on AI use — from fully encouraged to not permitted. Always check your course syllabus and ask your instructor if you're unsure about what's acceptable.
                            </p>
                        </div>
                    </div>
                </div>

                {/* ── Tips for Using Prompts ──────────────────────────────────── */}
                <div className="mb-14 bg-gray-50 rounded-2xl p-10">
                    <h2 className="text-2xl font-light text-gray-900 mb-3">Tips for Using Prompts Responsibly</h2>
                    <div className="w-12 h-0.5 bg-neu-red mb-6"></div>
                    <div className="space-y-4 max-w-3xl">
                        <div className="flex gap-3">
                            <span className="w-6 h-6 bg-gray-900 text-white rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">1</span>
                            <p className="text-sm text-gray-700 leading-relaxed">
                                <span className="font-medium text-gray-900">Treat AI outputs as a starting point, not a final product.</span> Use them to brainstorm, draft, or explore ideas — then revise with your own expertise and critical thinking.
                            </p>
                        </div>
                        <div className="flex gap-3">
                            <span className="w-6 h-6 bg-gray-900 text-white rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">2</span>
                            <p className="text-sm text-gray-700 leading-relaxed">
                                <span className="font-medium text-gray-900">Customize prompts for your context.</span> The prompts in this library use bracketed placeholders like [TOPIC] — fill these in with specifics relevant to your course, discipline, and assignment.
                            </p>
                        </div>
                        <div className="flex gap-3">
                            <span className="w-6 h-6 bg-gray-900 text-white rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">3</span>
                            <p className="text-sm text-gray-700 leading-relaxed">
                                <span className="font-medium text-gray-900">Document your AI use.</span> Keep track of which tools and prompts you used, what you generated, and how you modified the output. Some instructors may require an AI journal.
                            </p>
                        </div>
                        <div className="flex gap-3">
                            <span className="w-6 h-6 bg-gray-900 text-white rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">4</span>
                            <p className="text-sm text-gray-700 leading-relaxed">
                                <span className="font-medium text-gray-900">Use university-approved tools when possible.</span> Northeastern provides access to Claude and Copilot. These have been reviewed and approved for use with appropriate data.
                            </p>
                        </div>
                    </div>
                </div>

                {/* ── Northeastern AI Policies & Resources ────────────────────── */}
                <div className="mb-14">
                    <h2 className="text-2xl font-light text-gray-900 mb-3">Northeastern AI Policies & Resources</h2>
                    <div className="w-12 h-0.5 bg-neu-red mb-8"></div>

                    <div className="space-y-4">
                        <a
                            href="https://policies.northeastern.edu/policy125/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-5 border border-gray-200 rounded-lg hover:border-neu-red hover:shadow-sm transition-all group"
                        >
                            <div>
                                <h3 className="font-medium text-gray-900 group-hover:text-neu-red transition-colors">Policy on the Use of Artificial Intelligence Systems</h3>
                                <p className="text-sm text-gray-500 mt-1">The university's core AI policy covering attribution, accuracy, and non-discrimination requirements.</p>
                            </div>
                            <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-neu-red flex-shrink-0 ml-4" />
                        </a>

                        <a
                            href="https://cps.northeastern.edu/ai-guidance/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-5 border border-gray-200 rounded-lg hover:border-neu-red hover:shadow-sm transition-all group"
                        >
                            <div>
                                <h3 className="font-medium text-gray-900 group-hover:text-neu-red transition-colors">CPS AI Guidance</h3>
                                <p className="text-sm text-gray-500 mt-1">Guiding principles and standards for implementing AI in teaching, curriculum, assessments, and daily work at CPS.</p>
                            </div>
                            <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-neu-red flex-shrink-0 ml-4" />
                        </a>

                        <a
                            href="https://provost.northeastern.edu/wp-content/uploads/2025/07/Standards-and-Recommendations-for-the-Use-of-Generative-AI-in-Teaching-and-Learning-at-Northeastern-FINAL-07.01.25.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-5 border border-gray-200 rounded-lg hover:border-neu-red hover:shadow-sm transition-all group"
                        >
                            <div>
                                <h3 className="font-medium text-gray-900 group-hover:text-neu-red transition-colors">AI Teaching Standards & Recommendations</h3>
                                <p className="text-sm text-gray-500 mt-1">Detailed standards for AI use in teaching and learning, including syllabus guidance and assessment considerations.</p>
                            </div>
                            <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-neu-red flex-shrink-0 ml-4" />
                        </a>

                        <a
                            href="https://www.northeastern.edu/ai/ai-ethics-governance/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-5 border border-gray-200 rounded-lg hover:border-neu-red hover:shadow-sm transition-all group"
                        >
                            <div>
                                <h3 className="font-medium text-gray-900 group-hover:text-neu-red transition-colors">Responsible AI Governance & Ethics</h3>
                                <p className="text-sm text-gray-500 mt-1">Northeastern's broader approach to AI governance, ethics frameworks, and the AI Advisory Ethics Board.</p>
                            </div>
                            <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-neu-red flex-shrink-0 ml-4" />
                        </a>

                        <a
                            href="https://compliance.research.northeastern.edu/standards-for-the-use-of-artificial-intelligence-in-research-at-northeastern/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-5 border border-gray-200 rounded-lg hover:border-neu-red hover:shadow-sm transition-all group"
                        >
                            <div>
                                <h3 className="font-medium text-gray-900 group-hover:text-neu-red transition-colors">Standards for AI Use in Research</h3>
                                <p className="text-sm text-gray-500 mt-1">Research-specific guidelines covering data handling, bias prevention, and compliance requirements.</p>
                            </div>
                            <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-neu-red flex-shrink-0 ml-4" />
                        </a>
                    </div>
                </div>

                {/* ── Questions CTA ───────────────────────────────────────────── */}
                <div className="text-center py-10 border-t border-gray-200">
                    <p className="text-gray-600 mb-2">Have questions about AI use at CPS?</p>
                    <p className="text-sm text-gray-500">
                        Contact the CPS Decision Support & AQA team or email{' '}
                        <a href="mailto:AI_Review_Committee@northeastern.edu" className="text-neu-red hover:underline">
                            AI_Review_Committee@northeastern.edu
                        </a>
                    </p>
                </div>
            </div>

            {toast && <Toast message={toast} />}
        </div>
    );
};

export default EthicsPage;