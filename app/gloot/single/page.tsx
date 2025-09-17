'use client';

import { useState, useEffect } from 'react';
import { SingleEliminationBracket, Match, SVGViewer } from '@g-loot/react-tournament-brackets';

interface Player {
  id: string;
  name: string;
}

interface TournamentData {
  players: Player[];
}

interface GLootMatch {
  id: number;
  name: string;
  nextMatchId: number | null;
  tournamentRoundText: string;
  startTime: string;
  state: 'SCHEDULED' | 'PLAYED' | 'NO_SHOW' | 'WALK_OVER' | 'NO_PARTY';
  participants: Array<{
    id: string;
    resultText: string | null;
    isWinner: boolean;
    status: 'PLAYED' | 'NO_SHOW' | 'WALK_OVER' | 'NO_PARTY' | null;
    name: string;
  }>;
}

export default function SingleEliminationTournament() {
  const [tournamentData, setTournamentData] = useState<TournamentData | null>(null);
  const [matches, setMatches] = useState<GLootMatch[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [winner, setWinner] = useState<Player | null>(null);
  const [isClient, setIsClient] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // Dummy data for the tournament
  const dummyData: TournamentData = {
    players: [
      { id: "1", name: "Alice" },
      { id: "2", name: "Bob" },
      { id: "3", name: "Charlie" },
      { id: "4", name: "Diana" },
      { id: "5", name: "Eve" },
      { id: "6", name: "Frank" },
      { id: "7", name: "Grace" },
      { id: "8", name: "Henry" }
    ]
  };

  // Static bracket for testing - 8 player single elimination
  const staticBracket: GLootMatch[] = [
    // Round 1 - Quarterfinals (4 matches)
    {
      id: 1,
      name: 'Match 1',
      nextMatchId: 5,
      tournamentRoundText: '1',
      startTime: '2024-01-01',
      state: 'SCHEDULED',
      participants: [
        { id: '1', resultText: null, isWinner: false, status: null, name: 'Alice' },
        { id: '2', resultText: null, isWinner: false, status: null, name: 'Bob' }
      ]
    },
    {
      id: 2,
      name: 'Match 2',
      nextMatchId: 5,
      tournamentRoundText: '1',
      startTime: '2024-01-01',
      state: 'SCHEDULED',
      participants: [
        { id: '3', resultText: null, isWinner: false, status: null, name: 'Charlie' },
        { id: '4', resultText: null, isWinner: false, status: null, name: 'Diana' }
      ]
    },
    {
      id: 3,
      name: 'Match 3',
      nextMatchId: 6,
      tournamentRoundText: '1',
      startTime: '2024-01-01',
      state: 'SCHEDULED',
      participants: [
        { id: '5', resultText: null, isWinner: false, status: null, name: 'Eve' },
        { id: '6', resultText: null, isWinner: false, status: null, name: 'Frank' }
      ]
    },
    {
      id: 4,
      name: 'Match 4',
      nextMatchId: 6,
      tournamentRoundText: '1',
      startTime: '2024-01-01',
      state: 'SCHEDULED',
      participants: [
        { id: '7', resultText: null, isWinner: false, status: null, name: 'Grace' },
        { id: '8', resultText: null, isWinner: false, status: null, name: 'Henry' }
      ]
    },
    // Round 2 - Semifinals (2 matches)
    {
      id: 5,
      name: 'Semi 1',
      nextMatchId: 7,
      tournamentRoundText: '2',
      startTime: '2024-01-01',
      state: 'SCHEDULED',
      participants: [
        { id: 'tbd1', resultText: null, isWinner: false, status: null, name: 'TBD' },
        { id: 'tbd2', resultText: null, isWinner: false, status: null, name: 'TBD' }
      ]
    },
    {
      id: 6,
      name: 'Semi 2',
      nextMatchId: 7,
      tournamentRoundText: '2',
      startTime: '2024-01-01',
      state: 'SCHEDULED',
      participants: [
        { id: 'tbd3', resultText: null, isWinner: false, status: null, name: 'TBD' },
        { id: 'tbd4', resultText: null, isWinner: false, status: null, name: 'TBD' }
      ]
    },
    // Final
    {
      id: 7,
      name: 'Final',
      nextMatchId: null,
      tournamentRoundText: '3',
      startTime: '2024-01-01',
      state: 'SCHEDULED',
      participants: [
        { id: 'tbd5', resultText: null, isWinner: false, status: null, name: 'TBD' },
        { id: 'tbd6', resultText: null, isWinner: false, status: null, name: 'TBD' }
      ]
    }
  ];

  // Initialize tournament with static bracket
  const initializeTournament = (data: TournamentData) => {
    setTournamentData(data);
    setIsComplete(false);
    setWinner(null);
    setMatches(staticBracket);
  };

  // Handle match result
  const handleMatchResult = (matchId: number, participantId: string) => {
    setMatches(prev => prev.map(match => {
      if (match.id === matchId) {
        const updatedParticipants = match.participants.map(participant => ({
          ...participant,
          isWinner: participant.id === participantId,
          resultText: participant.id === participantId ? 'W' : 'L',
          status: 'PLAYED' as const
        }));

        // Check if this is the final match
        const isFinal = match.nextMatchId === null;
        if (isFinal) {
          const winner = match.participants.find(p => p.id === participantId);
          if (winner) {
            setWinner({ id: winner.id, name: winner.name });
            setIsComplete(true);
          }
        }

        return {
          ...match,
          state: 'PLAYED' as const,
          participants: updatedParticipants
        };
      }
      return match;
    }));
  };

  // Initialize tournament on component mount
  useEffect(() => {
    setIsClient(true);
    initializeTournament(dummyData);
  }, []);

  // Pan functionality with global mouse events
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    setDragStart({ x: e.clientX - panX, y: e.clientY - panY });
  };

  // Global mouse move handler
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        setPanX(e.clientX - dragStart.x);
        setPanY(e.clientY - dragStart.y);
      }
    };

    const handleGlobalMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleGlobalMouseMove);
      document.addEventListener('mouseup', handleGlobalMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isDragging, dragStart]);

  const resetPan = () => {
    setPanX(0);
    setPanY(0);
  };

  const fitToView = () => {
    setZoomLevel(0.8);
    setPanX(-200);
    setPanY(-100);
  };


  // Simple match component
  const CustomMatch = ({ match }: { match: GLootMatch }) => {
    const handleParticipantClick = (participantId: string) => {
      if (match.state === 'SCHEDULED' && match.participants.length === 2) {
        handleMatchResult(match.id, participantId);
      }
    };

    return (
      <div style={{ border: '1px solid #ccc', padding: '10px', margin: '5px' }}>
        <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>{match.name}</div>
        {match.participants.map((participant) => (
          <div
            key={participant.id}
            style={{
              padding: '5px',
              margin: '2px',
              backgroundColor: participant.isWinner ? '#90EE90' : '#f0f0f0',
              cursor: match.state === 'SCHEDULED' ? 'pointer' : 'default',
              border: '1px solid #ddd'
            }}
            onClick={() => handleParticipantClick(participant.id)}
          >
            {participant.name} {participant.resultText && `(${participant.resultText})`}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="p-4 w-full mx-auto min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Single Elimination Tournament (G-Loot)</h1>
      

      {tournamentData && (
        <div>
          {/* Tournament Status */}
          <div className="mb-4 p-4 bg-gray-100 rounded-md">
            <h2 className="text-xl font-semibold mb-2">Tournament Status</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="font-medium">Total Players:</p>
                <p>{tournamentData.players.length}</p>
              </div>
              <div>
                <p className="font-medium">Total Matches:</p>
                <p>{matches.length}</p>
              </div>
              <div>
                <p className="font-medium">Status:</p>
                <p className={isComplete ? 'text-green-600 font-bold' : 'text-blue-600'}>
                  {isComplete ? 'Complete' : 'In Progress'}
                </p>
              </div>
              <div>
                <p className="font-medium">Winner:</p>
                <p className={winner ? 'text-green-600 font-bold' : 'text-gray-500'}>
                  {winner ? winner.name : 'TBD'}
                </p>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="mb-4 p-4 bg-blue-50 rounded-md">
            <h3 className="font-semibold text-blue-800 mb-2">How to Play:</h3>
            <p className="text-blue-700 text-sm">
              Click on any player name in the bracket to set them as the winner of that match. 
              The bracket will automatically advance and show the next round.
            </p>
          </div>

          {/* Zoom and Pan Controls */}
          <div style={{ margin: '10px 0', display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
              <button 
                onClick={() => setZoomLevel(prev => Math.max(0.5, prev - 0.1))}
                style={{ padding: '5px 10px', border: '1px solid #ccc', cursor: 'pointer' }}
              >
                Zoom Out
              </button>
              <span>Zoom: {Math.round(zoomLevel * 100)}%</span>
              <button 
                onClick={() => setZoomLevel(prev => Math.min(2, prev + 0.1))}
                style={{ padding: '5px 10px', border: '1px solid #ccc', cursor: 'pointer' }}
              >
                Zoom In
              </button>
              <button 
                onClick={() => setZoomLevel(1)}
                style={{ padding: '5px 10px', border: '1px solid #ccc', cursor: 'pointer' }}
              >
                Reset Zoom
              </button>
            </div>
            <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
              <button 
                onClick={() => setPanX(prev => prev - 50)}
                style={{ padding: '5px 10px', border: '1px solid #ccc', cursor: 'pointer' }}
              >
                ← Pan Left
              </button>
              <button 
                onClick={() => setPanX(prev => prev + 50)}
                style={{ padding: '5px 10px', border: '1px solid #ccc', cursor: 'pointer' }}
              >
                Pan Right →
              </button>
              <button 
                onClick={() => setPanY(prev => prev - 50)}
                style={{ padding: '5px 10px', border: '1px solid #ccc', cursor: 'pointer' }}
              >
                ↑ Pan Up
              </button>
              <button 
                onClick={() => setPanY(prev => prev + 50)}
                style={{ padding: '5px 10px', border: '1px solid #ccc', cursor: 'pointer' }}
              >
                ↓ Pan Down
              </button>
              <button 
                onClick={resetPan}
                style={{ padding: '5px 10px', border: '1px solid #ccc', cursor: 'pointer' }}
              >
                Reset Pan
              </button>
            </div>
            <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
              <button 
                onClick={fitToView}
                style={{ padding: '5px 10px', border: '1px solid #007bff', backgroundColor: '#007bff', color: 'white', cursor: 'pointer' }}
              >
                Fit to View
              </button>
            </div>
          </div>

          {/* G-Loot Tournament Bracket */}
          <div className="w-full overflow-hidden" style={{ 
            border: '1px solid #000', 
            padding: '10px', 
            margin: '20px 0',
            height: '70vh',
            minHeight: '500px',
            cursor: isDragging ? 'grabbing' : 'grab',
            position: 'relative',
            userSelect: 'none'
          }}
          onMouseDown={handleMouseDown}
          >
            {isClient && (
              <div style={{ 
                transform: `scale(${zoomLevel}) translate(${panX}px, ${panY}px)`,
                transformOrigin: 'top left',
                width: '2000px',
                height: '800px',
                position: 'absolute',
                top: '10px',
                left: '10px'
              }}>
                <SingleEliminationBracket
                  matches={matches}
                  matchComponent={CustomMatch}
                  svgWrapper={({ children, ...props }) => (
                    <SVGViewer 
                      width={2000} 
                      height={800} 
                      background="white"
                      {...props}
                    >
                      {children}
                    </SVGViewer>
                  )}
                />
              </div>
            )}
          </div>

          {/* Match Results Summary */}
          <div className="mt-6">
            <h2 className="text-xl font-semibold mb-4">Match Results</h2>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {matches.map((match) => (
                <div key={match.id} className={`text-sm p-2 rounded ${
                  match.state === 'PLAYED' ? 'bg-green-50' : 'bg-gray-50'
                }`}>
                  <span className="font-medium">{match.name}:</span>
                  {match.participants.map((participant, index) => (
                    <span key={participant.id} className="ml-2">
                      {participant.name}
                      {participant.resultText && (
                        <span className={`ml-1 font-bold ${
                          participant.isWinner ? 'text-green-600' : 'text-red-600'
                        }`}>
                          ({participant.resultText})
                        </span>
                      )}
                      {index < match.participants.length - 1 && ' vs '}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div> 
      )}

    </div>
  );
}