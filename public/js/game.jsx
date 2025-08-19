class RockPaperScissorsGame {
  constructor() {
    this.choices = {
      rock: { emoji: "🪨", name: "Piedra" },
      paper: { emoji: "📄", name: "Papel" },
      scissors: { emoji: "✂️", name: "Tijera" },
      lizard: { emoji: "🦎", name: "Lagarto" },
      spock: { emoji: "🖖", name: "Spock" },
    }

    this.rules = {
      rock: ["lizard", "scissors"],
      paper: ["rock", "spock"],
      scissors: ["paper", "lizard"],
      lizard: ["spock", "paper"],
      spock: ["scissors", "rock"],
    }

    this.playerScore = 0
    this.computerScore = 0
    this.gameActive = true

    this.initializeGame()
  }

  initializeGame() {
    this.bindEvents()
    this.updateScore()
    this.addHoverEffects()
  }

  bindEvents() {
    // Eventos para las cartas de selección
    const selectionCards = document.querySelectorAll(".selection-cards .card")
    selectionCards.forEach((card) => {
      card.addEventListener("click", (e) => {
        if (!this.gameActive) return

        const choice = card.dataset.choice
        this.playRound(choice)
      })
    })

    // Evento para el botón de reset
    const resetBtn = document.getElementById("reset-game")
    resetBtn.addEventListener("click", () => {
      this.resetGame()
    })
  }

  playRound(playerChoice) {
    this.gameActive = false

    // Limpiar selecciones anteriores
    this.clearPreviousSelections()

    // Marcar la carta seleccionada
    const selectedCard = document.querySelector(`[data-choice="${playerChoice}"]`)
    selectedCard.classList.add("selected")

    // Generar elección de la computadora
    const computerChoice = this.getRandomChoice()

    // Mostrar las elecciones con animación
    this.showChoices(playerChoice, computerChoice)

    // Determinar el ganador después de la animación
    setTimeout(() => {
      const result = this.determineWinner(playerChoice, computerChoice)
      this.updateScore()
      this.showResult(result, playerChoice, computerChoice)

      // Reactivar el juego después de mostrar el resultado
      setTimeout(() => {
        this.gameActive = true
        document.getElementById("reset-game").style.display = "block"
      }, 1000)
    }, 1500)
  }

  clearPreviousSelections() {
    // Limpiar cartas seleccionadas
    document.querySelectorAll(".card.selected").forEach((card) => {
      card.classList.remove("selected")
    })

    // Resetear cartas de batalla
    const battleCards = document.querySelectorAll(".battle-card")
    battleCards.forEach((card) => {
      card.classList.remove("show-choice")
      const cardInner = card.querySelector(".card-inner")
      cardInner.innerHTML = `
                <div class="card-back">
                    <span class="label">${card.id === "player-choice" ? "Tu elección" : "Computadora"}</span>
                    <span class="question">?</span>
                </div>
            `
    })

    // Limpiar mensaje de resultado
    document.getElementById("result-message").textContent = ""
    document.getElementById("result-message").className = "result-message"
    document.getElementById("reset-game").style.display = "none"
  }

  getRandomChoice() {
    const choiceKeys = Object.keys(this.choices)
    const randomIndex = Math.floor(Math.random() * choiceKeys.length)
    return choiceKeys[randomIndex]
  }

  showChoices(playerChoice, computerChoice) {
    // Mostrar elección del jugador
    setTimeout(() => {
      this.updateBattleCard("player-choice", playerChoice)
    }, 500)

    // Mostrar elección de la computadora
    setTimeout(() => {
      this.updateBattleCard("computer-choice", computerChoice)
    }, 1000)
  }

  updateBattleCard(cardId, choice) {
    const card = document.getElementById(cardId)
    const cardInner = card.querySelector(".card-inner")

    cardInner.innerHTML = `
            <div class="card-back">
                <span class="label">${cardId === "player-choice" ? "Tu elección" : "Computadora"}</span>
                <span class="question">?</span>
            </div>
            <div class="card-front">
                <span class="emoji">${this.choices[choice].emoji}</span>
                <span class="name">${this.choices[choice].name}</span>
            </div>
        `

    card.classList.add("show-choice")
  }

  determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
      return "tie"
    }

    if (this.rules[playerChoice].includes(computerChoice)) {
      this.playerScore++
      return "win"
    } else {
      this.computerScore++
      return "lose"
    }
  }

  showResult(result, playerChoice, computerChoice) {
    const resultMessage = document.getElementById("result-message")
    let message = ""

    switch (result) {
      case "win":
        message = `¡Ganaste! ${this.choices[playerChoice].name} vence a ${this.choices[computerChoice].name}`
        resultMessage.className = "result-message win"
        break
      case "lose":
        message = `¡Perdiste! ${this.choices[computerChoice].name} vence a ${this.choices[playerChoice].name}`
        resultMessage.className = "result-message lose"
        break
      case "tie":
        message = `¡Empate! Ambos eligieron ${this.choices[playerChoice].name}`
        resultMessage.className = "result-message tie"
        break
    }

    resultMessage.textContent = message
  }

  updateScore() {
    document.getElementById("player-score").textContent = this.playerScore
    document.getElementById("computer-score").textContent = this.computerScore
  }

  resetGame() {
    this.playerScore = 0
    this.computerScore = 0
    this.gameActive = true

    this.clearPreviousSelections()
    this.updateScore()

    document.getElementById("reset-game").style.display = "none"
  }

  addHoverEffects() {
    const selectionCards = document.querySelectorAll(".selection-cards .card")
    selectionCards.forEach((card) => {
      card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-5px) scale(1.02)"
        card.style.transition = "transform 0.2s ease"
      })

      card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0) scale(1)"
      })
    })
  }
}

// Inicializar el juego cuando se carga la página
document.addEventListener("DOMContentLoaded", () => {
  new RockPaperScissorsGame()
})
