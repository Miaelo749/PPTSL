// Configuración del juego
export const gameConfig = {
  animationDuration: 600,
  resultDisplayTime: 2000,
  cardFlipDelay: 500,
  maxScore: 10,
  sounds: {
    cardFlip: "/sounds/card-flip.mp3",
    win: "/sounds/win.mp3",
    lose: "/sounds/lose.mp3",
    tie: "/sounds/tie.mp3",
  },
  themes: {
    classic: {
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      cardColor: "#ffffff",
      accentColor: "#007bff",
    },
    dark: {
      background: "linear-gradient(135deg, #2c3e50 0%, #34495e 100%)",
      cardColor: "#34495e",
      accentColor: "#e74c3c",
    },
    neon: {
      background: "linear-gradient(135deg, #0f0f23 0%, #1a1a2e 100%)",
      cardColor: "#16213e",
      accentColor: "#00ff88",
    },
  },
}
