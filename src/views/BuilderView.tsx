import { useState, KeyboardEvent } from 'react';
import { BrainCircuit, Send, Sparkles, FileText, PlusCircle, Loader2 } from 'lucide-react';
import { generateQuestion, GeneratedQuestion } from '../lib/gemini';

type Message = {
  id: string;
  role: 'user' | 'ai';
  content: string;
  questionData?: GeneratedQuestion;
};

export default function BuilderView() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'ai',
      content: 'Hello! I am your Design Assistant. What kind of question would you like to generate for your assessment?',
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [assessmentTitle, setAssessmentTitle] = useState('Cell Biology & Metabolism Unit Test');
  const [draftQuestions, setDraftQuestions] = useState<GeneratedQuestion[]>([]);

  const handleSend = async () => {
    if (!inputValue.trim() || isGenerating) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: inputValue };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsGenerating(true);

    const generatedQ = await generateQuestion(inputValue);
    
    if (generatedQ) {
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: 'Here is a draft suggestion based on your request:',
        questionData: generatedQ
      };
      setMessages(prev => [...prev, aiMsg]);
    } else {
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: 'Sorry, I encountered an error generating the question. Please try again or check your API key.',
      };
      setMessages(prev => [...prev, errorMsg]);
    }
    
    setIsGenerating(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const addToDraft = (q: GeneratedQuestion) => {
    setDraftQuestions(prev => [...prev, q]);
  };

  return (
    <div className="flex h-full bg-surface">
      {/* Left: AI Chat Interface */}
      <div className="w-[450px] flex flex-col bg-surface-low border-r border-outline-variant/20">
        <div className="p-6 border-b border-outline-variant/10 flex items-center gap-3 bg-surface-lowest/50">
          <div className="w-8 h-8 rounded-md bg-tertiary flex items-center justify-center text-white">
            <BrainCircuit size={18} />
          </div>
          <h2 className="font-display font-bold text-on-surface">Design Assistant</h2>
          <span className="ml-auto px-2 py-1 bg-tertiary/10 text-tertiary text-[10px] font-bold rounded uppercase tracking-tighter">AI Online</span>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'user' ? (
                <div className="max-w-[85%] gradient-primary text-white p-4 rounded-xl rounded-tr-none shadow-sm text-sm leading-relaxed">
                  {msg.content}
                </div>
              ) : (
                <div className="max-w-[90%] space-y-3">
                  {msg.content && (
                    <div className="text-sm text-on-surface-variant bg-surface-lowest p-3 rounded-lg rounded-tl-none border border-surface-low">
                      {msg.content}
                    </div>
                  )}
                  {msg.questionData && (
                    <div className="glass-panel p-5 rounded-xl rounded-tl-none cloud-shadow border border-white/40">
                      <p className="text-xs font-bold text-tertiary mb-3 flex items-center gap-1 uppercase tracking-widest">
                        <Sparkles size={14} /> Draft Suggestion
                      </p>
                      <div className="p-4 bg-surface-lowest rounded-lg border border-surface-low">
                        <p className="text-sm font-semibold text-on-surface leading-snug mb-3">
                          {msg.questionData.question}
                        </p>
                        <ul className="space-y-2 text-xs text-on-surface-variant">
                          {msg.questionData.options.map((opt, i) => (
                            <li key={i} className={`flex gap-2 ${i === msg.questionData?.correctAnswerIndex ? 'text-secondary font-bold bg-secondary/10 p-1 rounded' : ''}`}>
                              <span className="font-bold">{String.fromCharCode(65 + i)})</span> {opt}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-4 flex gap-2">
                        <button 
                          onClick={() => msg.questionData && addToDraft(msg.questionData)}
                          className="flex-1 py-2 px-3 gradient-primary text-white rounded-md text-xs font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-1"
                        >
                          <PlusCircle size={14} /> Add to Draft
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
          {isGenerating && (
            <div className="flex justify-start">
              <div className="bg-surface-lowest p-3 rounded-lg rounded-tl-none border border-surface-low flex items-center gap-2 text-sm text-on-surface-variant">
                <Loader2 size={16} className="animate-spin text-tertiary" /> Generating...
              </div>
            </div>
          )}
        </div>

        <div className="p-6 bg-surface-lowest border-t border-outline-variant/10">
          <div className="relative">
            <textarea 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full bg-surface-low border-none rounded-xl p-4 pr-12 text-sm focus:ring-2 focus:ring-primary/20 min-h-[100px] resize-none outline-none text-on-surface"
              placeholder="Type a request (e.g., 'Make it harder' or 'Add a diagram')..."
            ></textarea>
            <button 
              onClick={handleSend}
              disabled={!inputValue.trim() || isGenerating}
              className="absolute bottom-3 right-3 w-8 h-8 gradient-primary text-white rounded-md flex items-center justify-center hover:scale-95 transition-transform disabled:opacity-50 disabled:hover:scale-100"
            >
              <Send size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Right: Live Document Preview */}
      <div className="flex-1 overflow-y-auto p-12 bg-surface">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-on-surface-variant">
              <span>Assessments</span>
              <span>/</span>
              <span className="text-primary">New Draft</span>
            </nav>
            <button 
              onClick={() => alert('Assessment finalized and saved!')}
              className="px-6 py-2.5 gradient-primary text-white font-bold text-sm rounded-md cloud-shadow hover:opacity-90 transition-opacity"
            >
              Finalize Assessment
            </button>
          </div>

          <div className="bg-surface-lowest p-16 min-h-[800px] cloud-shadow rounded-sm relative">
            <div className="flex items-center gap-4 mb-8">
              <FileText className="text-primary/20" size={40} />
              <input 
                type="text" 
                value={assessmentTitle}
                onChange={(e) => setAssessmentTitle(e.target.value)}
                className="w-full text-4xl font-display font-black border-none focus:ring-0 p-0 text-on-surface outline-none bg-transparent"
              />
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-surface-low mb-12">
              <div>
                <label className="text-[10px] uppercase font-bold text-on-surface-variant">Course</label>
                <p className="text-sm font-medium mt-1">Biology 101 - Honors</p>
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold text-on-surface-variant">Total Points</label>
                <p className="text-sm font-medium mt-1">{draftQuestions.length * 10} Points</p>
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold text-on-surface-variant">Duration</label>
                <p className="text-sm font-medium mt-1">45 Minutes</p>
              </div>
            </div>

            <div className="p-6 bg-surface-low rounded-lg border-l-4 border-primary mb-12">
              <h3 className="text-xs font-black uppercase tracking-widest text-primary mb-2">Instructions</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Please read each question carefully before selecting your answer. For the multiple-choice section, choose the single best response. In the short answer section, show all logical steps for full credit.
              </p>
            </div>

            <div className="space-y-8">
              {draftQuestions.length === 0 ? (
                <div className="text-center py-12 border-2 border-dashed border-surface-low rounded-xl">
                  <p className="text-on-surface-variant text-sm">No questions added yet. Use the Design Assistant to generate questions.</p>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2 mb-6">
                    <h4 className="font-display font-extrabold text-xl">Section I: Multiple Choice</h4>
                    <span className="text-xs text-on-surface-variant">({draftQuestions.length * 10} Points)</span>
                  </div>

                  {draftQuestions.map((q, index) => (
                    <div key={index} className="relative pl-8 group">
                      <span className="absolute left-0 top-0 text-primary font-black text-lg">{index + 1}.</span>
                      <p className="text-lg font-medium text-on-surface leading-tight mb-4">
                        {q.question}
                      </p>
                      <div className="grid grid-cols-2 gap-4">
                        {q.options.map((opt, i) => (
                          <div key={i} className={`flex items-center gap-3 p-3 rounded-md border transition-all cursor-pointer ${i === q.correctAnswerIndex ? 'bg-secondary/5 border-secondary/30' : 'hover:bg-surface-low border-transparent hover:border-outline-variant/20'}`}>
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${i === q.correctAnswerIndex ? 'border-secondary bg-secondary text-white' : 'border-outline-variant/50'}`}>
                              {i === q.correctAnswerIndex && <div className="w-2 h-2 bg-white rounded-full"></div>}
                            </div>
                            <span className="text-sm text-on-surface-variant">{opt}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
