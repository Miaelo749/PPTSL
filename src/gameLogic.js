// Lógica del juego separada para mejor organización
export class GameRules {
  static choices = {
    rock: { emoji: "🪨", name: "Piedra" },
    paper: { emoji: "📄", name: "Papel" },
    scissors: { emoji: "✂️", name: "Tijera" },
    lizard: { emoji: "🦎", name: "Lagarto" },
    spock: { emoji: "🖖", name: "Spock" },
  }

  static rules = {
    rock: ["lizard", "scissors"], // Piedra aplasta Lagarto y rompe Tijera
    paper: ["rock", "spock"], // Papel cubre Piedra y desautoriza Spock
    scissors: ["paper", "lizard"], // Tijera corta Papel y decapita Lagarto
    lizard: ["spock", "paper"], // Lagarto envenena Spock y come Papel
    spock: ["scissors", "rock"], // Spock rompe Tijera y vaporiza Piedra
  }

  static getWinningMessage(winner, loser) {
    const messages = {
      "rock-lizard": "Piedra aplasta Lagarto",
      "rock-scissors": "Piedra rompe Tijera",
      "paper-rock": "Papel cubre Piedra",
      "paper-spock": "Papel desautoriza Spock",
      "scissors-paper": "Tijera corta Papel",
      "scissors-lizard": "Tijera decapita Lagarto",
      "lizard-spock": "Lagarto envenena Spock",
      "lizard-paper": "Lagarto come Papel",
      "spock-scissors": "Spock rompe Tijera",
      "spock-rock": "Spock vaporiza Piedra",
    }

    return messages[`${winner}-${loser}`] || `${this.choices[winner].name} vence a ${this.choices[loser].name}`
  }

  static determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
      return { result: "tie", message: "Empate" }
    }

    if (this.rules[playerChoice].includes(computerChoice)) {
      return {
        result: "win",
        message: this.getWinningMessage(playerChoice, computerChoice),
      }
    } else {
      return {
        result: "lose",
        message: this.getWinningMessage(computerChoice, playerChoice),
      }
    }
  }
}
