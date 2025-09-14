"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, Users, DollarSign, Shield, ExternalLink } from "lucide-react"

interface HomeScreenProps {
  isWalletConnected: boolean
}

export default function HomeScreen({ isWalletConnected }: HomeScreenProps) {
  return (
    <div className="p-4 space-y-6">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-yellow-400 via-blue-500 to-purple-600 p-6 text-center">
        <div className="relative z-10">
          <h1 className="text-2xl font-bold text-white mb-2">WikiBit Finance</h1>
          <p className="text-white/90 mb-4">Stake • Earn • Build Your Network</p>
          <div className="flex items-center justify-center gap-4 text-sm">
            <div className="bg-black/30 rounded-full px-3 py-1">
              <span className="text-white font-medium">5% Buy Tax</span>
            </div>
            <div className="bg-black/30 rounded-full px-3 py-1">
              <span className="text-white font-medium">5% Sell Tax</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-gray-900 border-gray-800 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-400">$125K</p>
              <p className="text-sm text-gray-400">Total Staked</p>
            </div>
          </div>
        </Card>

        <Card className="bg-gray-900 border-gray-800 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-purple-400">1,247</p>
              <p className="text-sm text-gray-400">Total Users</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Token Info */}
      <Card className="bg-gray-900 border-gray-800 p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-white">
          <Shield className="w-5 h-5 text-green-400" />
          Token Information
        </h3>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-400">Network</span>
            <span className="text-yellow-400 font-medium">BNB Chain</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">LP Status</span>
            <span className="text-green-400 font-medium">100% Burnt 🔥</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Contract</span>
            <span className="text-blue-400 font-mono text-sm">0x1234...5678</span>
          </div>
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <Button className="bg-gradient-to-r from-yellow-400 to-blue-500 text-white hover:opacity-90 h-12 font-semibold">
          <TrendingUp className="w-4 h-4 mr-2" />
          Start Staking
        </Button>
        <Button
          variant="outline"
          className="border-gray-700 hover:bg-gray-800 h-12 bg-transparent text-white hover:text-white"
        >
          <ExternalLink className="w-4 h-4 mr-2" />
          View Chart
        </Button>
      </div>

      {/* Links */}
      <Card className="bg-gray-900 border-gray-800 p-6">
        <h3 className="text-lg font-semibold mb-4 text-white">Community Links</h3>
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            className="border-gray-700 hover:bg-gray-800 justify-start bg-transparent text-white hover:text-white"
          >
            <div className="w-5 h-5 bg-blue-500 rounded mr-2"></div>
            Telegram
          </Button>
          <Button
            variant="outline"
            className="border-gray-700 hover:bg-gray-800 justify-start bg-transparent text-white hover:text-white"
          >
            <div className="w-5 h-5 bg-gray-800 rounded mr-2 border border-gray-600"></div>
            Twitter
          </Button>
          <Button
            variant="outline"
            className="border-gray-700 hover:bg-gray-800 justify-start col-span-2 bg-transparent text-white hover:text-white"
          >
            <div className="w-5 h-5 bg-gradient-to-r from-yellow-400 to-blue-500 rounded mr-2"></div>
            Official Website
          </Button>
        </div>
      </Card>
    </div>
  )
}
