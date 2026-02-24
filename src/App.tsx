import { useState } from 'react';
import './index.css';

interface Flashcard {
  id: number;
  title: string;
  setup: 'breakout' | 'ep' | 'parabolic' | 'mean-reversion';
  description: string;
  keyTraits: string[];
  entryRules: string[];
  stopRules: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

const flashcards: Flashcard[] = [
  {
    id: 1,
    title: "Clean Breakout Setup",
    setup: "breakout",
    description: "Stock up 50% in 6 weeks, now consolidating for 3 weeks with tight range near highs.",
    keyTraits: ["30-100%+ prior move", "2-8 week consolidation", "Tight range, declining volume", "Surfing 10/20 MA"],
    entryRules: ["Break above consolidation high", "Volume ≥ 1.5x average", "Close in upper range"],
    stopRules: ["Below low of breakout day", "Must be within 1x ADR"],
    difficulty: "beginner"
  },
  {
    id: 2,
    title: "Earnings Gap Momentum",
    setup: "ep",
    description: "Small-cap biotech gaps 15% on FDA approval with 5x average volume in first 10 minutes.",
    keyTraits: ["Gap ≥ 10% on catalyst", "Massive volume surge", "Institutional re-rating", "Story change"],
    entryRules: ["Wait for 1-min OR candle", "Buy above OR high", "Confirm accelerating volume"],
    stopRules: ["Low of the day", "True EP doesn't revisit LOD"],
    difficulty: "intermediate"
  },
  {
    id: 3,
    title: "Parabolic Exhaustion",
    setup: "parabolic",
    description: "Meme stock up 300% in 5 days, 8 consecutive green candles, volume climax yesterday.",
    keyTraits: ["200-1000%+ in days/weeks", "3-5+ consecutive up days", "Massively extended from MAs", "Volume climax"],
    entryRules: ["Break below OR low", "VWAP rejection", "First red 5-min candle"],
    stopRules: ["Above high of day", "Within 1x ATR — parabolic squeezes violently"],
    difficulty: "advanced"
  },
  {
    id: 4,
    title: "Capitulation Bounce",
    setup: "mean-reversion",
    description: "Former leader down 60% in 2 months, massive volume flush yesterday, reclaiming VWAP today.",
    keyTraits: ["Down 40-70%+", "Sharp decline", "Capitulation volume", "Large range, liquid"],
    entryRules: ["Reclaim VWAP", "Break OR high", "First green candle at lows"],
    stopRules: ["Below low of reversal day", "Within 1x ATR"],
    difficulty: "intermediate"
  },
  {
    id: 5,
    title: "Multi-Timeframe Leader",
    setup: "breakout",
    description: "Semiconductor name in top 2% of 1-month, 3-month, and 6-month performance. 4-week tight base.",
    keyTraits: ["Top 2% in 3+ timeframes", "Theme leader", "Multi-month base", "Strong RS"],
    entryRules: ["Break above base high", "Volume expansion", "Theme confirmation"],
    stopRules: ["Below breakout day low", "Tight stop due to quality"],
    difficulty: "beginner"
  },
  {
    id: 6,
    title: "Neglected Gem EP",
    setup: "ep",
    description: "Industrial name no one follows gaps 12% on earnings beat. No analyst coverage. Volume explodes.",
    keyTraits: ["Under-followed name", "Surprise earnings beat", "No run-up before gap", "Institutional accumulation"],
    entryRules: ["Opening range breakout", "Volume confirms", "Hold above VWAP"],
    stopRules: ["LOD or 1.5x ADR max", "Reduce size if wide"],
    difficulty: "intermediate"
  },
  {
    id: 7,
    title: "Late-Stage Parabolic",
    setup: "parabolic",
    description: "AI theme stock up 150% in 3 weeks. Daily candles getting larger. Retail FOMO at maximum.",
    keyTraits: ["Late-stage acceleration", "Candle range expanding", "Euphoric sentiment", "Extended 50%+ from 10MA"],
    entryRules: ["Failed breakout of prior high", "VWAP rejection", "RS vs peers breaks down"],
    stopRules: ["HOD + buffer", "Use 1/3 position initially"],
    difficulty: "advanced"
  },
  {
    id: 8,
    title: "Oversold Bounce Setup",
    setup: "mean-reversion",
    description: "Retail stock down 45% in 6 weeks on guidance cut. Today bouncing off multi-year support.",
    keyTraits: ["Extreme oversold", "Technical support level", "High liquid volume", "News exhaustion"],
    entryRules: ["Support hold with volume", "Reclaim 10MA", "First close above 3-day high"],
    stopRules: ["Below support low", "Tight risk due to counter-trend"],
    difficulty: "intermediate"
  }
];

const setupLabels = {
  breakout: { label: 'Breakout', color: 'text-emerald-400', bg: 'bg-emerald-500/20', border: 'border-emerald-500' },
  ep: { label: 'Episodic Pivot', color: 'text-blue-400', bg: 'bg-blue-500/20', border: 'border-blue-500' },
  parabolic: { label: 'Parabolic Short', color: 'text-rose-400', bg: 'bg-rose-500/20', border: 'border-rose-500' },
  'mean-reversion': { label: 'Mean Reversion', color: 'text-amber-400', bg: 'bg-amber-500/20', border: 'border-amber-500' }
};

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [streak, setStreak] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);

  const currentCard = flashcards[currentIndex];

  const handleAnswer = (answer: string) => {
    if (showResult) return;
    
    setSelectedAnswer(answer);
    setShowResult(true);
    setIsFlipped(true);
    
    const isCorrect = answer === currentCard.setup;
    setScore(prev => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1
    }));
    setStreak(isCorrect ? streak + 1 : 0);
  };

  const nextCard = () => {
    setCompleted(prev => [...prev, currentCard.id]);
    setIsFlipped(false);
    setShowResult(false);
    setSelectedAnswer(null);
    
    // Get next random card not in completed
    const remaining = flashcards.filter(c => !completed.includes(c.id) && c.id !== currentCard.id);
    if (remaining.length > 0) {
      const next = remaining[Math.floor(Math.random() * remaining.length)];
      setCurrentIndex(flashcards.findIndex(c => c.id === next.id));
    } else {
      // Reset completed and pick random
      setCompleted([]);
      const nextIndex = Math.floor(Math.random() * flashcards.length);
      setCurrentIndex(nextIndex);
    }
  };

  const progressPercent = ((completed.length % flashcards.length) / flashcards.length) * 100;

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 py-6">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-2">
          QullaCards
        </h1>
        <p className="text-gray-400 text-sm">Master the 4 Setups • Qullamaggie Method</p>
      </div>

      {/* Stats Bar */}
      <div className="flex justify-between items-center mb-6 bg-gray-900 rounded-xl p-4 border border-gray-800">
        <div className="text-center">
          <div className="text-2xl font-bold text-emerald-400">{score.correct}</div>
          <div className="text-xs text-gray-500 uppercase tracking-wide">Correct</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-indigo-400">{score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0}%</div>
          <div className="text-xs text-gray-500 uppercase tracking-wide">Accuracy</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-amber-400">{streak}</div>
          <div className="text-xs text-gray-500 uppercase tracking-wide">Streak</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-xs text-gray-500 mb-2">
          <span>Session Progress</span>
          <span>{completed.length % flashcards.length} / {flashcards.length}</span>
        </div>
        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Flashcard */}
      <div className="card-container mb-6" style={{ perspective: '1000px' }}>
        <div 
          className={`card-inner relative w-full transition-transform duration-600 ${isFlipped ? 'card-flipped' : ''}`}
          style={{ transformStyle: 'preserve-3d', minHeight: '380px' }}
        >
          {/* Front of Card */}
          <div 
            className="card-front absolute inset-0 bg-gray-900 rounded-2xl p-6 border border-gray-800 shadow-xl"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div className="flex items-center justify-between mb-4">
              <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                currentCard.difficulty === 'beginner' ? 'bg-emerald-500/20 text-emerald-400' :
                currentCard.difficulty === 'intermediate' ? 'bg-amber-500/20 text-amber-400' :
                'bg-rose-500/20 text-rose-400'
              }`}>
                {currentCard.difficulty.charAt(0).toUpperCase() + currentCard.difficulty.slice(1)}
              </span>
              <span className="text-gray-500 text-sm">Card {currentIndex + 1}</span>
            </div>
            
            <h2 className="text-xl font-bold mb-4 text-white">{currentCard.title}</h2>
            
            <div className="bg-gray-800/50 rounded-lg p-4 mb-4 border-l-4 border-indigo-500">
              <p className="text-gray-300 leading-relaxed">{currentCard.description}</p>
            </div>

            <div className="space-y-3">
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Key Traits</h3>
                <ul className="space-y-1">
                  {currentCard.keyTraits.map((trait, i) => (
                    <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                      <span className="text-indigo-400 mt-1">•</span>
                      {trait}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="text-center text-gray-500 text-sm mt-6">Which setup is this?</p>
          </div>

          {/* Back of Card */}
          <div 
            className="card-back absolute inset-0 bg-gray-900 rounded-2xl p-6 border border-gray-800 shadow-xl"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <div className={`mb-4 p-4 rounded-lg border ${setupLabels[currentCard.setup].border} ${setupLabels[currentCard.setup].bg}`}>
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Correct Answer</div>
              <div className={`text-2xl font-bold ${setupLabels[currentCard.setup].color}`}>
                {setupLabels[currentCard.setup].label}
              </div>
            </div>

            {selectedAnswer !== currentCard.setup && (
              <div className="mb-4 p-3 bg-rose-500/10 border border-rose-500/30 rounded-lg">
                <div className="text-xs text-rose-400 mb-1">You selected</div>
                <div className="text-lg font-semibold text-rose-300">
                  {setupLabels[selectedAnswer as keyof typeof setupLabels]?.label || selectedAnswer}
                </div>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <h3 className="text-xs font-semibold text-emerald-400 uppercase tracking-wide mb-2">Entry Rules</h3>
                <ul className="space-y-1">
                  {currentCard.entryRules.map((rule, i) => (
                    <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                      <span className="text-emerald-500 mt-1">→</span>
                      {rule}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-rose-400 uppercase tracking-wide mb-2">Stop Rules</h3>
                <ul className="space-y-1">
                  {currentCard.stopRules.map((rule, i) => (
                    <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                      <span className="text-rose-500 mt-1">×</span>
                      {rule}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Answer Buttons */}
      {!showResult ? (
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => handleAnswer('breakout')}
            className="btn-secondary text-sm py-4"
          >
            <span className="block text-emerald-400 font-bold mb-1">Breakout</span>
            <span className="text-xs text-gray-500">Setup 1</span>
          </button>
          <button 
            onClick={() => handleAnswer('ep')}
            className="btn-secondary text-sm py-4"
          >
            <span className="block text-blue-400 font-bold mb-1">Episodic Pivot</span>
            <span className="text-xs text-gray-500">Setup 2</span>
          </button>
          <button 
            onClick={() => handleAnswer('parabolic')}
            className="btn-secondary text-sm py-4"
          >
            <span className="block text-rose-400 font-bold mb-1">Parabolic Short</span>
            <span className="text-xs text-gray-500">Setup 3</span>
          </button>
          <button 
            onClick={() => handleAnswer('mean-reversion')}
            className="btn-secondary text-sm py-4"
          >
            <span className="block text-amber-400 font-bold mb-1">Mean Reversion</span>
            <span className="text-xs text-gray-500">Setup 4</span>
          </button>
        </div>
      ) : (
        <button 
          onClick={nextCard}
          className="w-full btn-primary text-lg py-4 animate-fade-in"
        >
          {selectedAnswer === currentCard.setup ? '✓ Correct — Next Card →' : '✗ Review & Continue →'}
        </button>
      )}

      {/* Setup Legend */}
      <div className="mt-8 pt-6 border-t border-gray-800">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-4 text-center">Setup Reference</h3>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded bg-emerald-500"></span>
            <span className="text-gray-400">Breakout — Long</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded bg-blue-500"></span>
            <span className="text-gray-400">EP — Long</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded bg-rose-500"></span>
            <span className="text-gray-400">Parabolic — Short</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded bg-amber-500"></span>
            <span className="text-gray-400">Mean Rev — Long</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center mt-8 text-xs text-gray-600">
        QullaCards v1.0 • Pattern Recognition Trainer
      </div>
    </div>
  );
}

export default App;
