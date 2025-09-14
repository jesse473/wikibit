"use client"

import { useState } from "react"
import { Home, Users, Building2, Gamepad2 } from "lucide-react"
import { cn } from "@/lib/utils"
import HomeScreen from "@/components/home-screen"
import StakeScreen from "@/components/stake-screen"
import ReferralScreen from "@/components/referral-screen"
import GameScreen from "@/components/game-screen"
import WalletConnect from "@/components/wallet-connect"

const tabs = [
  { id: "home", label: "Home", icon: Home, component: HomeScreen },
  { id: "stake", label: "Stake", icon: Building2, component: StakeScreen },
  { id: "referral", label: "Referral", icon: Users, component: ReferralScreen },
  { id: "game", label: "Play2Earn", icon: Gamepad2, component: GameScreen },
]

export default function WikiBitDApp() {
  const [activeTab, setActiveTab] = useState("home")
  const [isWalletConnected, setIsWalletConnected] = useState(false)

  const ActiveComponent = tabs.find((tab) => tab.id === activeTab)?.component || HomeScreen

  return (
    <div className="min-h-screen max-w-[700px] mx-auto bg-black text-white">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-yellow-400 flex items-center justify-center">
            <img src="/wikibit-logo.jpg" alt="WikiBit Logo" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-lg font-bold">WikiBit</h1>
            <p className="text-xs text-gray-400">[BNBCHAIN]</p>
          </div>
        </div>
        <WalletConnect
          isConnected={isWalletConnected}
          onConnect={() => setIsWalletConnected(true)}
          onDisconnect={() => setIsWalletConnected(false)}
        />
      </header>

      {/* Main Content */}
      <main className="pb-20 min-h-[calc(100vh-80px)]">
        <ActiveComponent isWalletConnected={isWalletConnected} />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bg-black max-w-[700px] mx-auto bottom-0 left-0 right-0 border-t border-gray-800">
        <div className="flex items-center justify-around py-2">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex flex-col items-center gap-1 p-2 rounded-lg transition-colors",
                  isActive ? "text-yellow-400" : "text-gray-400 hover:text-white",
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
