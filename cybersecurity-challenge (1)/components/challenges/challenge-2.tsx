"use client"

import { useState } from "react"

const CORRECT_KEY = "DIGITALSIGNITURE"

interface Challenge2Props {
  onComplete: () => void
  onBack: () => void
}

export default function Challenge2({ onComplete, onBack }: Challenge2Props) {
  const [keyInput, setKeyInput] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [showError, setShowError] = useState(false)

  const encryptedText =
    "cvkXbvdqrKpZsMTgVzOH552G7ZbPzg1Cx84opxzyRUZO3rbFs4p5M28hIy3yDL2MIvYoR+9yr2dBM1vEcA51TN65/3GQTAWAN1AhD8VRH6RwJ5YGYuNQpKic+pStBc9I"

  const handleSubmit = () => {
    setSubmitted(true)
    const upperInput = keyInput.toUpperCase().trim()

    if (upperInput === CORRECT_KEY) {
      setIsCorrect(true)
      setShowError(false)
    } else {
      setIsCorrect(false)
      setShowError(true)
    }
  }

  return (
    <main className="min-h-screen flex flex-col relative z-10">
      <header className="border-b-2 border-foreground py-6 px-4 cyber-glow">
        <button onClick={onBack} className="text-secondary hover:text-foreground transition-colors mb-4 text-sm">
          {"< "}BACK TO HOME
        </button>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground glitch" data-text="CHALLENGE 2: RSA">
          CHALLENGE 2: RSA
        </h1>
      </header>

      <div className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-2xl w-full border-2 border-foreground cyber-glow p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">DECRYPT THE NEXT LAYER</h2>
            <p className="text-secondary mb-6">
              Answer the question below to obtain the AES key. Then decrypt this encrypted text using AES-128.
            </p>

            <p className="text-secondary mb-6">AES Encrypted Text:</p>
            <div className="bg-muted border border-foreground p-4 mb-6 rounded-sm">
              <p className="text-sm text-foreground font-mono break-all">{encryptedText}</p>
            </div>

            <div className="mb-8 bg-muted border border-foreground p-6 rounded-sm">
              <h3 className="text-lg font-bold text-foreground mb-4">🔑 SECURITY QUESTION</h3>
              <p className="text-foreground mb-4">
                In modern cryptography, which mechanism involves attaching a unique digital verification to a message or
                document, allowing the recipient to verify both the authenticity of the sender and the integrity of the
                content, ensuring that it has not been altered during transmission?
              </p>
              <div className="text-sm text-secondary">
                <p>• Answer is 16 letters</p>
                <p>• Use ALL CAPS</p>
                <p>• Use the answer as the AES key</p>
                <p>• No Space</p>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-foreground text-sm font-bold mb-2">ENTER YOUR KEY</label>
              <input
                type="text"
                value={keyInput}
                onChange={(e) => {
                  setKeyInput(e.target.value)
                  setShowError(false)
                }}
                placeholder=""
                className="w-full"
                disabled={isCorrect}
              />
            </div>

            {showError && (
              <div className="mb-6 border-2 border-accent p-4 text-accent">
                <p className="text-sm font-bold">❌ INCORRECT KEY</p>
                <p className="text-xs mt-1">The key must be exactly 16 letters and in ALL CAPS.</p>
              </div>
            )}

            {isCorrect && (
              <div className="mb-6 border-2 border-secondary p-4 text-secondary">
                <p className="text-sm font-bold">✓ CORRECT!</p>
                <p className="text-xs mt-1">You have successfully cracked Challenge 2!</p>
              </div>
            )}

            <div className="flex gap-4">
              <button
                onClick={handleSubmit}
                disabled={isCorrect || keyInput.length === 0}
                className="button-cyber flex-1"
              >
                {isCorrect ? "✓ UNLOCKED" : "SUBMIT KEY"}
              </button>
              {isCorrect && (
                <button onClick={onComplete} className="button-cyber flex-1 border-secondary text-secondary">
                  COMPLETE MISSION
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
