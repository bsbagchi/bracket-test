// Tournament data with different sizes
export const tournamentData = {
  small: {
    matches: [
      // Round 1 (4 matches)
      { id: "match-1-1", round: 1, player1: "Team Alpha", player2: "Team Beta", nextMatchId: "match-2-1" },
      { id: "match-1-2", round: 1, player1: "Team Gamma", player2: "Team Delta", nextMatchId: "match-2-1" },
      { id: "match-1-3", round: 1, player1: "Team Epsilon", player2: "Team Zeta", nextMatchId: "match-2-2" },
      { id: "match-1-4", round: 1, player1: "Team Eta", player2: "Team Theta", nextMatchId: "match-2-2" },

      // Round 2 (2 matches)
      { id: "match-2-1", round: 2, player1: "TBD", player2: "TBD", nextMatchId: "match-3-1" },
      { id: "match-2-2", round: 2, player1: "TBD", player2: "TBD", nextMatchId: "match-3-1" },

      // Final
      { id: "match-3-1", round: 3, player1: "TBD", player2: "TBD", nextMatchId: null },
    ]
  },

  medium: {
    matches: [
      // Round 1 (8 matches) - 16 teams
      { id: "match-1-1", round: 1, player1: "Team 1", player2: "Team 2", nextMatchId: "match-2-1" },
      { id: "match-1-2", round: 1, player1: "Team 3", player2: "Team 4", nextMatchId: "match-2-1" },
      { id: "match-1-3", round: 1, player1: "Team 5", player2: "Team 6", nextMatchId: "match-2-2" },
      { id: "match-1-4", round: 1, player1: "Team 7", player2: "Team 8", nextMatchId: "match-2-2" },
      { id: "match-1-5", round: 1, player1: "Team 9", player2: "Team 10", nextMatchId: "match-2-3" },
      { id: "match-1-6", round: 1, player1: "Team 11", player2: "Team 12", nextMatchId: "match-2-3" },
      { id: "match-1-7", round: 1, player1: "Team 13", player2: "Team 14", nextMatchId: "match-2-4" },
      { id: "match-1-8", round: 1, player1: "Team 15", player2: "Team 16", nextMatchId: "match-2-4" },

      // Round 2 (4 matches)
      { id: "match-2-1", round: 2, player1: "TBD", player2: "TBD", nextMatchId: "match-3-1" },
      { id: "match-2-2", round: 2, player1: "TBD", player2: "TBD", nextMatchId: "match-3-1" },
      { id: "match-2-3", round: 2, player1: "TBD", player2: "TBD", nextMatchId: "match-3-2" },
      { id: "match-2-4", round: 2, player1: "TBD", player2: "TBD", nextMatchId: "match-3-2" },

      // Round 3 (2 matches)
      { id: "match-3-1", round: 3, player1: "TBD", player2: "TBD", nextMatchId: "match-4-1" },
      { id: "match-3-2", round: 3, player1: "TBD", player2: "TBD", nextMatchId: "match-4-1" },

      // Final
      { id: "match-4-1", round: 4, player1: "TBD", player2: "TBD", nextMatchId: null },
    ]
  },

  large: {
    matches: [
      // Round 1 (32 matches)
      { id: "match-1-1", round: 1, player1: "Team 1", player2: "Team 2", nextMatchId: "match-2-1" },
      { id: "match-1-2", round: 1, player1: "Team 3", player2: "Team 4", nextMatchId: "match-2-1" },
      { id: "match-1-3", round: 1, player1: "Team 5", player2: "Team 6", nextMatchId: "match-2-2" },
      { id: "match-1-4", round: 1, player1: "Team 7", player2: "Team 8", nextMatchId: "match-2-2" },
      { id: "match-1-5", round: 1, player1: "Team 9", player2: "Team 10", nextMatchId: "match-2-3" },
      { id: "match-1-6", round: 1, player1: "Team 11", player2: "Team 12", nextMatchId: "match-2-3" },
      { id: "match-1-7", round: 1, player1: "Team 13", player2: "Team 14", nextMatchId: "match-2-4" },
      { id: "match-1-8", round: 1, player1: "Team 15", player2: "Team 16", nextMatchId: "match-2-4" },
      { id: "match-1-9", round: 1, player1: "Team 17", player2: "Team 18", nextMatchId: "match-2-5" },
      { id: "match-1-10", round: 1, player1: "Team 19", player2: "Team 20", nextMatchId: "match-2-5" },
      { id: "match-1-11", round: 1, player1: "Team 21", player2: "Team 22", nextMatchId: "match-2-6" },
      { id: "match-1-12", round: 1, player1: "Team 23", player2: "Team 24", nextMatchId: "match-2-6" },
      { id: "match-1-13", round: 1, player1: "Team 25", player2: "Team 26", nextMatchId: "match-2-7" },
      { id: "match-1-14", round: 1, player1: "Team 27", player2: "Team 28", nextMatchId: "match-2-7" },
      { id: "match-1-15", round: 1, player1: "Team 29", player2: "Team 30", nextMatchId: "match-2-8" },
      { id: "match-1-16", round: 1, player1: "Team 31", player2: "Team 32", nextMatchId: "match-2-8" },
      { id: "match-1-17", round: 1, player1: "Team 33", player2: "Team 34", nextMatchId: "match-2-9" },
      { id: "match-1-18", round: 1, player1: "Team 35", player2: "Team 36", nextMatchId: "match-2-9" },
      { id: "match-1-19", round: 1, player1: "Team 37", player2: "Team 38", nextMatchId: "match-2-10" },
      { id: "match-1-20", round: 1, player1: "Team 39", player2: "Team 40", nextMatchId: "match-2-10" },
      { id: "match-1-21", round: 1, player1: "Team 41", player2: "Team 42", nextMatchId: "match-2-11" },
      { id: "match-1-22", round: 1, player1: "Team 43", player2: "Team 44", nextMatchId: "match-2-11" },
      { id: "match-1-23", round: 1, player1: "Team 45", player2: "Team 46", nextMatchId: "match-2-12" },
      { id: "match-1-24", round: 1, player1: "Team 47", player2: "Team 48", nextMatchId: "match-2-12" },
      { id: "match-1-25", round: 1, player1: "Team 49", player2: "Team 50", nextMatchId: "match-2-13" },
      { id: "match-1-26", round: 1, player1: "Team 51", player2: "BYE", nextMatchId: "match-2-13" },
      { id: "match-1-27", round: 1, player1: "BYE", player2: "BYE", nextMatchId: "match-2-14" },
      { id: "match-1-28", round: 1, player1: "BYE", player2: "BYE", nextMatchId: "match-2-14" },
      { id: "match-1-29", round: 1, player1: "BYE", player2: "BYE", nextMatchId: "match-2-15" },
      { id: "match-1-30", round: 1, player1: "BYE", player2: "BYE", nextMatchId: "match-2-15" },
      { id: "match-1-31", round: 1, player1: "BYE", player2: "BYE", nextMatchId: "match-2-16" },
      { id: "match-1-32", round: 1, player1: "BYE", player2: "BYE", nextMatchId: "match-2-16" },

      // Round 2 (16 matches)
      { id: "match-2-1", round: 2, player1: "TBD", player2: "TBD", nextMatchId: "match-3-1" },
      { id: "match-2-2", round: 2, player1: "TBD", player2: "TBD", nextMatchId: "match-3-1" },
      { id: "match-2-3", round: 2, player1: "TBD", player2: "TBD", nextMatchId: "match-3-2" },
      { id: "match-2-4", round: 2, player1: "TBD", player2: "TBD", nextMatchId: "match-3-2" },
      { id: "match-2-5", round: 2, player1: "TBD", player2: "TBD", nextMatchId: "match-3-3" },
      { id: "match-2-6", round: 2, player1: "TBD", player2: "TBD", nextMatchId: "match-3-3" },
      { id: "match-2-7", round: 2, player1: "TBD", player2: "TBD", nextMatchId: "match-3-4" },
      { id: "match-2-8", round: 2, player1: "TBD", player2: "TBD", nextMatchId: "match-3-4" },
      { id: "match-2-9", round: 2, player1: "TBD", player2: "TBD", nextMatchId: "match-3-5" },
      { id: "match-2-10", round: 2, player1: "TBD", player2: "TBD", nextMatchId: "match-3-5" },
      { id: "match-2-11", round: 2, player1: "TBD", player2: "TBD", nextMatchId: "match-3-6" },
      { id: "match-2-12", round: 2, player1: "TBD", player2: "TBD", nextMatchId: "match-3-6" },
      { id: "match-2-13", round: 2, player1: "TBD", player2: "TBD", nextMatchId: "match-3-7" },
      { id: "match-2-14", round: 2, player1: "TBD", player2: "TBD", nextMatchId: "match-3-7" },
      { id: "match-2-15", round: 2, player1: "TBD", player2: "TBD", nextMatchId: "match-3-8" },
      { id: "match-2-16", round: 2, player1: "TBD", player2: "TBD", nextMatchId: "match-3-8" },

      // Round 3 (8 matches)
      { id: "match-3-1", round: 3, player1: "TBD", player2: "TBD", nextMatchId: "match-4-1" },
      { id: "match-3-2", round: 3, player1: "TBD", player2: "TBD", nextMatchId: "match-4-1" },
      { id: "match-3-3", round: 3, player1: "TBD", player2: "TBD", nextMatchId: "match-4-2" },
      { id: "match-3-4", round: 3, player1: "TBD", player2: "TBD", nextMatchId: "match-4-2" },
      { id: "match-3-5", round: 3, player1: "TBD", player2: "TBD", nextMatchId: "match-4-3" },
      { id: "match-3-6", round: 3, player1: "TBD", player2: "TBD", nextMatchId: "match-4-3" },
      { id: "match-3-7", round: 3, player1: "TBD", player2: "TBD", nextMatchId: "match-4-4" },
      { id: "match-3-8", round: 3, player1: "TBD", player2: "TBD", nextMatchId: "match-4-4" },

      // Round 4 (4 matches)
      { id: "match-4-1", round: 4, player1: "TBD", player2: "TBD", nextMatchId: "match-5-1" },
      { id: "match-4-2", round: 4, player1: "TBD", player2: "TBD", nextMatchId: "match-5-1" },
      { id: "match-4-3", round: 4, player1: "TBD", player2: "TBD", nextMatchId: "match-5-2" },
      { id: "match-4-4", round: 4, player1: "TBD", player2: "TBD", nextMatchId: "match-5-2" },

      // Round 5 (2 matches)
      { id: "match-5-1", round: 5, player1: "TBD", player2: "TBD", nextMatchId: "match-6-1" },
      { id: "match-5-2", round: 5, player1: "TBD", player2: "TBD", nextMatchId: "match-6-1" },

      // Final
      { id: "match-6-1", round: 6, player1: "TBD", player2: "TBD", nextMatchId: null },
    ]
  }
}

// Tournament size options
export const tournamentSizes = {
  small: { name: "Small (8 teams)", matches: 7, rounds: 3 },
  medium: { name: "Medium (16 teams)", matches: 15, rounds: 4 },
  large: { name: "Large (64 teams)", matches: 63, rounds: 6 }
}
