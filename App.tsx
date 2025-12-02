import React, { useState, useRef } from 'react';
import { Sparkles, FileText, Eraser, Upload, AlertCircle } from 'lucide-react';
import { summarizeText } from './services/geminiService';
import { AppState, SummaryLength, Tone, SummaryResult } from './types';
import { Button } from './components/Button';
import { OptionSelector } from './components/OptionSelector';
import { SummaryCard } from './components/SummaryCard';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    inputText: '',
    isLoading: false,
    result: null,
    error: null,
    config: {
      length: SummaryLength.THREE_SENTENCES,
      tone: Tone.PROFESSIONAL,
    },
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSummarize = async () => {
    if (!state.inputText.trim()) return;

    setState((prev) => ({ ...prev, isLoading: true, error: null, result: null }));

    try {
      const result = await summarizeText(
        state.inputText,
        state.config.length,
        state.config.tone
      );
      setState((prev) => ({ ...prev, isLoading: false, result }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '发生意外错误';
      setState((prev) => ({ ...prev, isLoading: false, error: errorMessage }));
    }
  };

  const handleClear = () => {
    setState((prev) => ({ ...prev, inputText: '', result: null, error: null }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type === 'text/plain') {
        const reader = new FileReader();
        reader.onload = (e) => {
          const text = e.target?.result as string;
          setState((prev) => ({ ...prev, inputText: text, error: null }));
        };
        reader.readAsText(file);
      } else {
        setState((prev) => ({ ...prev, error: '目前仅支持 .txt 文件。' }));
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Background Decor */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl mix-blend-multiply animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl mix-blend-multiply animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Header */}
        <header className="mb-12 text-center space-y-4">
          <div className="inline-flex items-center justify-center p-3 bg-white rounded-2xl shadow-lg shadow-indigo-100 mb-4">
            <Sparkles className="w-8 h-8 text-indigo-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
            Gemini <span className="text-indigo-600">文章摘要助手</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            几秒钟内将长篇文章转化为清晰、结构化的见解。AI 助你少读多得。
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Input Section */}
          <div className={`col-span-1 lg:col-span-${state.result ? '5' : '12'} transition-all duration-500 ease-in-out`}>
             <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 space-y-6">
                
                {/* Configuration */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <OptionSelector 
                    label="摘要长度" 
                    options={Object.values(SummaryLength)} 
                    value={state.config.length}
                    onChange={(val) => setState(prev => ({...prev, config: {...prev.config, length: val}}))}
                  />
                  <OptionSelector 
                    label="语气风格" 
                    options={Object.values(Tone)} 
                    value={state.config.tone}
                    onChange={(val) => setState(prev => ({...prev, config: {...prev.config, tone: val}}))}
                  />
                </div>

                {/* Text Area */}
                <div className="relative group">
                  <textarea
                    value={state.inputText}
                    onChange={(e) => setState(prev => ({ ...prev, inputText: e.target.value }))}
                    placeholder="请在这里粘贴你的文章，或者输入一些内容..."
                    className="w-full h-80 p-4 rounded-xl border-2 border-gray-100 bg-gray-50 focus:bg-white focus:border-indigo-500 focus:ring-0 resize-none transition-all duration-200 text-base leading-relaxed placeholder:text-gray-400"
                  />
                  {state.inputText && (
                    <div className="absolute bottom-4 right-4 text-xs text-gray-400 bg-white/80 px-2 py-1 rounded-md backdrop-blur-sm">
                      {state.inputText.length} 字
                    </div>
                  )}
                </div>

                {/* Action Bar */}
                <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                  <div className="flex gap-2 w-full sm:w-auto">
                    <input
                      type="file"
                      ref={fileInputRef}
                      className="hidden"
                      accept=".txt"
                      onChange={handleFileUpload}
                    />
                    <Button 
                      variant="secondary" 
                      onClick={() => fileInputRef.current?.click()}
                      className="flex-1 sm:flex-none"
                      icon={<Upload size={18} />}
                      disabled={state.isLoading}
                    >
                      导入 .txt
                    </Button>
                    <Button 
                      variant="ghost" 
                      onClick={handleClear}
                      disabled={!state.inputText || state.isLoading}
                      className="flex-1 sm:flex-none"
                      icon={<Eraser size={18} />}
                    >
                      清空
                    </Button>
                  </div>
                  
                  <Button 
                    onClick={handleSummarize} 
                    isLoading={state.isLoading}
                    disabled={!state.inputText.trim()}
                    className="w-full sm:w-auto min-w-[140px]"
                    icon={<FileText size={18} />}
                  >
                    生成摘要
                  </Button>
                </div>

                {/* Error Message */}
                {state.error && (
                  <div className="flex items-center gap-3 p-4 bg-red-50 text-red-700 rounded-xl border border-red-100 animate-fade-in">
                    <AlertCircle size={20} className="flex-shrink-0" />
                    <p className="text-sm font-medium">{state.error}</p>
                  </div>
                )}
             </div>
          </div>

          {/* Result Section */}
          {state.result && (
            <div className="col-span-1 lg:col-span-7 transition-all duration-500 ease-in-out">
              <SummaryCard result={state.result} />
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;