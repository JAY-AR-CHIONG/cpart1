export default function Header() {
  return (
    <header className="border-b-2 border-foreground py-8 px-4 cyber-glow">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2 glitch" data-text="CYBERCRYPT CHALLENGE">
          CYBERCRYPT CHALLENGE
        </h1>
        <p className="text-secondary text-xl tracking-widest uppercase">{"> "}Decrypt. Break. Unlock.</p>
      </div>
    </header>
  )
}
