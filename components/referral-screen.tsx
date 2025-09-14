"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Users, Copy, Share2, DollarSign } from "lucide-react"
import { cn } from "@/lib/utils"

interface ReferralScreenProps {
  isWalletConnected: boolean
}

const commissionStructure = [
  { level: "Level 1", commission: "3%", color: "bg-purple-500", network: 0 },
  { level: "Level 2", commission: "2%", color: "bg-blue-500", network: 0 },
  { level: "Level 3", commission: "1%", color: "bg-cyan-500", network: 0 },
  { level: "Level 4", commission: "1%", color: "bg-green-500", network: 0 },
  { level: "Level 5", commission: "1%", color: "bg-yellow-500", network: 0 },
  { level: "Level 6", commission: "0.5%", color: "bg-orange-500", network: 0 },
  { level: "Level 7", commission: "0.5%", color: "bg-red-500", network: 0 },
  { level: "Level 8", commission: "0.5%", color: "bg-pink-500", network: 0 },
  { level: "Level 9", commission: "0.5%", color: "bg-indigo-500", network: 0 },
  { level: "Level 10", commission: "0.5%", color: "bg-gray-500", network: 0 },
]

export default function ReferralScreen({ isWalletConnected }: ReferralScreenProps) {
  const [referralLink] = useState("https://wikibitbsc.site/?ref=0x1234567890")
  const [copied, setCopied] = useState(false)

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const shareOnTwitter = () => {
    const text = "Join me on WikiBit Finance and start earning passive income through staking! 🚀"
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(referralLink)}`
    window.open(url, "_blank")
  }

  if (!isWalletConnected) {
    return (
      <div className="p-4 space-y-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Users className="w-8 h-8 text-black" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Referral Dashboard</h1>
          <p className="text-gray-400">Track your network growth and earnings</p>
        </div>

        <Card className="bg-gray-900 border-gray-800 p-8 text-center">
          <div className="w-16 h-16 bg-gray-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Users className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Connect Your Wallet</h3>
          <p className="text-gray-400 mb-4">View your referral dashboard and earnings</p>
        </Card>
      </div>
    )
  }

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Users className="w-8 h-8 text-black" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Referral Dashboard</h1>
        <p className="text-gray-400">Track your network growth and earnings</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-gray-900 border-gray-800 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-green-400">$0.00</p>
              <p className="text-sm text-gray-400">Total Earned</p>
            </div>
          </div>
        </Card>

        <Card className="bg-gray-900 border-gray-800 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-400">0</p>
              <p className="text-sm text-gray-400">Direct Referrals</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Referral Link */}
      <Card className="bg-gray-900 border-gray-800 p-6">
        <h3 className="text-lg font-semibold mb-4">Your Referral Link</h3>
        <div className="space-y-3">
          <div className="flex gap-2">
            <Input value={referralLink} readOnly className="bg-gray-800 border-gray-700 text-white font-mono text-sm" />
            <Button
              onClick={copyToClipboard}
              className="bg-gradient-to-r from-yellow-400 to-blue-500 text-black hover:opacity-90 px-4"
            >
              <Copy className="w-4 h-4" />
            </Button>
            <Button
              onClick={shareOnTwitter}
              className="bg-gradient-to-r from-yellow-400 to-blue-500 text-black hover:opacity-90 px-4"
            >
              <Share2 className="w-4 h-4" />
            </Button>
          </div>
          {copied && <p className="text-green-400 text-sm">Link copied to clipboard!</p>}
          <div className="grid grid-cols-2 gap-2">
            <Button
              onClick={copyToClipboard}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:opacity-90"
            >
              <Copy className="w-4 h-4 mr-2" />
              COPY LINK
            </Button>
            <Button onClick={shareOnTwitter} className="bg-blue-500 hover:bg-blue-600 text-white">
              𝕏 (TWITTER)
            </Button>
          </div>
        </div>
      </Card>

      {/* Commission Structure */}
      <Card className="bg-gray-900 border-gray-800 p-6">
        <h3 className="text-lg font-semibold mb-4">Referral Commission Structure</h3>
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-4 text-sm font-medium text-gray-400 pb-2 border-b border-gray-800">
            <span>Level</span>
            <span>Commission</span>
            <span>Your Network</span>
          </div>
          {commissionStructure.map((item, index) => (
            <div key={index} className="grid grid-cols-3 gap-4 items-center">
              <span className="text-white font-medium">{item.level}</span>
              <div className="flex items-center gap-2">
                <div className={cn("w-3 h-3 rounded-full", item.color)}></div>
                <span className="text-white font-medium">{item.commission}</span>
              </div>
              <span className="text-green-400 font-medium">{item.network}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* How It Works */}
      <Card className="bg-gray-900 border-gray-800 p-6">
        <h3 className="text-lg font-semibold mb-4">How Referrals Work</h3>
        <div className="space-y-3 text-sm text-gray-300">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center text-black font-bold text-xs mt-0.5">
              1
            </div>
            <p>Share your referral link with friends and family</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xs mt-0.5">
              2
            </div>
            <p>Earn commissions when they stake through your link</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xs mt-0.5">
              3
            </div>
            <p>Build a 10-level deep network and maximize your earnings</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
