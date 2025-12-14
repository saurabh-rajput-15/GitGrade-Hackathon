import React, { useState } from 'react';
import { AnalysisResult as AnalysisResultType, RepoContext, AnalysisStatus } from './types';
import { fetchRepoData, parseGitHubUrl } from './services/githubService';
import { analyzeRepoWithGemini } from './services/geminiService';
import RepoInput from './components/RepoInput';
import AnalysisResult from './components/AnalysisResult';

const App: React.FC = () => {
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [repoContext, setRepoContext] = useState<RepoContext | null>(null);
  const [result, setResult] = useState<AnalysisResultType | null>(null);

  const handleAnalyze = async (url: string) => {
    try {
      setErrorMsg(null);
      setRepoContext(null);
      setResult(null);

      const repoInfo = parseGitHubUrl(url);
      if (!repoInfo) {
        throw new Error("Invalid URL");
      }

      // Step 1: Fetch GitHub Data
      setStatus(AnalysisStatus.FETCHING_GITHUB);
      const context = await fetchRepoData(repoInfo);
      setRepoContext(context);

      // Step 2: AI Analysis
      setStatus(AnalysisStatus.ANALYZING_AI);
      const analysis = await analyzeRepoWithGemini(context);
      setResult(analysis);

      setStatus(AnalysisStatus.COMPLETE);
    } catch (e: any) {
      console.error(e);
      setStatus(AnalysisStatus.ERROR);
      // Nice error handling for rate limits
      if (e.message.includes('403')) {
        setErrorMsg("GitHub API Rate Limit exceeded. Please try again later (or in an hour).");
      } else {
        setErrorMsg(e.message || "An unexpected error occurred.");
      }
    }
  };

  const handleReset = () => {
    setStatus(AnalysisStatus.IDLE);
    setRepoContext(null);
    setResult(null);
    setErrorMsg(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen w-full flex flex-col font-sans selection:bg-blue-500/30 overflow-x-hidden">
      
      {/* Background decoration */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-900/10 rounded-full blur-[100px] sm:blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-900/10 rounded-full blur-[100px] sm:blur-[120px]"></div>
      </div>

      {/* Sticky Header */}
      <header className="fixed top-0 w-full z-50 border-b border-white/5 bg-gray-950/80 backdrop-blur-xl transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={handleReset}>
             <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20 shrink-0">
               <span className="text-white font-mono font-bold text-lg">G</span>
             </div>
             <h1 className="text-lg md:text-xl font-bold text-white tracking-tight leading-none">
               GitGrade <span className="hidden sm:inline text-gray-500 font-normal">| Repository Mirror</span>
             </h1>
          </div>
          <div className="hidden md:flex items-center gap-4 text-xs font-mono text-gray-500">
            <span className="px-2 py-1 bg-white/5 rounded border border-white/5">v2.0 Beta</span>
            <span>Powered by Gemini 2.5</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center w-full pt-20 pb-12 px-4 sm:px-6">
        
        {/* LANDING STATE */}
        {status === AnalysisStatus.IDLE && (
          <div className="w-full max-w-4xl mt-8 md:mt-20 text-center animate-fade-in-up">
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-xs font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mr-2 animate-pulse"></span>
              Now with Dual-Mode Analysis
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
              Rate your code.<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                Land the job.
              </span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed px-2">
              An AI-powered mentor that analyzes your GitHub repository structure, 
              code quality, and documentation to give you a recruiter-style evaluation.
            </p>
            
            <div className="max-w-xl mx-auto w-full">
              <RepoInput onAnalyze={handleAnalyze} isLoading={false} />
            </div>

            <div className="mt-16 sm:mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 text-left opacity-80 max-w-5xl mx-auto">
              {[
                { id: '01', title: 'Mirror Analysis', desc: 'Deep scan of folder structure, commits, and patterns without compromising privacy.' },
                { id: '02', title: 'Recruiter Score', desc: 'Get a 0-100 hireability rating based on current industry standards.' },
                { id: '03', title: 'Personal Roadmap', desc: 'Actionable, step-by-step plan to improve your project and skills.' }
              ].map((feature, i) => (
                <div key={i} className="p-6 border border-white/5 bg-white/5 rounded-2xl hover:bg-white/10 transition duration-300">
                  <div className="text-blue-400 mb-3 font-mono text-xs uppercase tracking-wider">{feature.id}</div>
                  <h3 className="text-white font-semibold mb-2 text-lg">{feature.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* LOADING STATES */}
        {(status === AnalysisStatus.FETCHING_GITHUB || status === AnalysisStatus.ANALYZING_AI) && (
          <div className="flex-grow flex flex-col items-center justify-center min-h-[50vh]">
            <div className="relative w-24 h-24 sm:w-32 sm:h-32 mb-8">
              <div className="absolute inset-0 rounded-full border-4 border-gray-800/50"></div>
              <div className="absolute inset-0 rounded-full border-t-4 border-blue-500 animate-spin"></div>
              {status === AnalysisStatus.ANALYZING_AI && (
                 <div className="absolute inset-3 sm:inset-4 rounded-full border-t-4 border-purple-500 animate-spin-slow"></div>
              )}
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 text-center">
              {status === AnalysisStatus.FETCHING_GITHUB ? 'Fetching Data...' : 'AI Analysis in Progress...'}
            </h3>
            <p className="text-gray-400 animate-pulse text-center max-w-xs sm:max-w-md mx-auto">
              {status === AnalysisStatus.FETCHING_GITHUB 
                ? 'Connecting to GitHub and reading repository metadata.' 
                : 'Evaluating architecture, code quality, and engineering patterns.'}
            </p>
          </div>
        )}

        {/* ERROR STATE */}
        {status === AnalysisStatus.ERROR && (
          <div className="mt-12 sm:mt-20 w-full max-w-md mx-auto text-center p-8 border border-red-500/20 bg-red-900/10 rounded-3xl backdrop-blur-sm">
            <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Analysis Failed</h3>
            <p className="text-gray-300 mb-8 leading-relaxed">{errorMsg}</p>
            <button 
              onClick={handleReset}
              className="w-full sm:w-auto px-8 py-3 bg-white text-gray-900 font-bold rounded-xl hover:bg-gray-200 transition shadow-lg shadow-white/5"
            >
              Try Again
            </button>
          </div>
        )}

        {/* RESULTS STATE */}
        {status === AnalysisStatus.COMPLETE && result && repoContext && (
          <AnalysisResult 
            result={result} 
            repoDetails={repoContext.details}
            onReset={handleReset} 
          />
        )}

      </main>

      <footer className="py-8 text-center text-gray-600 text-sm border-t border-white/5 bg-gray-950">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} GitGrade.</p>
          <p className="flex items-center gap-2">
            Built with 
            <span className="text-blue-500">React</span> & 
            <span className="text-purple-500">Gemini</span>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;