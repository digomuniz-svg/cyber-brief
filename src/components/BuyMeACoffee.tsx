const COFFEE_USERNAME = process.env.NEXT_PUBLIC_COFFEE_USERNAME

export function BuyMeACoffee() {
  if (!COFFEE_USERNAME) return null

  return (
    <a
      href={`https://www.buymeacoffee.com/${COFFEE_USERNAME}`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-lg border border-[#ffdd00]/30 bg-[#ffdd00]/10 px-4 py-2 text-sm font-medium text-[#ffdd00] transition-all hover:bg-[#ffdd00]/20 hover:shadow-[0_0_15px_rgba(255,221,0,0.15)]"
    >
      <span>☕</span>
      <span>Buy me a coffee</span>
    </a>
  )
}
