// Animaciones y efectos visuales
class GameAnimations {
  static addCardHoverEffect(card) {
    card.addEventListener("mouseenter", () => {
      card.style.transform = "translateY(-10px) scale(1.05)"
    })

    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0) scale(1)"
    })
  }

  static flipCard(cardElement, delay = 0) {
    return new Promise((resolve) => {
      setTimeout(() => {
        cardElement.classList.add("flip")
        setTimeout(resolve, 600)
      }, delay)
    })
  }

  static highlightWinner(cardElement) {
    cardElement.style.boxShadow = "0 0 20px #28a745"
    cardElement.style.border = "3px solid #28a745"

    setTimeout(() => {
      cardElement.style.boxShadow = ""
      cardElement.style.border = ""
    }, 2000)
  }

  static shakeLoser(cardElement) {
    cardElement.style.animation = "shake 0.5s ease-in-out"

    setTimeout(() => {
      cardElement.style.animation = ""
    }, 500)
  }

  static createParticleEffect(x, y, color) {
    for (let i = 0; i < 10; i++) {
      const particle = document.createElement("div")
      particle.style.position = "absolute"
      particle.style.left = x + "px"
      particle.style.top = y + "px"
      particle.style.width = "4px"
      particle.style.height = "4px"
      particle.style.backgroundColor = color
      particle.style.borderRadius = "50%"
      particle.style.pointerEvents = "none"
      particle.style.zIndex = "1000"

      document.body.appendChild(particle)

      const angle = (Math.PI * 2 * i) / 10
      const velocity = 2 + Math.random() * 3

      let posX = x
      let posY = y
      let opacity = 1

      const animate = () => {
        posX += Math.cos(angle) * velocity
        posY += Math.sin(angle) * velocity
        opacity -= 0.02

        particle.style.left = posX + "px"
        particle.style.top = posY + "px"
        particle.style.opacity = opacity

        if (opacity > 0) {
          requestAnimationFrame(animate)
        } else {
          document.body.removeChild(particle)
        }
      }

      animate()
    }
  }
}

GameAnimations.initializeStyles = () => {
  if (!document.getElementById("game-animations-styles")) {
    const style = document.createElement("style")
    style.id = "game-animations-styles"
    style.textContent = `
      @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
      }
      
      .flip {
        transform: rotateY(180deg);
        transition: transform 0.6s;
      }
    `
    document.head.appendChild(style)
  }
}

if (typeof document !== "undefined") {
  GameAnimations.initializeStyles()
}

export default GameAnimations
export { GameAnimations }
