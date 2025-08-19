"use client"

import { useEffect } from "react"

export default function Page() {
  useEffect(() => {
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
        const selectionCards = document.querySelectorAll(".selection-cards .card")
        selectionCards.forEach((card) => {
          card.addEventListener("click", (e) => {
            if (!this.gameActive) return
            const choice = card.dataset.choice
            this.playRound(choice)
          })
        })

        const resetBtn = document.getElementById("reset-game")
        if (resetBtn) {
          resetBtn.addEventListener("click", () => {
            this.resetGame()
          })
        }
      }

      playRound(playerChoice) {
        this.gameActive = false
        this.clearPreviousSelections()

        const selectedCard = document.querySelector(`[data-choice="${playerChoice}"]`)
        if (selectedCard) {
          selectedCard.classList.add("selected")
        }

        const computerChoice = this.getRandomChoice()
        this.showChoices(playerChoice, computerChoice)

        setTimeout(() => {
          const result = this.determineWinner(playerChoice, computerChoice)
          this.updateScore()
          this.showResult(result, playerChoice, computerChoice)

          setTimeout(() => {
            this.gameActive = true
            const resetBtn = document.getElementById("reset-game")
            if (resetBtn) {
              resetBtn.style.display = "block"
            }
          }, 1000)
        }, 1500)
      }

      clearPreviousSelections() {
        document.querySelectorAll(".card.selected").forEach((card) => {
          card.classList.remove("selected")
        })

        const battleCards = document.querySelectorAll(".battle-card")
        battleCards.forEach((card) => {
          card.classList.remove("show-choice", "expanded")
          const cardContent = card.querySelector(".card-content")
          if (cardContent) {
            cardContent.innerHTML = `
              <span class="label">${card.id === "player-choice" ? "Tu elección" : "Computadora"}</span>
              <span class="question">?</span>
            `
          }
        })

        const resultMessage = document.getElementById("result-message")
        if (resultMessage) {
          resultMessage.textContent = ""
          resultMessage.className = "result-message"
        }

        const resetBtn = document.getElementById("reset-game")
        if (resetBtn) {
          resetBtn.style.display = "none"
        }
      }

      getRandomChoice() {
        const choiceKeys = Object.keys(this.choices)
        const randomIndex = Math.floor(Math.random() * choiceKeys.length)
        return choiceKeys[randomIndex]
      }

      showChoices(playerChoice, computerChoice) {
        setTimeout(() => {
          this.updateBattleCard("player-choice", playerChoice)
        }, 500)

        setTimeout(() => {
          this.updateBattleCard("computer-choice", computerChoice)
        }, 1000)
      }

      updateBattleCard(cardId, choice) {
        const card = document.getElementById(cardId)
        if (!card) return

        const cardContent = card.querySelector(".card-content")
        if (cardContent) {
          cardContent.innerHTML = `
            <span class="emoji">${this.choices[choice].emoji}</span>
            <span class="name">${this.choices[choice].name}</span>
          `
        }

        card.classList.add("expanded")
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
        if (!resultMessage) return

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
        const playerScoreEl = document.getElementById("player-score")
        const computerScoreEl = document.getElementById("computer-score")

        if (playerScoreEl) playerScoreEl.textContent = this.playerScore
        if (computerScoreEl) computerScoreEl.textContent = this.computerScore
      }

      resetGame() {
        this.playerScore = 0
        this.computerScore = 0
        this.gameActive = true

        this.clearPreviousSelections()
        this.updateScore()

        const resetBtn = document.getElementById("reset-game")
        if (resetBtn) {
          resetBtn.style.display = "none"
        }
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

    // Initialize game
    new RockPaperScissorsGame()
  }, [])

  return (
    <div className="game-container">
      <style jsx>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .game-container {
          background: rgba(255, 255, 255, 0.95);
          border-radius: 20px;
          padding: 2rem;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          max-width: 1000px;
          width: 90%;
          text-align: center;
        }

        .game-title {
          font-size: 2.5rem;
          color: #333;
          margin-bottom: 1rem;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
        }

        .game-subtitle {
          font-size: 1.2rem;
          color: #666;
          margin-bottom: 2rem;
        }

        .selection-cards {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 3rem;
          flex-wrap: wrap;
        }

        .card {
          background: white;
          border-radius: 15px;
          padding: 1.5rem;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
          cursor: pointer;
          transition: all 0.3s ease;
          border: 3px solid transparent;
          min-width: 120px;
        }

        .card:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
        }

        .card.selected {
          border-color: #4CAF50;
          background: #f8fff8;
        }

        .card .emoji {
          font-size: 3rem;
          display: block;
          margin-bottom: 0.5rem;
        }

        .card .name {
          font-size: 1rem;
          font-weight: 600;
          color: #333;
        }

        .battle-section {
          margin: 3rem 0;
        }

        .battle-cards {
          display: flex;
          justify-content: center;
          gap: 3rem;
          margin-bottom: 2rem;
        }

        .battle-card {
          width: 200px;
          height: 250px;
          background: #6c5ce7;
          border-radius: 15px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
          transition: all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          transform-origin: center;
        }

        .battle-card.expanded {
          transform: scale(1.15);
          background: white;
          border: 3px solid #4CAF50;
          box-shadow: 0 15px 40px rgba(76, 175, 80, 0.3);
        }

        .card-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          color: white;
          transition: all 0.5s ease;
        }

        .battle-card.expanded .card-content {
          color: #333;
        }

        .card-content .label {
          font-size: 1rem;
          margin-bottom: 1rem;
          font-weight: 600;
        }

        .card-content .question {
          font-size: 4rem;
          font-weight: bold;
        }

        .card-content .emoji {
          font-size: 4rem;
          margin-bottom: 1rem;
          animation: bounceIn 0.6s ease;
        }

        .card-content .name {
          font-size: 1.2rem;
          font-weight: 600;
          animation: fadeInUp 0.6s ease 0.2s both;
        }

        @keyframes bounceIn {
          0% {
            transform: scale(0.3);
            opacity: 0;
          }
          50% {
            transform: scale(1.05);
          }
          70% {
            transform: scale(0.9);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        @keyframes fadeInUp {
          0% {
            transform: translateY(20px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .scoreboard {
          background: #f8f9fa;
          border-radius: 15px;
          padding: 1.5rem;
          margin: 2rem 0;
          display: flex;
          justify-content: space-around;
          align-items: center;
        }

        .score-item {
          text-align: center;
        }

        .score-label {
          font-size: 1rem;
          color: #666;
          margin-bottom: 0.5rem;
        }

        .score-value {
          font-size: 2rem;
          font-weight: bold;
          color: #333;
        }

        .result-message {
          font-size: 1.5rem;
          font-weight: bold;
          margin: 2rem 0;
          padding: 1rem;
          border-radius: 10px;
          min-height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .result-message.win {
          background: #d4edda;
          color: #155724;
          border: 2px solid #c3e6cb;
        }

        .result-message.lose {
          background: #f8d7da;
          color: #721c24;
          border: 2px solid #f5c6cb;
        }

        .result-message.tie {
          background: #fff3cd;
          color: #856404;
          border: 2px solid #ffeaa7;
        }

        .reset-button {
          background: #6c5ce7;
          color: white;
          border: none;
          padding: 1rem 2rem;
          font-size: 1.1rem;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: none;
        }

        .reset-button:hover {
          background: #5a4fcf;
          transform: translateY(-2px);
        }

        @media (max-width: 768px) {
          .game-container {
            padding: 1rem;
          }
          
          .selection-cards {
            gap: 0.5rem;
          }
          
          .card {
            padding: 1rem;
            min-width: 100px;
          }
          
          .card .emoji {
            font-size: 2rem;
          }
          
          .battle-cards {
            gap: 1rem;
          }
          
          .battle-card {
            width: 150px;
            height: 200px;
          }
        }
      `}</style>

      <h1 className="game-title">🎮 Piedra, Papel, Tijera, Lagarto, Spock</h1>
      <p className="game-subtitle">¡Elige tu carta y desafía a la computadora!</p>

      <div className="selection-cards">
        <div className="card" data-choice="rock">
          <span className="emoji">🪨</span>
          <span className="name">Piedra</span>
        </div>
        <div className="card" data-choice="paper">
          <span className="emoji">📄</span>
          <span className="name">Papel</span>
        </div>
        <div className="card" data-choice="scissors">
          <span className="emoji">✂️</span>
          <span className="name">Tijera</span>
        </div>
        <div className="card" data-choice="lizard">
          <span className="emoji">🦎</span>
          <span className="name">Lagarto</span>
        </div>
        <div className="card" data-choice="spock">
          <span className="emoji">🖖</span>
          <span className="name">Spock</span>
        </div>
      </div>

      <div className="battle-section">
        <div className="battle-cards">
          <div className="battle-card" id="player-choice">
            <div className="card-content">
              <span className="label">Tu elección</span>
              <span className="question">?</span>
            </div>
          </div>
          <div className="battle-card" id="computer-choice">
            <div className="card-content">
              <span className="label">Computadora</span>
              <span className="question">?</span>
            </div>
          </div>
        </div>
      </div>

      <div className="scoreboard">
        <div className="score-item">
          <div className="score-label">Tu puntuación</div>
          <div className="score-value" id="player-score">
            0
          </div>
        </div>
        <div className="score-item">
          <div className="score-label">Computadora</div>
          <div className="score-value" id="computer-score">
            0
          </div>
        </div>
      </div>

      <div className="result-message" id="result-message"></div>

      <button className="reset-button" id="reset-game">
        🔄 Nuevo Juego
      </button>
    </div>
  )
}
