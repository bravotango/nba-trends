"use client";

import { useEffect, useState } from "react";
import Papa from "papaparse";
import { db, Player } from "@/lib/db";

type SortConfig = {
  key: keyof Player;
  direction: "asc" | "desc";
} | null;

export default function HomePage() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortConfig, setSortConfig] = useState<SortConfig>(null);

  useEffect(() => {
    async function loadData() {
      const existing = await db.players.toArray();
      if (existing.length > 0) {
        setPlayers(existing);
        setLoading(false);
        return;
      }

      const response = await fetch("/nba_player_trends.csv");
      const text = await response.text();
      const result = Papa.parse<Player>(text, {
        header: true,
        skipEmptyLines: true,
      });
      const parsed = result.data.filter((p) => p.PLAYER_ID);
      await db.players.bulkPut(parsed);
      setPlayers(parsed);
      setLoading(false);
    }

    loadData();
  }, []);

  function handleSort(key: keyof Player) {
    setSortConfig((prev) => {
      if (prev && prev.key === key) {
        // toggle direction
        return { key, direction: prev.direction === "asc" ? "desc" : "asc" };
      }
      return { key, direction: "asc" };
    });
  }

  function sortData(data: Player[]) {
    if (!sortConfig) return data;

    const { key, direction } = sortConfig;
    const sorted = [...data].sort((a, b) => {
      const aVal = a[key];
      const bVal = b[key];

      if (aVal == null || bVal == null) return 0;

      // Numeric sort if both values are numbers
      if (!isNaN(Number(aVal)) && !isNaN(Number(bVal))) {
        return direction === "asc"
          ? Number(aVal) - Number(bVal)
          : Number(bVal) - Number(aVal);
      }

      // String sort otherwise
      return direction === "asc"
        ? String(aVal).localeCompare(String(bVal))
        : String(bVal).localeCompare(String(aVal));
    });

    return sorted;
  }

  const sortedPlayers = sortData(players);

  if (loading) return <div className="p-8 text-lg">Loading player data...</div>;

  const columns = [
    { label: "First Name", key: "FIRST_NAME" },
    { label: "Last Name", key: "LAST_NAME" },
    { label: "Team", key: "TEAM_ABBREVIATION" },
    { label: "Games", key: "SEASON_GAMES_PLAYED" },
    { label: "PTS", key: "SEASON_POINTS" },
    { label: "REB", key: "SEASON_REBOUNDS" },
    { label: "AST", key: "SEASON_ASSISTS" },
  ];

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">NBA Player Trends 2025–26</h1>
      <table className="min-w-full border border-gray-300 text-sm">
        <thead className="bg-gray-100">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={() => handleSort(col.key as keyof Player)}
                className="border px-2 py-1 cursor-pointer select-none hover:bg-gray-200"
              >
                {col.label}
                {sortConfig?.key === col.key && (
                  <span>{sortConfig.direction === "asc" ? " ↑" : " ↓"}</span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedPlayers.map((p) => (
            <tr key={p.PLAYER_ID} className="hover:bg-gray-50">
              <td className="border px-2 py-1">{p.FIRST_NAME}</td>
              <td className="border px-2 py-1">{p.LAST_NAME}</td>
              <td className="border px-2 py-1 text-center">
                {p.TEAM_ABBREVIATION}
              </td>
              <td className="border px-2 py-1 text-center">
                {p.SEASON_GAMES_PLAYED}
              </td>
              <td className="border px-2 py-1 text-center">
                {p.SEASON_POINTS}
              </td>
              <td className="border px-2 py-1 text-center">
                {p.SEASON_REBOUNDS}
              </td>
              <td className="border px-2 py-1 text-center">
                {p.SEASON_ASSISTS}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
