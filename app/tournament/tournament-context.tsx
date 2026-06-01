"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  calculateStats,
  completeActiveRound,
  createPlayers,
  createRound,
  getRoundWinners,
  Match,
  Player,
  Round,
  TournamentFormat,
  TournamentStats,
  TournamentStep,
  updateActiveRoundMatch,
} from "./logic";

type TournamentContextValue = {
  step: TournamentStep;
  tournamentTitle: string;
  tournamentTitleInput: string;
  tournamentFormat: TournamentFormat;
  playerCount: number;
  nameInputs: string[];
  activePlayers: Player[];
  rounds: Round[];
  currentRound?: Round;
  champion: Player | null;
  isShuffling: boolean;
  shuffleMessage: string;
  completedMatches: number;
  totalMatches: number;
  canAdvance: boolean;
  tournamentStats: TournamentStats;
  setTournamentTitleInput: (title: string) => void;
  setTournamentFormat: (format: TournamentFormat) => void;
  setPlayerCount: (count: number) => void;
  updateNameInput: (index: number, name: string) => void;
  startNameEntry: () => void;
  startTournament: () => void;
  updateMatch: (matchId: string, changes: Partial<Match>) => void;
  removePlayer: (playerId: string) => void;
  advanceRound: () => void;
  redrawCurrentRound: () => void;
  resetTournament: () => void;
};

const TournamentContext = createContext<TournamentContextValue | null>(null);

export function TournamentProvider({ children }: { children: ReactNode }) {
  const [step, setStep] = useState<TournamentStep>("setup");
  const [tournamentTitleInput, setTournamentTitleInput] =
    useState("FC Tournament");
  const [tournamentFormat, setTournamentFormat] =
    useState<TournamentFormat>("knockout");
  const [playerCount, setPlayerCount] = useState(8);
  const [nameInputs, setNameInputs] = useState<string[]>([]);
  const [activePlayers, setActivePlayers] = useState<Player[]>([]);
  const [rounds, setRounds] = useState<Round[]>([]);
  const [champion, setChampion] = useState<Player | null>(null);
  const [isShuffling, setIsShuffling] = useState(false);
  const [shuffleMessage, setShuffleMessage] = useState("Building the draw");
  const shuffleTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const tournamentTitle = tournamentTitleInput.trim() || "FC Tournament";
  const currentRound = rounds.at(-1);
  const completedMatches =
    currentRound?.matches.filter((match) => match.winnerId).length ?? 0;
  const totalMatches = currentRound?.matches.length ?? 0;
  const canAdvance =
    Boolean(currentRound) &&
    !champion &&
    totalMatches > 0 &&
    completedMatches === totalMatches;

  const tournamentStats = useMemo(
    () => calculateStats(rounds, activePlayers.length),
    [activePlayers.length, rounds],
  );

  useEffect(() => {
    return () => {
      if (shuffleTimeout.current) {
        clearTimeout(shuffleTimeout.current);
      }
    };
  }, []);

  function queueDraw(
    players: Player[],
    roundNumber: number,
    message: string,
    onReveal: (round: Round) => void,
  ) {
    if (shuffleTimeout.current) {
      clearTimeout(shuffleTimeout.current);
    }

    setIsShuffling(true);
    setShuffleMessage(message);

    shuffleTimeout.current = setTimeout(() => {
      onReveal(createRound(players, roundNumber));
      setIsShuffling(false);
      shuffleTimeout.current = null;
    }, 15000);
  }

  function startNameEntry() {
    const count = Math.max(2, Math.min(64, playerCount));
    setPlayerCount(count);
    setNameInputs(
      Array.from({ length: count }, (_, index) => nameInputs[index] ?? ""),
    );
    setStep("names");
  }

  function updateNameInput(index: number, name: string) {
    setNameInputs((previousNames) => {
      const nextNames = [...previousNames];
      nextNames[index] = name;
      return nextNames;
    });
  }

  function startTournament() {
    const players = createPlayers(nameInputs);

    setActivePlayers(players);
    setRounds([]);
    setChampion(null);
    setStep("tournament");
    queueDraw(players, 1, "Shuffling the first draw", (round) => {
      setRounds([round]);
    });
  }

  function updateMatch(matchId: string, changes: Partial<Match>) {
    setRounds((previousRounds) =>
      updateActiveRoundMatch(previousRounds, matchId, changes),
    );
  }

  function removePlayer(playerId: string) {
    if (!currentRound || champion || isShuffling) {
      return;
    }

    const nextPlayers = activePlayers.filter((player) => player.id !== playerId);
    setActivePlayers(nextPlayers);

    if (nextPlayers.length === 1) {
      setChampion(nextPlayers[0]);
      setRounds((previousRounds) => completeActiveRound(previousRounds));
      return;
    }

    setRounds((previousRounds) => previousRounds.slice(0, -1));
    queueDraw(
      nextPlayers,
      rounds.length,
      "Shuffling the remaining players",
      (round) => {
        setRounds((previousRounds) => [...previousRounds, round]);
      },
    );
  }

  function advanceRound() {
    if (!currentRound || isShuffling) {
      return;
    }

    const winners = getRoundWinners(currentRound);

    setRounds((previousRounds) => completeActiveRound(previousRounds));
    setActivePlayers(winners);

    if (winners.length === 1) {
      setChampion(winners[0]);
      return;
    }

    queueDraw(winners, rounds.length + 1, "Shuffling the next round", (round) => {
      setRounds((previousRounds) => [...previousRounds, round]);
    });
  }

  function redrawCurrentRound() {
    if (activePlayers.length < 2 || champion || isShuffling) {
      return;
    }

    setRounds((previousRounds) => previousRounds.slice(0, -1));
    queueDraw(activePlayers, rounds.length, "Shuffling a fresh draw", (round) => {
      setRounds((previousRounds) => [...previousRounds, round]);
    });
  }

  function resetTournament() {
    if (shuffleTimeout.current) {
      clearTimeout(shuffleTimeout.current);
      shuffleTimeout.current = null;
    }

    setStep("setup");
    setPlayerCount(8);
    setNameInputs([]);
    setActivePlayers([]);
    setRounds([]);
    setChampion(null);
    setIsShuffling(false);
  }

  const value = {
    step,
    tournamentTitle,
    tournamentTitleInput,
    tournamentFormat,
    playerCount,
    nameInputs,
    activePlayers,
    rounds,
    currentRound,
    champion,
    isShuffling,
    shuffleMessage,
    completedMatches,
    totalMatches,
    canAdvance,
    tournamentStats,
    setTournamentTitleInput,
    setTournamentFormat,
    setPlayerCount,
    updateNameInput,
    startNameEntry,
    startTournament,
    updateMatch,
    removePlayer,
    advanceRound,
    redrawCurrentRound,
    resetTournament,
  };

  return (
    <TournamentContext.Provider value={value}>
      {children}
    </TournamentContext.Provider>
  );
}

export function useTournament() {
  const context = useContext(TournamentContext);

  if (!context) {
    throw new Error("useTournament must be used inside a TournamentProvider");
  }

  return context;
}
