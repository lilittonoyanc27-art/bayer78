import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  HelpCircle, 
  CheckCircle2, 
  XCircle, 
  Volume2, 
  VolumeX, 
  Award, 
  ChevronRight, 
  Clock, 
  User, 
  ArrowRight,
  Info,
  Languages,
  BookOpen
} from 'lucide-react';
import { rawQuestions, Question, Option } from './questions';

// Pasapalabra standard letters (25 letters)
const PASAPALABRA_LETTERS = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'L', 'M', 'N', 'Ñ', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'X', 'Y', 'Z'
];

type AnswerStatus = 'unanswered' | 'correct' | 'incorrect' | 'skipped';

interface PlayerState {
  name: string;
  avatar: string;
  questions: Question[];
  answers: Record<string, AnswerStatus>; // maps letter to AnswerStatus
  selectedAnswers: Record<string, string | null>; // maps letter to option id ('a','b','c','d') or null
  timeLeft: number; // in seconds
  completed: boolean;
}

// Browser Sound Effects using Web Audio API
const playSound = (type: 'correct' | 'incorrect' | 'pasapalabra' | 'tick' | 'victory' | 'click', isMuted: boolean) => {
  if (isMuted) return;
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    const now = audioCtx.currentTime;
    
    if (type === 'correct') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.1); // E5
      gainNode.gain.setValueAtTime(0.1, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.3);
    } else if (type === 'incorrect') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(90, now + 0.4);
      gainNode.gain.setValueAtTime(0.12, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc.start(now);
      osc.stop(now + 0.4);
    } else if (type === 'pasapalabra') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(329.63, now); // E4
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.25); // A4
      gainNode.gain.setValueAtTime(0.08, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    } else if (type === 'tick') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1000, now);
      gainNode.gain.setValueAtTime(0.02, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, now);
      gainNode.gain.setValueAtTime(0.03, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
    } else if (type === 'victory') {
      const notes = [261.63, 329.63, 392.00, 523.25, 659.25]; // C4, E4, G4, C5, E5
      notes.forEach((freq, idx) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.connect(g);
        g.connect(audioCtx.destination);
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, now + idx * 0.1);
        g.gain.setValueAtTime(0.08, now + idx * 0.1);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.4);
        o.start(now + idx * 0.1);
        o.stop(now + idx * 0.1 + 0.4);
      });
    }
  } catch (e) {
    console.warn("Audio feedback error:", e);
  }
};

export default function App() {
  // Game Configuration States
  const [testMode, setTestMode] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  
  // Game Engine States
  const [gameStarted, setGameStarted] = useState<boolean>(false);
  const [activePlayer, setActivePlayer] = useState<'gor' | 'gayane'>('gor');
  const [isTimerActive, setIsTimerActive] = useState<boolean>(false);
  
  // Player state stores
  const [gorState, setGorState] = useState<PlayerState | null>(null);
  const [gayaneState, setGayaneState] = useState<PlayerState | null>(null);
  
  // Current playing letter index (0 - 24)
  const [currentLetterIndex, setCurrentLetterIndex] = useState<number>(0);
  
  // Selected option for the current question
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  
  // Translation reveal states
  const [revealQuestionTrans, setRevealQuestionTrans] = useState<boolean>(false);
  const [revealOptionTrans, setRevealOptionTrans] = useState<Record<string, boolean>>({});

  // Help Modal State
  const [showHelp, setShowHelp] = useState<boolean>(false);

  // Reference for interval timer
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Initializing state for player
  const initPlayer = (name: string, avatar: string, pool: Question[], duration: number): PlayerState => {
    // Shuffle and pick 25 questions
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const selectedQuestions = shuffled.slice(0, 25);
    
    const initialAnswers: Record<string, AnswerStatus> = {};
    const initialSelectedAnswers: Record<string, string | null> = {};
    
    PASAPALABRA_LETTERS.forEach((letter) => {
      initialAnswers[letter] = 'unanswered';
      initialSelectedAnswers[letter] = null;
    });

    return {
      name,
      avatar,
      questions: selectedQuestions,
      answers: initialAnswers,
      selectedAnswers: initialSelectedAnswers,
      timeLeft: duration,
      completed: false
    };
  };

  // Start or reset the entire game
  const handleStartGame = () => {
    playSound('victory', isMuted);
    const duration = testMode ? 60 : 900; // 15 mins (900s) or 1 min (60s) for test
    
    // Distribute distinct questions from our pool of rawQuestions
    const shuffledPool = [...rawQuestions].sort(() => Math.random() - 0.5);
    const gorPool = shuffledPool.slice(0, 25);
    const gayanePool = shuffledPool.slice(25, 50);

    setGorState(initPlayer('Գոռ (Gor)', '🎒', gorPool, duration));
    setGayaneState(initPlayer('Գայանե (Gayane)', '🧠', gayanePool, duration));
    
    setActivePlayer('gor');
    setCurrentLetterIndex(0);
    setSelectedOptionId(null);
    setRevealQuestionTrans(false);
    setRevealOptionTrans({});
    setGameStarted(true);
    setIsTimerActive(false);
  };

  // Stop active timers on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Main countdown timer interval handler
  useEffect(() => {
    if (isTimerActive && gameStarted) {
      timerRef.current = setInterval(() => {
        // Tick sound
        playSound('tick', isMuted);
        
        if (activePlayer === 'gor' && gorState) {
          setGorState(prev => {
            if (!prev) return null;
            if (prev.timeLeft <= 1) {
              clearInterval(timerRef.current!);
              setIsTimerActive(false);
              playSound('incorrect', isMuted);
              return { ...prev, timeLeft: 0, completed: true };
            }
            return { ...prev, timeLeft: prev.timeLeft - 1 };
          });
        } else if (activePlayer === 'gayane' && gayaneState) {
          setGayaneState(prev => {
            if (!prev) return null;
            if (prev.timeLeft <= 1) {
              clearInterval(timerRef.current!);
              setIsTimerActive(false);
              playSound('incorrect', isMuted);
              return { ...prev, timeLeft: 0, completed: true };
            }
            return { ...prev, timeLeft: prev.timeLeft - 1 };
          });
        }
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTimerActive, activePlayer, gameStarted, isMuted]);

  // Monitor turn transitions when time runs out or player completes all questions
  useEffect(() => {
    if (gorState && activePlayer === 'gor' && (gorState.timeLeft === 0 || gorState.completed)) {
      setIsTimerActive(false);
      // Auto switch to Gayane after 2 seconds
      const timeout = setTimeout(() => {
        setActivePlayer('gayane');
        setCurrentLetterIndex(0);
        setSelectedOptionId(null);
        setRevealQuestionTrans(false);
        setRevealOptionTrans({});
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [gorState, activePlayer]);

  // Retrieve current active state elements based on active player
  const getActiveState = () => {
    const isGor = activePlayer === 'gor';
    const state = isGor ? gorState : gayaneState;
    const setState = isGor ? setGorState : setGayaneState;
    return { isGor, state, setState };
  };

  const { state: activeState, setState: setActiveState } = getActiveState();

  // Find the next unanswered/skipped letter index starting from a given index
  const findNextLetterIndex = (startIndex: number, playerAnswers: Record<string, AnswerStatus>): number => {
    for (let i = 1; i <= 25; i++) {
      const idx = (startIndex + i) % 25;
      const letter = PASAPALABRA_LETTERS[idx];
      if (playerAnswers[letter] === 'unanswered' || playerAnswers[letter] === 'skipped') {
        return idx;
      }
    }
    return -1; // No remaining letters
  };

  // Action: Answer Confirm
  const handleConfirmAnswer = () => {
    if (!activeState || !selectedOptionId) return;

    // Start timer on first interaction if not already running
    if (!isTimerActive) {
      setIsTimerActive(true);
    }

    const currentLetter = PASAPALABRA_LETTERS[currentLetterIndex];
    const currentQuestion = activeState.questions[currentLetterIndex];
    const isCorrect = selectedOptionId === currentQuestion.correctOption;

    // Play feedback sound
    playSound(isCorrect ? 'correct' : 'incorrect', isMuted);

    // Update player answers
    const updatedAnswers = { ...activeState.answers, [currentLetter]: isCorrect ? 'correct' : 'incorrect' };
    const updatedSelected = { ...activeState.selectedAnswers, [currentLetter]: selectedOptionId };

    // Check if player has answered all questions
    const hasUnansweredOrSkipped = Object.keys(updatedAnswers).some(
      l => updatedAnswers[l] === 'unanswered' || updatedAnswers[l] === 'skipped'
    );

    setActiveState(prev => {
      if (!prev) return null;
      return {
        ...prev,
        answers: updatedAnswers,
        selectedAnswers: updatedSelected,
        completed: !hasUnansweredOrSkipped
      };
    });

    // Reset UI states for next card
    setSelectedOptionId(null);
    setRevealQuestionTrans(false);
    setRevealOptionTrans({});

    // Jump to next index
    if (hasUnansweredOrSkipped) {
      const nextIdx = findNextLetterIndex(currentLetterIndex, updatedAnswers);
      if (nextIdx !== -1) {
        setCurrentLetterIndex(nextIdx);
      }
    } else {
      // Completed!
      playSound('victory', isMuted);
      setIsTimerActive(false);
    }
  };

  // Action: Pasapalabra (Skip)
  const handlePasapalabra = () => {
    if (!activeState) return;
    playSound('pasapalabra', isMuted);

    // Start timer on first interaction if not already running
    if (!isTimerActive) {
      setIsTimerActive(true);
    }

    const currentLetter = PASAPALABRA_LETTERS[currentLetterIndex];
    const updatedAnswers = { ...activeState.answers, [currentLetter]: 'skipped' };

    setActiveState(prev => {
      if (!prev) return null;
      return {
        ...prev,
        answers: updatedAnswers
      };
    });

    setSelectedOptionId(null);
    setRevealQuestionTrans(false);
    setRevealOptionTrans({});

    const nextIdx = findNextLetterIndex(currentLetterIndex, updatedAnswers);
    if (nextIdx !== -1) {
      setCurrentLetterIndex(nextIdx);
    }
  };

  // Helper formatting for timer mm:ss
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Reveal toggle for question translation
  const toggleQuestionTranslation = () => {
    playSound('click', isMuted);
    setRevealQuestionTrans(!revealQuestionTrans);
  };

  // Reveal toggle for individual option translation
  const toggleOptionTranslation = (optionId: string) => {
    playSound('click', isMuted);
    setRevealOptionTrans(prev => ({
      ...prev,
      [optionId]: !prev[optionId]
    }));
  };

  // Switch player manually (in case they want to trade off or review)
  const handleManualPlayerSwitch = (player: 'gor' | 'gayane') => {
    playSound('click', isMuted);
    setActivePlayer(player);
    setCurrentLetterIndex(0);
    setSelectedOptionId(null);
    setRevealQuestionTrans(false);
    setRevealOptionTrans({});
    setIsTimerActive(false);
  };

  // Calculate scores helper
  const getPlayerScoreStats = (state: PlayerState | null) => {
    if (!state) return { correct: 0, incorrect: 0, skipped: 0, unanswered: 25 };
    const values = Object.values(state.answers);
    const correct = values.filter(v => v === 'correct').length;
    const incorrect = values.filter(v => v === 'incorrect').length;
    const skipped = values.filter(v => v === 'skipped').length;
    const unanswered = values.filter(v => v === 'unanswered').length;
    return { correct, incorrect, skipped, unanswered };
  };

  const gorStats = getPlayerScoreStats(gorState);
  const gayaneStats = getPlayerScoreStats(gayaneState);

  // Check if both players have finished their turn
  const isGameOver = 
    gameStarted && 
    gorState && 
    gayaneState && 
    (gorState.completed || gorState.timeLeft === 0) && 
    (gayaneState.completed || gayaneState.timeLeft === 0);

  // Active question card helper
  const activeQuestion = activeState?.questions[currentLetterIndex];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col items-center justify-between p-4 selection:bg-blue-500/30 selection:text-white overflow-x-hidden relative">
      
      {/* Decorative background glow spots for depth */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-pink-600/10 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Dynamic inline styles for premium glowing effects and circular positioning */}
      <style>{`
        .glass-card {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 24px;
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.4);
        }
        .rosco-shadow {
          filter: drop-shadow(0 0 25px rgba(59, 130, 246, 0.25));
        }
        .text-neon-gold {
          text-shadow: 0 0 12px rgba(245, 158, 11, 0.4), 0 0 2px rgba(245, 158, 11, 0.8);
        }
        .text-neon-blue {
          text-shadow: 0 0 10px rgba(59, 130, 246, 0.6);
        }
        .glow-btn-green {
          box-shadow: 0 0 15px rgba(34, 197, 94, 0.3);
        }
        .glow-btn-yellow {
          box-shadow: 0 0 15px rgba(234, 179, 8, 0.3);
        }
        .3d-perspective {
          perspective: 1200px;
        }
        .3d-preserve {
          transform-style: preserve-3d;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0.5deg); }
          50% { transform: translateY(-8px) rotate(-0.5deg); }
        }
        .floating-container {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>

      {/* Header Container with Frosted Glass Player Cards */}
      <header className="w-full max-w-6xl mx-auto flex flex-col items-center gap-4 py-4 mb-4 z-20" id="header-section">
        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Player 1: Gor Card */}
          <div className={`glass-card px-6 py-4 flex flex-col items-center gap-1 border-l-4 border-blue-500 w-64 transition-all duration-300 ${
            gameStarted && !isGameOver && activePlayer !== 'gor' ? 'opacity-40 scale-95' : 'opacity-100 scale-100'
          }`}>
            <div className="text-xs uppercase tracking-widest text-blue-400 font-black flex items-center gap-1.5">
              <span>🎒 Գոռ (Gor)</span>
              {gameStarted && (
                <span className="bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded text-[9px] font-bold">
                  🟢 {gorStats.correct}
                </span>
              )}
            </div>
            <div id="gor-timer" className="text-3xl font-mono font-bold text-white tracking-tighter">
              {gorState ? formatTime(gorState.timeLeft) : (testMode ? "01:00" : "15:00")}
            </div>
            <div className="w-full h-1 bg-blue-950 rounded-full mt-2 overflow-hidden">
              <div 
                className={`h-full bg-blue-400 rounded-full transition-all duration-300 ${gameStarted && !isGameOver && activePlayer === 'gor' && isTimerActive ? 'animate-pulse' : ''}`}
                style={{ width: `${gorState ? (gorState.timeLeft / (testMode ? 60 : 900)) * 100 : 100}%` }}
              />
            </div>
          </div>

          {/* Central Logo and Subtitle */}
          <div className="flex flex-col items-center text-center">
            <div className="text-4xl md:text-5xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-white to-pink-400 tracking-tighter drop-shadow-sm select-none">
              PASAPALABRA
            </div>
            <div className="text-[10px] uppercase tracking-[0.34em] text-white/50 mt-1 font-bold">
              Tournament Edition
            </div>
          </div>

          {/* Player 2: Gayane Card */}
          <div className={`glass-card px-6 py-4 flex flex-col items-center gap-1 border-r-4 border-pink-500 w-64 transition-all duration-300 ${
            gameStarted && !isGameOver && activePlayer !== 'gayane' ? 'opacity-40 scale-95' : 'opacity-100 scale-100'
          }`}>
            <div className="text-xs uppercase tracking-widest text-pink-400 font-black flex items-center gap-1.5">
              {gameStarted && (
                <span className="bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded text-[9px] font-bold">
                  🟢 {gayaneStats.correct}
                </span>
              )}
              <span>🧠 Գայանե (Gayane)</span>
            </div>
            <div id="gayane-timer" className="text-3xl font-mono font-bold text-white tracking-tighter">
              {gayaneState ? formatTime(gayaneState.timeLeft) : (testMode ? "01:00" : "15:00")}
            </div>
            <div className="w-full h-1 bg-pink-950 rounded-full mt-2 overflow-hidden">
              <div 
                className={`h-full bg-pink-400 rounded-full transition-all duration-300 ${gameStarted && !isGameOver && activePlayer === 'gayane' && isTimerActive ? 'animate-pulse' : ''}`}
                style={{ width: `${gayaneState ? (gayaneState.timeLeft / (testMode ? 60 : 900)) * 100 : 100}%` }}
              />
            </div>
          </div>

        </div>

        {/* Global Compact Control Shelf */}
        <div className="w-full flex items-center justify-between gap-3 flex-wrap bg-white/5 border border-white/10 rounded-2xl px-4 py-2 text-xs backdrop-blur-md">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                playSound('click', isMuted);
                setTestMode(!testMode);
              }}
              disabled={gameStarted}
              className={`px-3 py-1.5 rounded-xl font-bold tracking-wide border transition-all duration-300 cursor-pointer ${
                testMode 
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 glow-btn-yellow' 
                  : 'bg-white/5 text-slate-400 border-white/5 hover:border-white/10 hover:text-white'
              }`}
              title="Sets round timers to 1 minute for quick gameplay verification"
              id="test-mode-toggle"
            >
              🔋 Փորձնական (1 րոպե)
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setIsMuted(!isMuted);
                playSound('click', !isMuted);
              }}
              className="p-2 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all cursor-pointer"
              title={isMuted ? "Unmute Sound" : "Mute Sound"}
              id="audio-toggle"
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            </button>

            <button
              onClick={() => {
                playSound('click', isMuted);
                setShowHelp(true);
              }}
              className="p-2 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all cursor-pointer"
              id="help-modal-trigger"
            >
              <HelpCircle className="w-4 h-4" />
            </button>

            <div className="h-4 w-[1px] bg-white/10" />

            <button
              onClick={handleStartGame}
              className="px-4 py-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-bold tracking-wider transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
              id="main-action-button"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{gameStarted ? "ՎԵՐՍԿՍԵԼ" : "ՍԿՍԵԼ ԽԱՂԸ"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container Area */}
      <main className="w-full max-w-6xl mx-auto flex-grow flex flex-col justify-center items-center py-2 z-10" id="main-content-area">
        
        {/* State A: Game has not started yet */}
        {!gameStarted && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-2xl glass-card p-8 text-center relative overflow-hidden"
            id="welcome-card"
          >
            {/* Background glowing sphere decoration */}
            <div className="absolute -top-24 -left-24 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="text-6xl mb-4 text-center">🏆</div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-2 font-display">
              Բարի գալուստ Pasapalabra 3D!
            </h2>
            <p className="text-slate-300 text-sm md:text-base max-w-md mx-auto mb-8 leading-relaxed">
              Մրցակցային և ուսուցողական իսպաներենի խաղ-մրցույթ հատուկ պատրաստված <strong>Գոռի</strong> և <strong>Գայանեի</strong> համար։ Յուրաքանչյուրը ունի 15 րոպե ժամանակ պատասխանելու 25 ճանապարհորդական situational հարցերի։
            </p>

            {/* Quick Rules layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 text-left text-xs md:text-sm text-slate-300">
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                <span className="font-semibold text-blue-400 block mb-1">⏱️ 15 Րոպե Փուլեր</span>
                Սկզբում պատասխանում է Գոռը (15 րոպե), այնուհետև Գայանեն (15 րոպե)։
              </div>
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                <span className="font-semibold text-amber-400 block mb-1">🇦🇲 Թարգմանություններ</span>
                Կարող եք կտտացնել ցանկացած հարցի կամ տարբերակի վրա՝ թարգմանությունը տեսնելու համար։
              </div>
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                <span className="font-semibold text-emerald-400 block mb-1">🌀 Pasapalabra</span>
                Դժվար հարցերը կարող եք բաց թողնել և վերադառնալ դրանց հաջորդ շրջանում։
              </div>
            </div>

            <button
              onClick={handleStartGame}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white rounded-2xl text-lg font-bold tracking-wider transition-all duration-300 transform hover:scale-105 shadow-xl shadow-blue-500/15 border border-white/10 cursor-pointer"
              id="start-match-button"
            >
              ՍԿՍԵԼ ՄՐՑՈՒՅԹԸ
            </button>
          </motion.div>
        )}

        {/* State B: Game Over / Results Screen */}
        {gameStarted && isGameOver && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-4xl glass-card p-6 md:p-8"
            id="game-over-panel"
          >
            {/* Header announcement */}
            <div className="text-center mb-8">
              <span className="inline-block text-5xl mb-2">🎉</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-neon-gold text-amber-400 tracking-tight font-display">
                Խաղն Ավարտվեց!
              </h2>
              <p className="text-indigo-300 mt-1 font-medium">Արդյունքների Համեմատական Տախտակ</p>
            </div>

            {/* Scores comparison grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Gor stats */}
              <div className="glass-card p-6 border-l-4 border-blue-500 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-blue-500/10 text-blue-400 px-3 py-1 text-xs font-semibold rounded-bl-xl border-l border-b border-white/5">
                  Խաղացող 1
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">🎒</span>
                  <div>
                    <h3 className="text-xl font-bold text-white font-display">Գոռ (Gor)</h3>
                    <p className="text-slate-400 text-xs font-mono">Մնացած Ժամանակ: {formatTime(gorState?.timeLeft || 0)}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs font-semibold">
                  <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 text-emerald-400">
                    <span className="block text-xl font-extrabold">{gorStats.correct}</span>
                    Ճիշտ
                  </div>
                  <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-3 text-rose-400">
                    <span className="block text-xl font-extrabold">{gorStats.incorrect}</span>
                    Սխալ
                  </div>
                  <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 text-amber-400">
                    <span className="block text-xl font-extrabold">{gorStats.skipped + gorStats.unanswered}</span>
                    Չպատասխանած
                  </div>
                </div>
              </div>

              {/* Gayane stats */}
              <div className="glass-card p-6 border-r-4 border-pink-500 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-pink-500/10 text-pink-400 px-3 py-1 text-xs font-semibold rounded-bl-xl border-l border-b border-white/5">
                  Խաղացող 2
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">🧠</span>
                  <div>
                    <h3 className="text-xl font-bold text-white font-display">Գայանե (Gayane)</h3>
                    <p className="text-slate-400 text-xs font-mono">Մնացած Ժամանակ: {formatTime(gayaneState?.timeLeft || 0)}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs font-semibold">
                  <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 text-emerald-400">
                    <span className="block text-xl font-extrabold">{gayaneStats.correct}</span>
                    Ճիշտ
                  </div>
                  <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-3 text-rose-400">
                    <span className="block text-xl font-extrabold">{gayaneStats.incorrect}</span>
                    Սխալ
                  </div>
                  <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 text-amber-400">
                    <span className="block text-xl font-extrabold">{gayaneStats.skipped + gayaneStats.unanswered}</span>
                    Չպատասխանած
                  </div>
                </div>
              </div>
            </div>

            {/* Winner Announcement Card */}
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-3xl p-6 text-center mb-8 relative overflow-hidden backdrop-blur-md">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
              <Award className="w-12 h-12 text-amber-400 mx-auto mb-2" />
              <h3 className="text-2xl font-bold text-amber-300 font-display">
                {gorStats.correct > gayaneStats.correct && "🏆 Հաղթողը Գոռն է (Gor)!"}
                {gayaneStats.correct > gorStats.correct && "🏆 Հաղթողը Գայանեն է (Gayane)!"}
                {gorStats.correct === gayaneStats.correct && (
                  gorStats.correct > 0 
                    ? "🤝 Ոչ-ոքի! Երկուսն էլ հավասար միավորներ ունեն!"
                    : "🙌 Մրցույթն ավարտվեց! Փորձեք նորից ավելի լավ արդյունքի համար!"
                )}
              </h3>
              <p className="text-slate-300 text-sm mt-1 max-w-lg mx-auto">
                Հիանալի խաղ էր: Դուք երկուսդ էլ զարգացրեցիք ձեր ճանապարհորդական իսպաներենի գիտելիքները:
              </p>
            </div>

            {/* List Review Accordion */}
            <div className="glass-card overflow-hidden mb-8">
              <div className="bg-slate-950 p-4 border-b border-indigo-950 font-bold text-sm tracking-wide text-indigo-300 flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                Հարցերի և Պատասխանների Վերլուծություն
              </div>
              <div className="max-h-96 overflow-y-auto divide-y divide-indigo-950/40 p-2 text-xs md:text-sm">
                {/* Render Review for both players */}
                <div className="p-4 bg-indigo-950/20 rounded-xl mb-4 border border-indigo-900/30">
                  <h4 className="font-bold text-indigo-400 mb-2 text-sm flex items-center gap-1.5">
                    <span>🎒</span> Գոռի Հարցերը (Gor's Questions)
                  </h4>
                  <div className="space-y-4">
                    {gorState?.questions.map((q, idx) => {
                      const letter = PASAPALABRA_LETTERS[idx];
                      const status = gorState.answers[letter];
                      const selected = gorState.selectedAnswers[letter];
                      const correctOptObj = q.options.find(o => o.id === q.correctOption);
                      const selectedOptObj = q.options.find(o => o.id === selected);

                      return (
                        <div key={idx} className="bg-slate-900/90 p-3 rounded-lg border border-slate-800/80">
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${
                              status === 'correct' ? 'bg-emerald-500 text-slate-950' :
                              status === 'incorrect' ? 'bg-rose-500 text-white' : 'bg-slate-800 text-slate-400'
                            }`}>
                              {letter}
                            </span>
                            <span className="font-medium text-slate-200">{q.spanishQuestion}</span>
                          </div>
                          <p className="text-slate-400 text-xs italic ml-8">{q.armenianQuestion}</p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2 ml-8 text-xs">
                            <div className="text-emerald-400 bg-emerald-950/30 px-2 py-1 rounded border border-emerald-900/30">
                              <span className="font-semibold">Ճիշտ տարբերակ:</span> {correctOptObj?.spanish} ({correctOptObj?.armenian})
                            </div>
                            {selected && (
                              <div className={`px-2 py-1 rounded border ${
                                status === 'correct' 
                                  ? 'text-emerald-400 bg-emerald-950/30 border-emerald-900/30' 
                                  : 'text-rose-400 bg-rose-950/30 border-rose-900/30'
                              }`}>
                                <span className="font-semibold">Գոռի պատասխանը:</span> {selectedOptObj?.spanish} ({selectedOptObj?.armenian})
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="p-4 bg-indigo-950/20 rounded-xl border border-indigo-900/30">
                  <h4 className="font-bold text-indigo-400 mb-2 text-sm flex items-center gap-1.5">
                    <span>🧠</span> Գայանեի Հարցերը (Gayane's Questions)
                  </h4>
                  <div className="space-y-4">
                    {gayaneState?.questions.map((q, idx) => {
                      const letter = PASAPALABRA_LETTERS[idx];
                      const status = gayaneState.answers[letter];
                      const selected = gayaneState.selectedAnswers[letter];
                      const correctOptObj = q.options.find(o => o.id === q.correctOption);
                      const selectedOptObj = q.options.find(o => o.id === selected);

                      return (
                        <div key={idx} className="bg-slate-900/90 p-3 rounded-lg border border-slate-800/80">
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${
                              status === 'correct' ? 'bg-emerald-500 text-slate-950' :
                              status === 'incorrect' ? 'bg-rose-500 text-white' : 'bg-slate-800 text-slate-400'
                            }`}>
                              {letter}
                            </span>
                            <span className="font-medium text-slate-200">{q.spanishQuestion}</span>
                          </div>
                          <p className="text-slate-400 text-xs italic ml-8">{q.armenianQuestion}</p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2 ml-8 text-xs">
                            <div className="text-emerald-400 bg-emerald-950/30 px-2 py-1 rounded border border-emerald-900/30">
                              <span className="font-semibold">Ճիշտ տարբերակ:</span> {correctOptObj?.spanish} ({correctOptObj?.armenian})
                            </div>
                            {selected && (
                              <div className={`px-2 py-1 rounded border ${
                                status === 'correct' 
                                  ? 'text-emerald-400 bg-emerald-950/30 border-emerald-900/30' 
                                  : 'text-rose-400 bg-rose-950/30 border-rose-900/30'
                              }`}>
                                <span className="font-semibold">Գայանեի պատասխանը:</span> {selectedOptObj?.spanish} ({selectedOptObj?.armenian})
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <button
                onClick={handleStartGame}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold tracking-wide shadow-lg cursor-pointer"
                id="play-again-button"
              >
                ԽԱՂԱԼ ՆՈՐԻՑ 🔄
              </button>
            </div>
          </motion.div>
        )}

        {/* State C: Active Gameplay Board */}
        {gameStarted && !isGameOver && activeState && (
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center" id="gameplay-grid">
            
            {/* Column 1: The Circular Pasapalabra Rosco (lg:col-span-5) */}
            <div className="col-span-1 lg:col-span-5 flex flex-col items-center justify-center relative py-4 lg:py-8" id="rosco-wheel-column">
              
              {/* Turn switch banner for seq play */}
              <div className="absolute top-0 flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-semibold mb-6 shadow-md z-10 text-center backdrop-blur-md">
                <span>🔔</span>
                <span className="text-slate-200">
                  {activePlayer === 'gor' 
                    ? "Հերթը Գոռինն է: Հաջորդը կլինի Գայանեն:" 
                    : "Հերթը Գայանեինն է: Վերջնական փուլ:"}
                </span>
              </div>

              {/* Rosco Wheel with 3D tilts */}
              <div className="relative w-[320px] h-[320px] md:w-[380px] md:h-[380px] flex items-center justify-center rosco-shadow 3d-perspective my-6" id="wheel-perspective-container">
                <div className="w-full h-full rounded-full border border-white/5 absolute top-0 left-0 3d-preserve floating-container">
                  {/* Render the 25 letter nodes circularly */}
                  {PASAPALABRA_LETTERS.map((letter, index) => {
                    // Coordinates calculation
                    const totalLetters = 25;
                    const angle = (2 * Math.PI * index) / totalLetters - Math.PI / 2; // offset to top
                    const radiusPercent = 41; // distance from center (using 41% for elegant breathing room)
                    const x = 50 + radiusPercent * Math.cos(angle);
                    const y = 50 + radiusPercent * Math.sin(angle);
                    
                    const letterStatus = activeState.answers[letter];
                    const isCurrent = index === currentLetterIndex;

                    // Styles based on status
                    let statusBg = 'bg-gradient-to-br from-[#3b82f6] to-[#1d4ed8] border-white/20 text-white shadow-[0_4px_10px_rgba(0,0,0,0.4)]';
                    if (letterStatus === 'correct') {
                      statusBg = 'bg-gradient-to-br from-[#22c55e] to-[#15803d] border-white/20 text-white shadow-[0_0_12px_rgba(34,197,94,0.6)]';
                    } else if (letterStatus === 'incorrect') {
                      statusBg = 'bg-gradient-to-br from-[#ef4444] to-[#b91c1c] border-white/20 text-white shadow-[0_0_12px_rgba(239,68,68,0.6)]';
                    } else if (letterStatus === 'skipped') {
                      statusBg = 'bg-gradient-to-br from-[#f59e0b] to-[#b45309] border-white/20 text-white shadow-[0_0_12px_rgba(245,158,11,0.6)] animate-pulse';
                    }

                    if (isCurrent) {
                      statusBg = 'bg-gradient-to-br from-[#facc15] to-[#eab308] border-white text-slate-950 shadow-[0_0_20px_#facc15]';
                    }

                    return (
                      <div
                        key={letter}
                        style={{
                          position: 'absolute',
                          left: `${x}%`,
                          top: `${y}%`,
                          transform: 'translate(-50%, -50%)',
                        }}
                        className={`absolute w-8 h-8 md:w-9 md:h-9 ${isCurrent ? 'z-30' : 'z-10'}`}
                      >
                        <div
                          onClick={() => {
                            playSound('click', isMuted);
                            setCurrentLetterIndex(index);
                            setSelectedOptionId(null);
                            setRevealQuestionTrans(false);
                            setRevealOptionTrans({});
                          }}
                          className={`w-full h-full rounded-full flex items-center justify-center font-black text-sm md:text-base border-2 cursor-pointer select-none transition-all duration-300 hover:scale-115 active:scale-95 origin-center ${statusBg} ${
                            isCurrent ? 'scale-125 ring-4 ring-blue-500/30' : ''
                          }`}
                          title={`Letter ${letter} - Click to focus`}
                          id={`letter-node-${letter}`}
                        >
                          {letter}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Central Inner Dashboard */}
                <div className="absolute w-[150px] h-[150px] md:w-[170px] md:h-[170px] glass-card rounded-full flex flex-col items-center justify-center border border-white/10 shadow-[inset_0_0_20px_rgba(255,255,255,0.05)] z-10" id="wheel-central-dash">
                  <span className="text-xl md:text-2xl font-black text-neon-gold text-amber-400 mt-1 uppercase font-display">
                    {activeState.name.split(' ')[0]}
                  </span>
                  
                  {/* Giant pulsing timer */}
                  <div className="text-2xl md:text-3xl font-black font-mono tracking-wider text-white flex items-center gap-1 my-1.5" id="central-timer">
                    <Clock className={`w-5 h-5 ${isTimerActive ? 'animate-spin text-amber-400' : 'text-slate-400'}`} />
                    <span className={activeState.timeLeft < 60 ? 'text-rose-500 animate-pulse' : 'text-slate-100'}>
                      {formatTime(activeState.timeLeft)}
                    </span>
                  </div>

                  {/* Letter badge in circle */}
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-indigo-400 font-bold">
                    <span>ՏԱՌԸ</span>
                    <span className="bg-blue-600 text-white w-5 h-5 rounded-full flex items-center justify-center font-extrabold text-xs">
                      {PASAPALABRA_LETTERS[currentLetterIndex]}
                    </span>
                  </div>

                  {/* Micro scoreboard */}
                  <div className="flex items-center gap-2 mt-2 text-xs">
                    <span className="text-emerald-400 font-bold flex items-center gap-0.5">
                      🟢 {Object.values(activeState.answers).filter(v => v === 'correct').length}
                    </span>
                    <span className="text-rose-400 font-bold flex items-center gap-0.5">
                      🔴 {Object.values(activeState.answers).filter(v => v === 'incorrect').length}
                    </span>
                  </div>
                </div>
              </div>

              {/* Timer Controls under Wheel */}
              <div className="flex items-center gap-2.5 mt-2 bg-white/5 p-2.5 rounded-2xl border border-white/10 backdrop-blur-md" id="timer-control-row">
                <button
                  onClick={() => {
                    playSound('click', isMuted);
                    setIsTimerActive(!isTimerActive);
                  }}
                  className={`p-3 rounded-xl flex items-center justify-center cursor-pointer transition-all duration-300 ${
                    isTimerActive 
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30' 
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30 glow-btn-green'
                  }`}
                  title={isTimerActive ? "Pause Time" : "Start Time"}
                  id="pause-resume-button"
                >
                  {isTimerActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  <span className="text-xs font-bold tracking-wide ml-1.5">{isTimerActive ? "ԴԱԴԱՐ" : "ՇԱՐՈՒՆԱԿԵԼ"}</span>
                </button>

                <div className="h-6 w-[1px] bg-white/10" />

                <button
                  onClick={handlePasapalabra}
                  className="px-4 py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs rounded-xl tracking-wider transition-all shadow-md flex items-center gap-1 cursor-pointer"
                  id="pasapalabra-secondary-button"
                >
                  PASAPALABRA 🌀
                </button>
              </div>
            </div>

            {/* Column 2: Question & Options Display (lg:col-span-7) */}
            <div className="col-span-1 lg:col-span-7" id="question-column-card">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activePlayer}-${currentLetterIndex}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="glass-card p-6 md:p-8 relative overflow-hidden"
                  id="question-card"
                >
                  {/* Decorative spotlight line */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 via-white to-pink-400" />

                  {/* Card top headers */}
                  <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-5">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl bg-white/5 p-1.5 rounded-xl border border-white/10">
                        {activeState.avatar}
                      </span>
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">ԸՆԹԱՑԻԿ ԽԱՂԱՑՈՂ</span>
                        <h3 className="text-lg font-bold text-white flex items-center gap-1.5 font-display">
                          {activeState.name}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold bg-white/5 text-indigo-300 border border-white/10 px-2.5 py-1 rounded-lg font-mono">
                        ՀԱՐՑ {currentLetterIndex + 1}/25
                      </span>
                    </div>
                  </div>

                  {/* Letter Header Banner */}
                  <div className="bg-gradient-to-r from-white/5 to-white/0 border border-white/5 rounded-xl px-4 py-2.5 mb-5 flex items-center justify-between">
                    <span className="text-sm font-bold tracking-wide text-indigo-200 font-display">
                      Letra <span className="text-amber-400 text-lg font-black ml-1 font-mono">{PASAPALABRA_LETTERS[currentLetterIndex]}</span>
                    </span>
                    <span className="text-xs font-medium text-slate-400 italic">
                      Կտտացրեք հարցի կամ տարբերակի վրա՝ թարգմանելու համար
                    </span>
                  </div>

                  {/* Question Segment */}
                  {activeQuestion && (
                    <div className="mb-6">
                      <div 
                        onClick={toggleQuestionTranslation}
                        className="p-4 bg-white/5 border border-white/5 rounded-2xl hover:border-blue-500/30 hover:bg-white/10 transition-all duration-300 cursor-pointer relative group"
                        title="Click to toggle Armenian translation"
                        id="question-text-box"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-base md:text-lg font-medium text-slate-100 leading-relaxed pr-6 font-display">
                            {activeQuestion.spanishQuestion}
                          </p>
                          <Languages className="w-5 h-5 text-indigo-500 group-hover:text-indigo-400 shrink-0 mt-1 transition-colors" />
                        </div>

                        {/* Slide-out/Fade Armenian Translation */}
                        <AnimatePresence>
                          {revealQuestionTrans && (
                            <motion.div 
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.25 }}
                              className="mt-3 pt-3 border-t border-white/5 overflow-hidden"
                            >
                              <p className="text-sm md:text-base text-indigo-300 font-normal leading-relaxed">
                                {activeQuestion.armenianQuestion}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Prompt Tip */}
                        <div className="mt-2 text-[10px] text-slate-500 font-medium tracking-wide flex items-center gap-1">
                          <Info className="w-3 h-3 text-indigo-600" />
                          {revealQuestionTrans ? "Կտտացրեք՝ թարգմանությունը փակելու համար" : "Կտտացրեք՝ թարգմանությունը տեսնելու համար"}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Options List Segment */}
                  {activeQuestion && (
                    <div className="space-y-3.5 mb-8" id="options-container">
                      {activeQuestion.options.map((option) => {
                        const isSelected = selectedOptionId === option.id;
                        const isTransRevealed = !!revealOptionTrans[option.id];

                        return (
                          <div
                            key={option.id}
                            className={`flex flex-col rounded-2xl border transition-all duration-300 ${
                              isSelected
                                ? 'bg-blue-500/20 border-blue-500/40 shadow-[0_0_15px_rgba(59,130,246,0.2)]'
                                : 'bg-white/5 border-white/5 hover:border-white/20'
                            }`}
                            id={`option-card-${option.id}`}
                          >
                            <div className="flex items-center justify-between p-3.5 md:p-4 gap-3">
                              {/* Option selection click area */}
                              <div 
                                onClick={() => {
                                  playSound('click', isMuted);
                                  setSelectedOptionId(option.id);
                                }}
                                className="flex items-center gap-3.5 flex-grow cursor-pointer"
                              >
                                {/* Letter circle indicator */}
                                <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm tracking-wide border transition-all ${
                                  isSelected
                                    ? 'bg-blue-500 border-blue-400 text-white shadow-md'
                                    : 'bg-white/10 border-white/10 text-slate-300 group-hover:border-white/20'
                                }`}>
                                  {option.id.toUpperCase()}
                                </span>
                                
                                <span className="text-sm md:text-base text-slate-200 group-hover:text-white transition-colors">
                                  {option.spanish}
                                </span>
                              </div>

                              {/* Translation Action Pill */}
                              <button
                                onClick={() => toggleOptionTranslation(option.id)}
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold tracking-wide border flex items-center gap-1 transition-all cursor-pointer ${
                                  isTransRevealed
                                    ? 'bg-white/10 text-indigo-300 border-white/20'
                                    : 'bg-white/5 text-slate-400 border-white/5 hover:border-white/10 hover:text-slate-300'
                                }`}
                                title="Toggle Armenian Translation for this option"
                              >
                                🇦🇲 {isTransRevealed ? "Փակել" : "Թարգմանել"}
                              </button>
                            </div>

                            {/* Option Armenian Text Drawer */}
                            <AnimatePresence>
                              {isTransRevealed && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.2 }}
                                  className="px-4 pb-3.5 pt-1.5 border-t border-white/5 overflow-hidden bg-white/5"
                                >
                                  <p className="text-xs md:text-sm text-indigo-300 leading-relaxed font-normal">
                                    {option.armenian}
                                  </p>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Submit and Pasapalabra actions */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 pt-4 border-t border-white/5">
                    <button
                      onClick={handlePasapalabra}
                      className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-sm tracking-widest rounded-xl transition-all shadow-lg shadow-amber-500/10 flex items-center justify-center gap-1.5 cursor-pointer"
                      id="pasapalabra-action-button"
                    >
                      PASAPALABRA 🌀
                    </button>

                    <button
                      onClick={handleConfirmAnswer}
                      disabled={!selectedOptionId}
                      className={`w-full sm:w-auto px-8 py-3.5 font-bold text-sm tracking-wider rounded-xl flex items-center justify-center gap-2 border transition-all duration-300 cursor-pointer ${
                        selectedOptionId
                          ? 'bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white border-emerald-400/30 shadow-lg shadow-emerald-500/20 glow-btn-green'
                          : 'bg-white/5 border-white/10 text-slate-500 cursor-not-allowed'
                      }`}
                      id="confirm-answer-button"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      ՊԱՏԱՍԽԱՆԵԼ (Confirm)
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Developer / Switcher / Interactive Utility Shelf */}
              <div className="mt-4 flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-slate-400 backdrop-blur-md">
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-blue-400">💡 Խորհուրդ:</span>
                  <span>Ճիշտ պատասխանները փոփոխված են պատահական հերթականությամբ:</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-slate-300">Անցնել Խաղացողին:</span>
                  <div className="flex bg-white/5 p-0.5 rounded-lg border border-white/10">
                    <button
                      onClick={() => handleManualPlayerSwitch('gor')}
                      className={`px-2.5 py-1 rounded font-bold transition-all cursor-pointer ${
                        activePlayer === 'gor' 
                          ? 'bg-blue-600 text-white shadow' 
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                      id="switch-to-gor-button"
                    >
                      🎒 Գոռ
                    </button>
                    <button
                      onClick={() => handleManualPlayerSwitch('gayane')}
                      className={`px-2.5 py-1 rounded font-bold transition-all cursor-pointer ${
                        activePlayer === 'gayane' 
                          ? 'bg-pink-600 text-white shadow' 
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                      id="switch-to-gayane-button"
                    >
                      🧠 Գայանե
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

      </main>

      {/* Footer credits and information */}
      <footer className="w-full max-w-6xl mx-auto text-center text-xs text-slate-500 border-t border-white/10 pt-4 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4" id="footer-section">
        <div>
          <span>Պատրաստված է սիրով Գոռի և Գայանեի համար 🇪🇸 🇦🇲</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono text-[10px] text-blue-400/60">PASAPALABRA ESPAÑA-ARMENIA v2.0</span>
        </div>
      </footer>

      {/* Guidelines Modal Dialog overlay */}
      <AnimatePresence>
        {showHelp && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg glass-card p-6 md:p-8 relative"
              id="help-modal-box"
            >
              <h3 className="text-xl font-bold text-white mb-4 text-neon-gold text-amber-400 font-display">
                Խաղի Կանոնները և Ցուցումները
              </h3>

              <div className="space-y-4 text-sm text-slate-300 leading-relaxed overflow-y-auto max-h-[350px] pr-2">
                <div>
                  <h4 className="font-bold text-white mb-1">🎮 Ինչպե՞ս խաղալ.</h4>
                  <p>
                    Խաղը բաղկացած է երկու sequential փուլերից: Սկզբում պատասխանում է <strong>Գոռը</strong>, իսկ նրանից հետո՝ <strong>Գայանեն</strong>: Յուրաքանչյուր խաղացող ունի 15 րոպե ժամանակ (900 վայրկյան):
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-white mb-1">🌀 Ի՞նչ է Pasapalabra-ն.</h4>
                  <p>
                    Եթե դժվարանում եք պատասխանել հարցին, կտտացրեք <strong>Pasapalabra</strong> կոճակը: Հարցը կմնա դեղին գույնով, իսկ դուք կվերադառնաք դրան հաջորդ պտույտի ժամանակ, եթե դեռ ժամանակ ունեք:
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-white mb-1">🇦🇲 Թարգմանություններ.</h4>
                  <p>
                    Հարցերը և տարբերակները ի սկզբանե իսպաներենով են: Կտտացրեք <strong>ցանկացած հարցի կամ տարբերակի վրա</strong>՝ դրա հայերեն թարգմանությունը վայրկենական տեսնելու համար: Սա կօգնի ձեզ սովորել!
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-white mb-1">💡 Պատահականություն.</h4>
                  <p>
                    Որպեսզի խաղն ավելի հետաքրքիր լինի, ճիշտ պատասխանները պատահականորեն տեղաբաշխված են տարբերակների մեջ (այնպես որ միշտ չէ, որ 'A' տարբերակն է ճիշտ):
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex justify-end">
                <button
                  onClick={() => {
                    playSound('click', isMuted);
                    setShowHelp(false);
                  }}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold text-sm transition-all cursor-pointer"
                  id="close-help-button"
                >
                  ՀԱՍԿԱՑԱ
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
