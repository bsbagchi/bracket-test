declare module '@g-loot/react-tournament-brackets' {
  import { ReactNode } from 'react';

  export interface Match {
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

  export interface SingleEliminationBracketProps {
    matches: Match[];
    matchComponent?: React.ComponentType<{ match: Match }>;
    svgWrapper?: React.ComponentType<{ children: ReactNode; [key: string]: any }>;
  }

  export const SingleEliminationBracket: React.FC<SingleEliminationBracketProps>;
  export const SVGViewer: React.FC<{ 
    children: ReactNode; 
    width?: number; 
    height?: number; 
    [key: string]: any 
  }>;
}
