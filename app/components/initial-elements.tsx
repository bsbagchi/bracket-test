import type { Node, Edge } from "@xyflow/react"
import { tournamentData } from "../reactflow/single/data"

// Function to get tournament matches based on size
export const getTournamentMatches = (size: 'small' | 'medium' | 'large') => {
  return tournamentData[size].matches
}

// Default to large tournament
const tournamentMatches = getTournamentMatches('large')

// Find the maximum round number (final round)
const maxRound = Math.max(...tournamentMatches.map(match => match.round))

// Create nodes for each match
export const initialNodes: Node[] = tournamentMatches.map((match) => {
  const isFinalRound = match.round === maxRound
  
  return {
    id: match.id,
    type: "default",
    position: { x: 0, y: 0 }, // Will be positioned by Dagre
    data: {
      label: (
        <div className="bg-white border-2 rounded-lg p-3 min-w-[160px] text-center shadow-md">
          <div className={`text-xs font-semibold mb-2 ${isFinalRound ? "text-yellow-600" : "text-gray-600"}`}>
            {isFinalRound ? "FINAL" : `Round ${match.round}`}
          </div>
          <div className="space-y-1">
            <div
              className={`p-2 rounded text-sm font-medium ${
                match.round === 1
                  ? "bg-blue-100 text-blue-800"
                  : isFinalRound
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-gray-100 text-gray-600"
              }`}
            >
              {match.player1}
            </div>
            <div className="text-gray-400 text-xs">vs</div>
            <div
              className={`p-2 rounded text-sm font-medium ${
                match.round === 1
                  ? "bg-blue-100 text-blue-800"
                  : isFinalRound
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-gray-100 text-gray-600"
              }`}
            >
              {match.player2}
            </div>
          </div>
        </div>
      ),
    },
    style: {
      background: "transparent",
      border: "none",
    },
  }
})

// Find the final match ID (the match with no nextMatchId)
const finalMatchId = tournamentMatches.find(match => !match.nextMatchId)?.id

// Create edges based on nextMatchId connections
export const initialEdges: Edge[] = tournamentMatches
  .filter((match) => match.nextMatchId)
  .map((match) => ({
    id: `edge-${match.id}-${match.nextMatchId}`,
    source: match.id,
    target: match.nextMatchId!,
    type: "smoothstep",
    animated: true,
    style: {
      stroke: match.nextMatchId === finalMatchId ? "#f59e0b" : "#6b7280",
      strokeWidth: match.nextMatchId === finalMatchId ? 4 : 3,
    },
  }))
