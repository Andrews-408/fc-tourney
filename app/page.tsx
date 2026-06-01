"use client";

import Image from "next/image";
import { FormEvent } from "react";
import { Player, TournamentFormat } from "./tournament/logic";
import {
  TournamentProvider,
  useTournament,
} from "./tournament/tournament-context";

export default function Home() {
  return (
    <TournamentProvider>
      <TournamentApp />
    </TournamentProvider>
  );
}

function TournamentApp() {
  const {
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
  } = useTournament();

  function handleNameEntry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    startNameEntry();
  }

  function handleTournamentStart(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    startTournament();
  }

  return (
    <main className="min-h-screen bg-[#f6f3ee] text-[#191714]">
      <section className="relative isolate overflow-hidden border-b border-black/10 bg-[#102326] text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,#f1bd51_0,transparent_28%),linear-gradient(135deg,#102326_0%,#243f3c_48%,#632f27_100%)]" />
        <div className="mx-auto flex min-h-[46vh] w-full max-w-7xl flex-col justify-end px-5 pb-8 pt-12 sm:px-8 lg:px-10">
          <p className="mb-4 w-fit border border-white/25 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.24em] text-[#ffd985]">
            Tournament manager
          </p>
          <div className="grid gap-7 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <div>
              <h1 className="max-w-4xl text-3xl font-black leading-[0.96] tracking-normal sm:text-7xl">
                {tournamentTitle}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/78 sm:text-lg">
                Pair players, record goals, and crown the champion from a fresh
                random draw every round.
              </p>
            </div>
            <div className="grid grid-cols-3 border border-white/20 bg-black/18">
              <Stat
                label="Players"
                value={String(tournamentStats.active || playerCount)}
              />
              <Stat label="Rounds" value={String(tournamentStats.rounds)} />
              <Stat label="Goals" value={String(tournamentStats.goals)} />
            </div>
          </div>
          <div className="mt-7 grid overflow-hidden border border-white/18 bg-black/20 lg:grid-cols-[1fr_260px]">
            <div className="relative min-h-[220px] sm:min-h-[300px] lg:min-h-[340px]">
              <Image
                src="/images/skysports-eafc-bellingham-musiala_6966794.jpg"
                alt="Football players facing off for a tournament draw"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/8 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-2">
                <span className="bg-[#d9912b] px-3 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#191714]">
                  Match day draw
                </span>
                <span className="border border-white/20 bg-black/45 px-3 py-2 text-xs font-black uppercase tracking-[0.18em] text-white">
                  Random pairs
                </span>
              </div>
            </div>
            <div className="flex flex-col justify-between border-t border-white/15 p-5 lg:border-l lg:border-t-0">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.22em] text-[#ffd985]">
                  Draw board
                </p>
                <p className="mt-3 text-2xl font-black leading-tight">
                  Set the field, shuffle the fixtures, track every score.
                </p>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3 text-sm font-bold text-white/70">
                <p className="border border-white/15 bg-white/8 p-3">
                  {canAdvance ? "Ready for next round" : "Awaiting results"}
                </p>
                <p className="border border-white/15 bg-white/8 p-3">
                  {isShuffling ? "Shuffle in progress" : "Draw room open"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-6 px-5 py-8 sm:px-8 lg:grid-cols-[360px_1fr] lg:px-10">
        <aside className="h-fit border border-black/10 bg-white p-5 shadow-[0_18px_60px_rgba(16,35,38,0.12)]">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#80612d]">
                Control desk
              </p>
              <h2 className="mt-1 text-2xl font-black">Tournament setup</h2>
            </div>
            {step !== "setup" ? (
              <button
                type="button"
                onClick={resetTournament}
                className="border border-black/15 px-3 py-2 text-sm font-bold transition hover:bg-[#191714] hover:text-white"
              >
                Reset
              </button>
            ) : null}
          </div>

          <section className="mb-5 border border-black/10 bg-[#fbfaf7] p-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-black/45">
              Settings
            </p>
            <label className="mt-3 block">
              <span className="text-sm font-bold text-black/70">
                Tournament title
              </span>
              <input
                type="text"
                value={tournamentTitleInput}
                onChange={(event) => setTournamentTitleInput(event.target.value)}
                placeholder="FC Tournament"
                className="mt-2 h-11 w-full border border-black/15 bg-white px-3 text-sm font-bold outline-none transition focus:border-[#b77a25]"
              />
            </label>
            <label className="mt-4 block">
              <span className="text-sm font-bold text-black/70">
                Tournament format
              </span>
              <select
                value={tournamentFormat}
                onChange={(event) =>
                  setTournamentFormat(event.target.value as TournamentFormat)
                }
                className="mt-2 h-11 w-full border border-black/15 bg-white px-3 text-sm font-bold outline-none transition focus:border-[#b77a25]"
              >
                <option value="knockout">Knockout phase</option>
                <option value="league">League phase</option>
              </select>
            </label>
            {tournamentFormat === "league" ? (
              <div className="mt-4 border border-[#d9912b]/40 bg-[#fff7e8] p-3">
                <p className="text-sm font-black text-[#80612d]">
                  League phase is coming soon.
                </p>
                <p className="mt-1 text-sm font-bold leading-5 text-black/55">
                  For now, the app will continue using the knockout draw flow.
                </p>
              </div>
            ) : null}
          </section>

          {step === "setup" ? (
            <form onSubmit={handleNameEntry} className="space-y-5">
              <label className="block">
                <span className="text-sm font-bold text-black/70">
                  Number of players
                </span>
                <input
                  min={2}
                  max={64}
                  type="number"
                  value={playerCount}
                  onChange={(event) =>
                    setPlayerCount(Number(event.target.value))
                  }
                  className="mt-2 h-14 w-full border border-black/15 bg-[#fbfaf7] px-4 text-2xl font-black outline-none transition focus:border-[#b77a25] focus:bg-white"
                />
              </label>
              <button
                type="submit"
                disabled={tournamentFormat === "league"}
                className="h-12 w-full bg-[#d9912b] px-5 text-sm font-black uppercase tracking-[0.16em] text-[#191714] transition hover:bg-[#f1bd51] disabled:cursor-not-allowed disabled:bg-black/15 disabled:text-black/40"
              >
                {tournamentFormat === "league"
                  ? "League phase coming soon"
                  : "Enter player names"}
              </button>
            </form>
          ) : null}

          {step === "names" ? (
            <form onSubmit={handleTournamentStart} className="space-y-4">
              <div className="max-h-[52vh] space-y-3 overflow-auto pr-1">
                {nameInputs.map((name, index) => (
                  <label key={index} className="block">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-black/45">
                      Player {index + 1}
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(event) =>
                        updateNameInput(index, event.target.value)
                      }
                      placeholder={`Player ${index + 1}`}
                      className="mt-1 h-11 w-full border border-black/15 bg-[#fbfaf7] px-3 text-sm font-bold outline-none transition focus:border-[#b77a25]"
                    />
                  </label>
                ))}
              </div>
              <button
                type="submit"
                className="h-12 w-full bg-[#2f6f68] px-5 text-sm font-black uppercase tracking-[0.16em] text-white transition hover:bg-[#255954]"
              >
                Randomize first draw
              </button>
            </form>
          ) : null}

          {step === "tournament" ? (
            <div className="space-y-5">
              <div className="border border-black/10 bg-[#fbfaf7] p-4">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-black/45">
                  Still alive
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activePlayers.map((player) => (
                    <button
                      key={player.id}
                      type="button"
                      onClick={() => removePlayer(player.id)}
                      disabled={isShuffling}
                      title="Remove eliminated player"
                      className="border border-black/10 bg-white px-3 py-2 text-sm font-bold transition hover:border-[#a33d32] hover:bg-[#fff1ef] hover:text-[#a33d32] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {player.name}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={redrawCurrentRound}
                  disabled={Boolean(champion) || isShuffling}
                  className="h-12 border border-black/15 bg-white px-4 text-sm font-black transition hover:bg-[#191714] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Redraw
                </button>
                <button
                  type="button"
                  onClick={advanceRound}
                  disabled={!canAdvance || isShuffling}
                  className="h-12 bg-[#2f6f68] px-4 text-sm font-black text-white transition hover:bg-[#255954] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next round
                </button>
              </div>
            </div>
          ) : null}
        </aside>

        <div className="space-y-6">
          {champion ? (
            <section className="overflow-hidden border border-[#d9912b]/50 bg-[#191714] text-white shadow-[0_22px_80px_rgba(25,23,20,0.24)]">
              <div className="bg-[#d9912b] px-5 py-3 text-sm font-black uppercase tracking-[0.22em] text-[#191714]">
                Champion
              </div>
              <div className="p-7 sm:p-10">
                <p className="text-lg font-bold text-[#ffd985]">
                  {tournamentTitle} winner
                </p>
                <h2 className="mt-2 text-5xl font-black tracking-normal sm:text-7xl">
                  {champion.name}
                </h2>
              </div>
            </section>
          ) : null}

          {isShuffling ? (
            <section className="relative overflow-hidden border border-black/10 bg-[#191714] p-8 text-white shadow-[0_18px_60px_rgba(16,35,38,0.12)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#d9912b]">
                <div className="h-full origin-left animate-[shufflebar_15s_linear_forwards] bg-[#ffd985]" />
              </div>
              <div className="mx-auto flex min-h-[360px] max-w-2xl flex-col items-center justify-center text-center">
                <div className="relative h-28 w-28">
                  <div className="absolute inset-0 animate-spin border-4 border-white/15 border-t-[#ffd985]" />
                  <div className="absolute inset-5 animate-[spin_1.8s_linear_infinite_reverse] border-4 border-white/15 border-t-[#2f6f68]" />
                  <div className="absolute inset-10 bg-[#d9912b]" />
                </div>
                <p className="mt-8 text-xs font-black uppercase tracking-[0.28em] text-[#ffd985]">
                  Shuffling
                </p>
                <h2 className="mt-3 text-4xl font-black tracking-normal sm:text-5xl">
                  {shuffleMessage}
                </h2>
                <p className="mt-4 max-w-md text-sm font-bold leading-6 text-white/64">
                  The draw will appear automatically after 15 seconds.
                </p>
              </div>
            </section>
          ) : currentRound ? (
            <section className="border border-black/10 bg-white shadow-[0_18px_60px_rgba(16,35,38,0.12)]">
              <div className="flex flex-col gap-3 border-b border-black/10 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#80612d]">
                    Current draw
                  </p>
                  <h2 className="mt-1 text-3xl font-black">
                    {currentRound.name}
                  </h2>
                </div>
                <p className="w-fit bg-[#f6f3ee] px-3 py-2 text-sm font-bold text-black/65">
                  {completedMatches} of {totalMatches} matches decided
                </p>
              </div>
              <div className="grid gap-4 p-5 xl:grid-cols-2">
                {currentRound.matches.map((match, index) => (
                  <article
                    key={match.id}
                    className="border border-black/10 bg-[#fbfaf7] p-4"
                  >
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <p className="text-xs font-black uppercase tracking-[0.2em] text-black/40">
                        Match {index + 1}
                      </p>
                      {!match.playerB ? (
                        <span className="bg-[#d9912b] px-2 py-1 text-xs font-black uppercase tracking-[0.14em]">
                          Bye
                        </span>
                      ) : null}
                    </div>
                    <MatchRow
                      player={match.playerA}
                      score={match.scoreA}
                      checked={match.winnerId === match.playerA.id}
                      onScore={(score) =>
                        updateMatch(match.id, { scoreA: score })
                      }
                      onWinner={() =>
                        updateMatch(match.id, { winnerId: match.playerA.id })
                      }
                    />
                    {match.playerB ? (
                      <MatchRow
                        player={match.playerB}
                        score={match.scoreB}
                        checked={match.winnerId === match.playerB.id}
                        onScore={(score) =>
                          updateMatch(match.id, { scoreB: score })
                        }
                        onWinner={() =>
                          updateMatch(match.id, { winnerId: match.playerB?.id })
                        }
                      />
                    ) : (
                      <p className="border-t border-black/10 pt-3 text-sm font-bold text-black/55">
                        {match.playerA.name} advances automatically.
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </section>
          ) : (
            <section className="flex min-h-[420px] items-center justify-center border border-dashed border-black/20 bg-white p-8 text-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#80612d]">
                  Waiting for players
                </p>
                <h2 className="mt-2 text-3xl font-black">
                  Set the player count to begin.
                </h2>
              </div>
            </section>
          )}

          {rounds.length > 1 ? (
            <section className="border border-black/10 bg-white p-5">
              <h2 className="text-2xl font-black">Round history</h2>
              <div className="mt-4 grid gap-3">
                {rounds.slice(0, -1).map((round) => (
                  <div
                    key={round.id}
                    className="border border-black/10 bg-[#fbfaf7] p-4"
                  >
                    <p className="text-sm font-black uppercase tracking-[0.16em] text-[#80612d]">
                      {round.name}
                    </p>
                    <div className="mt-3 grid gap-2 md:grid-cols-2">
                      {round.matches.map((match) => {
                        const winner =
                          match.winnerId === match.playerA.id
                            ? match.playerA
                            : match.playerB;

                        return (
                          <p
                            key={match.id}
                            className="text-sm font-bold text-black/70"
                          >
                            {match.playerA.name} {match.scoreA || "0"} -{" "}
                            {match.scoreB || "0"} {match.playerB?.name ?? "Bye"}
                            <span className="text-[#2f6f68]">
                              {" "}
                              · {winner?.name} won
                            </span>
                          </p>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </section>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-r border-white/15 p-4 last:border-r-0">
      <p className="text-3xl font-black">{value}</p>
      <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-white/58">
        {label}
      </p>
    </div>
  );
}

function MatchRow({
  player,
  score,
  checked,
  onScore,
  onWinner,
}: {
  player: Player;
  score: string;
  checked: boolean;
  onScore: (score: string) => void;
  onWinner: () => void;
}) {
  return (
    <div className="mb-3 grid grid-cols-[1fr_74px_96px] items-center gap-3 border-t border-black/10 pt-3">
      <div className="min-w-0">
        <p className="truncate text-lg font-black">{player.name}</p>
      </div>
      <input
        type="number"
        min={0}
        inputMode="numeric"
        value={score}
        onChange={(event) => onScore(event.target.value)}
        aria-label={`${player.name} goals`}
        className="h-11 w-full border border-black/15 bg-white px-2 text-center text-lg font-black outline-none transition focus:border-[#b77a25]"
      />
      <label className="flex h-11 cursor-pointer items-center justify-center gap-2 border border-black/15 bg-white px-3 text-sm font-black transition hover:border-[#2f6f68] hover:text-[#2f6f68]">
        <input
          type="radio"
          checked={checked}
          onChange={onWinner}
          className="h-4 w-4 accent-[#2f6f68]"
        />
        Won
      </label>
    </div>
  );
}
