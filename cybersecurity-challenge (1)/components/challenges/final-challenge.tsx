"use client"

import { useState } from "react"

const FINAL_FLAG = "DATAENCRYPTION"

interface FinalChallengeProps {
  onComplete: () => void
  onBack: () => void
}

export default function FinalChallenge({ onComplete, onBack }: FinalChallengeProps) {
  const [flagInput, setFlagInput] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [showError, setShowError] = useState(false)

  const handleSubmit = () => {
    setSubmitted(true)
    const upperInput = flagInput.toUpperCase().trim()

    if (upperInput === FINAL_FLAG) {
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
        <h1 className="text-4xl md:text-5xl font-bold text-foreground glitch" data-text="FINAL CHALLENGE">
          FINAL CHALLENGE
        </h1>
      </header>

      <div className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-2xl w-full border-2 border-foreground cyber-glow p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">DECRYPT THE FINAL MESSAGE</h2>

            <div className="mb-8 bg-muted border border-foreground p-6 rounded-sm">
              <h3 className="text-lg font-bold text-foreground mb-4">🔐 FINAL INSTRUCTIONS</h3>
              <p className="text-foreground mb-4">Follow these steps to unlock the final question:</p>
              <ol className="text-secondary space-y-3 text-sm">
                <li>
                  1. Go to:{" "}
                  <a
                    href="https://www.devglan.com/online-tools/rsa-encryption-decryption"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-secondary hover:text-foreground transition-colors underline"
                  >
                    anycrypt.com/crypto/rsa
                  </a>
                </li>
                <li>2. Use the private key from Challenge 1</li>
                <li>
                  3. Use the encrypted text from Challenge 2
                  
                </li>
                <li>4. Decrypt the RSA message</li>
                <li>5. The result will contain the final link - click it to reveal the final question</li>
                <li>6. Enter the flag below to complete the challenge</li>
              </ol>
            </div>

            <div className="mb-6">
              <label className="block text-foreground text-sm font-bold mb-2">ENTER FINAL FLAG</label>
              <input
                type="text"
                value={flagInput}
                onChange={(e) => {
                  setFlagInput(e.target.value)
                  setShowError(false)
                }}
                placeholder=""
                className="w-full"
                disabled={isCorrect}
              />
            </div>

            {showError && (
              <div className="mb-6 border-2 border-accent p-4 text-accent">
                <p className="text-sm font-bold">❌ INCORRECT FLAG</p>
                <p className="text-xs mt-1">The flag must be correct to proceed. Check your work!</p>
              </div>
            )}

            {isCorrect && (
              <div className="mb-6 border-2 border-secondary p-4 text-secondary">
                <p className="text-sm font-bold">✓ CORRECT!</p>
                <p className="text-xs mt-1">You have successfully completed the final challenge!</p>
              </div>
            )}

            <div className="flex gap-4">
              <button
                onClick={handleSubmit}
                disabled={isCorrect || flagInput.length === 0}
                className="button-cyber flex-1"
              >
                {isCorrect ? "✓ UNLOCKED" : "SUBMIT FLAG"}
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
