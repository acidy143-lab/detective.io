import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

interface Evidence {
  id: string;
  title: string;
  description: string;
  found: boolean;
}

interface GameState {
  health: number;
  maxHealth: number;
  evidence: Evidence[];
  evidenceCount: number;
  currentSection: number;
  choicesMade: Record<string, string>;
  detectiveVisionActive: boolean;
  gameComplete: boolean;
}

interface GameContextType extends GameState {
  makeChoice: (sectionId: string, choiceId: string, isCorrect: boolean) => void;
  findEvidence: (evidenceId: string) => void;
  toggleDetectiveVision: () => void;
  setCurrentSection: (section: number) => void;
  resetGame: () => void;
  takeDamage: (amount: number) => void;
  restoreHealth: (amount: number) => void;
}

const initialEvidence: Evidence[] = [
  { id: 'vial', title: 'Этикетка флакона — запас PrEP', description: 'Выброшенная этикетка флакона: «PrEP — ЗАПАС НА 30 ДНЕЙ». Кто-то здесь пытался защититься.', found: false },
  { id: 'clinic', title: 'Карточка записи в клинику', description: 'Отменённая карточка записи из клиники в центре города. Дата — две недели назад.', found: false },
  { id: 'note', title: 'Зашифрованная записка', description: 'Наспех написанная записка: «Количество клеток CD4 — 340. Нужно начать лечение».', found: false },
  { id: 'newspaper', title: 'Газетная вырезка', description: 'Заголовок: «Тихий кризис: стигма препятствует тестированию». Обведено красными чернилами.', found: false },
  { id: 'photo', title: 'Повреждённая фотография', description: 'Разорванное фото собрания группы поддержки. Лица размыты.', found: false },
];

const initialState: GameState = {
  health: 100,
  maxHealth: 100,
  evidence: initialEvidence,
  evidenceCount: 0,
  currentSection: 0,
  choicesMade: {},
  detectiveVisionActive: false,
  gameComplete: false,
};

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<GameState>(initialState);

  const makeChoice = useCallback((sectionId: string, choiceId: string, _isCorrect: boolean) => {
    setState(prev => ({
      ...prev,
      choicesMade: { ...prev.choicesMade, [sectionId]: choiceId },
    }));
  }, []);

  const findEvidence = useCallback((evidenceId: string) => {
    setState(prev => {
      const updatedEvidence = prev.evidence.map(e =>
        e.id === evidenceId ? { ...e, found: true } : e
      );
      const newCount = updatedEvidence.filter(e => e.found).length;
      return {
        ...prev,
        evidence: updatedEvidence,
        evidenceCount: newCount,
      };
    });
  }, []);

  const toggleDetectiveVision = useCallback(() => {
    setState(prev => ({
      ...prev,
      detectiveVisionActive: !prev.detectiveVisionActive,
    }));
  }, []);

  const setCurrentSection = useCallback((section: number) => {
    setState(prev => ({
      ...prev,
      currentSection: section,
    }));
  }, []);

  const resetGame = useCallback(() => {
    setState(initialState);
  }, []);

  const takeDamage = useCallback((amount: number) => {
    setState(prev => ({
      ...prev,
      health: Math.max(0, prev.health - amount),
    }));
  }, []);

  const restoreHealth = useCallback((amount: number) => {
    setState(prev => ({
      ...prev,
      health: Math.min(prev.maxHealth, prev.health + amount),
    }));
  }, []);

  useEffect(() => {
    if (state.health <= 0 && !state.gameComplete) {
      setState(prev => ({ ...prev, gameComplete: true }));
    }
  }, [state.health, state.gameComplete]);

  const value: GameContextType = {
    ...state,
    makeChoice,
    findEvidence,
    toggleDetectiveVision,
    setCurrentSection,
    resetGame,
    takeDamage,
    restoreHealth,
  };

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
