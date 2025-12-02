import React from 'react';
import { SummaryResult } from '../types';
import { Copy, Check, Tag, Info, List, Quote } from 'lucide-react';

interface SummaryCardProps {
  result: SummaryResult;
}

export const SummaryCard: React.FC<SummaryCardProps> = ({ result }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    const textToCopy = `${result.title}\n\n${result.summary}\n\n核心要点:\n${result.keyPoints.map(p => `- ${p}`).join('\n')}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden animate-fade-in-up">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 border-b border-indigo-100/50">
        <div className="flex justify-between items-start gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                result.sentiment.includes('积极') || result.sentiment.includes('Positive') ? 'bg-green-100 text-green-800' :
                result.sentiment.includes('消极') || result.sentiment.includes('Negative') || result.sentiment.includes('批判') ? 'bg-red-100 text-red-800' :
                'bg-blue-100 text-blue-800'
              }`}>
                {result.sentiment}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 leading-tight">{result.title}</h2>
          </div>
          <button
            onClick={handleCopy}
            className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-white rounded-full transition-all"
            title="复制到剪贴板"
          >
            {copied ? <Check size={20} /> : <Copy size={20} />}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-8">
        {/* Main Summary */}
        <div className="prose prose-indigo max-w-none">
          <div className="flex items-center gap-2 mb-3 text-indigo-600 font-semibold">
            <Quote size={18} />
            <h3>文章摘要</h3>
          </div>
          <p className="text-gray-700 leading-relaxed text-lg">{result.summary}</p>
        </div>

        {/* Key Points */}
        <div className="bg-gray-50 rounded-xl p-5 border border-gray-200/60">
           <div className="flex items-center gap-2 mb-3 text-indigo-600 font-semibold">
            <List size={18} />
            <h3>核心要点</h3>
          </div>
          <ul className="space-y-3">
            {result.keyPoints.map((point, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500" />
                <span className="text-gray-700">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tags */}
        <div className="pt-4 border-t border-gray-100">
           <div className="flex flex-wrap gap-2">
             <div className="flex items-center gap-1 text-gray-400 mr-2">
               <Tag size={16} />
             </div>
            {result.tags.map((tag, index) => (
              <span 
                key={index} 
                className="inline-flex items-center px-3 py-1 rounded-lg text-sm bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};