export type Player = {
  id: string;
  name: string;
};

export type Match = {
  id: string;
  playerA: Player;
  playerB?: Player;
  scoreA: string;
  scoreB: string;
  winnerId?: string;
};

export type Round = {
  id: string;
  name: string;
  matches: Match[];
  completed: boolean;
};

export type TournamentStep = "setup" | "names" | "tournament";

export type TournamentFormat = "knockout" | "league";

export type TournamentStats = {
  rounds: number;
  active: number;
  goals: number;
};

const stageNames = [
  "Opening Draw",
  "Second Round",
  "Quarterfinals",
  "Semifinals",
  "Final",
];

export function makeId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

export function createPlayers(nameInputs: string[]) {
  return nameInputs.map((name, index) => ({
    id: makeId("player"),
    name: name.trim() || `Player ${index + 1}`,
  }));
}

export function shufflePlayers(players: Player[]) {
  const shuffled = [...players];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const nextIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[nextIndex]] = [
      shuffled[nextIndex],
      shuffled[index],
    ];
  }

  return shuffled;
}

export function getRoundName(roundNumber: number, remainingPlayers: number) {
  if (remainingPlayers <= 2) {
    return "Final";
  }

  if (remainingPlayers <= 4) {
    return "Semifinals";
  }

  if (remainingPlayers <= 8) {
    return "Quarterfinals";
  }

  return stageNames[roundNumber - 1] ?? `Round ${roundNumber}`;
}

export function createRound(players: Player[], roundNumber: number): Round {
  const shuffled = shufflePlayers(players);
  const matches: Match[] = [];

  for (let index = 0; index < shuffled.length; index += 2) {
    matches.push({
      id: makeId("match"),
      playerA: shuffled[index],
      playerB: shuffled[index + 1],
      scoreA: "",
      scoreB: "",
      winnerId: shuffled[index + 1] ? undefined : shuffled[index].id,
    });
  }

  return {
    id: makeId("round"),
    name: getRoundName(roundNumber, players.length),
    matches,
    completed: false,
  };
}

export function updateActiveRoundMatch(
  rounds: Round[],
  matchId: string,
  changes: Partial<Match>,
) {
  return rounds.map((round, roundIndex) => {
    if (roundIndex !== rounds.length - 1) {
      return round;
    }

    return {
      ...round,
      matches: round.matches.map((match) =>
        match.id === matchId ? { ...match, ...changes } : match,
      ),
    };
  });
}

export function completeActiveRound(rounds: Round[]) {
  return rounds.map((round, roundIndex) =>
    roundIndex === rounds.length - 1 ? { ...round, completed: true } : round,
  );
}

export function getRoundWinners(round: Round) {
  return round.matches
    .map((match) => {
      if (match.winnerId === match.playerA.id) {
        return match.playerA;
      }

      if (match.playerB && match.winnerId === match.playerB.id) {
        return match.playerB;
      }

      return undefined;
    })
    .filter((player): player is Player => Boolean(player));
}

export function calculateStats(
  rounds: Round[],
  activePlayerCount: number,
): TournamentStats {
  const goals = rounds.reduce((total, round) => {
    return (
      total +
      round.matches.reduce((roundTotal, match) => {
        return roundTotal + Number(match.scoreA || 0) + Number(match.scoreB || 0);
      }, 0)
    );
  }, 0);

  return {
    rounds: rounds.length,
    active: activePlayerCount,
    goals,
  };
}
