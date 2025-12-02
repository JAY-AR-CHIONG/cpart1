"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import ChallengeCard from "@/components/challenge-card"
import Challenge1 from "@/components/challenges/challenge-1"
import Challenge2 from "@/components/challenges/challenge-2"
import FinalChallenge from "@/components/challenges/final-challenge"
import Congratulations from "@/components/congratulations"

type ChallengeState = "home" | "challenge1" | "challenge2" | "final" | "complete"

export default function Home() {
  const [state, setState] = useState<ChallengeState>("home")
  const [challenge1Complete, setChallenge1Complete] = useState(false)
  const [challenge2Complete, setChallenge2Complete] = useState(false)
  const [finalComplete, setFinalComplete] = useState(false)
  const [showCongrats, setShowCongrats] = useState(false)

  useEffect(() => {
    setShowCongrats(false)
  }, [])

  const handleChallenge1Complete = () => {
    setChallenge1Complete(true)
    setState("challenge2")
  }

  const handleChallenge2Complete = () => {
    setState("final")
    setChallenge2Complete(true)
  }

  const handleFinalComplete = () => {
    setFinalComplete(true)
    setShowCongrats(true)
    setState("complete")
  }

  return (
    <main className="min-h-screen flex flex-col relative z-10">
      {showCongrats && <Congratulations />}

      {state === "home" && (
        <>
          <Header />
          <div className="flex-1 flex items-center justify-center px-4 py-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl w-full">
              <div
                onClick={() => setState("challenge1")}
                className="cursor-pointer transform transition-transform hover:scale-105"
              >
                <ChallengeCard
                  number={1}
                  title="Symmetric Encryption (AES)"
                  locked={false}
                  completed={challenge1Complete}
                />
              </div>
              <div
                onClick={() => challenge1Complete && setState("challenge2")}
                className={
                  challenge1Complete ? "cursor-pointer transform transition-transform hover:scale-105" : "opacity-50"
                }
              >
                <ChallengeCard
                  number={2}
                  title="Asymmetric Encryption (RSA)"
                  locked={!challenge1Complete}
                  completed={challenge2Complete}
                />
              </div>
              <div
                onClick={() => challenge2Complete && setState("final")}
                className={
                  challenge2Complete ? "cursor-pointer transform transition-transform hover:scale-105" : "opacity-50"
                }
              >
                <ChallengeCard
                  number={3}
                  title="Final Challenge"
                  locked={!challenge2Complete}
                  completed={finalComplete}
                />
              </div>
            </div>
          </div>
        </>
      )}

      {state === "challenge1" && <Challenge1 onComplete={handleChallenge1Complete} onBack={() => setState("home")} />}

      {state === "challenge2" && <Challenge2 onComplete={handleChallenge2Complete} onBack={() => setState("home")} />}

      {state === "final" && <FinalChallenge onComplete={handleFinalComplete} onBack={() => setState("home")} />}

      {state === "complete" && (
        <div className="flex-1 flex items-center justify-center px-4">
          <div className="text-center">
            <h1
              className="text-4xl md:text-6xl font-bold text-foreground mb-4 glitch"
              data-text="ALL CHALLENGES COMPLETE"
            >
              ALL CHALLENGES COMPLETE
            </h1>
            <p className="text-secondary mb-8 text-lg">
              You have successfully decrypted all levels and obtained the final flag!
            </p>
            <button
              onClick={() => {
                setState("home")
                setShowCongrats(false)
              }}
              className="button-cyber"
            >
              Return to Home
            </button>
          </div>
        </div>
      )}
    </main>
  )
}
