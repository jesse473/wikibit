"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Gamepad2, Trophy, Dice1, Clock, Star } from "lucide-react"

interface GameScreenProps {
  isWalletConnected: boolean
}

const upcomingFeatures = [
  {
    icon: Gamepad2,
    title: "Crypto Games",
    description: "Play exciting games and earn WikiBit tokens as rewards",
    status: "In Development",
    statusColor: "bg-purple-500",
    expected: "Q1 2025",
  },
  {
    icon: Dice1,
    title: "Smart Contract Lottery",
    description: "Participate in transparent, blockchain-based lottery draws",
    status: "Planned",
    statusColor: "bg-blue-500",
    expected: "Q2 2025",
  },
  {
    icon: Trophy,
    title: "Tournament System",
    description: "Compete in tournaments with WikiBit token prizes",
    status: "Concept",
    statusColor: "bg-cyan-500",
    expected: "Q3 2025",
  },
]

const gameCategories = [
  "Strategy Games",
  "Puzzle Games",
  "Card Games",
  "Arcade Games",
  "Sports Betting",
  "Prediction Games",
]

export default function GameScreen({ isWalletConnected }: GameScreenProps) {
  return (
    <div className="p-4 space-y-6 text-white">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-yellow-400 via-blue-500 to-purple-600 p-6 text-center">
        <div className="relative z-10">
          <div className="w-16 h-16 bg-black/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Gamepad2 className="w-8 h-8 text-black" />
          </div>
          <h1 className="text-2xl font-bold text-black mb-2">Play2Earn Coming Soon!</h1>
          <p className="text-black/80">Get ready for exciting crypto games and lottery systems</p>
        </div>
      </div>

      {/* Upcoming Features */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold">Upcoming Features</h2>

        {upcomingFeatures.map((feature, index) => {
          const Icon = feature.icon
          return (
            <Card key={index} className="bg-gray-900 border-gray-800 p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-blue-500 rounded-xl flex items-center justify-center">
                  <Icon className="w-6 h-6 text-black" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg text-white font-semibold">{feature.title}</h3>
                    <Badge className={`${feature.statusColor} text-white text-xs`}>{feature.status}</Badge>
                  </div>
                  <p className="text-gray-400 mb-3">{feature.description}</p>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>Expected: {feature.expected}</span>
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Planned Game Categories */}
      <Card className="bg-gray-900 border-gray-800 p-6">
        <h3 className="text-lg text-white font-semibold mb-4">Planned Game Categories</h3>
        <div className="grid grid-cols-2 gap-3">
          {gameCategories.map((category, index) => (
            <Button
              key={index}
              variant="outline"
              className="border-gray-700 text-white hover:bg-gray-800 justify-start bg-transparent h-12"
              disabled
            >
              <Star className="w-4 h-4 mr-2 text-yellow-400" />
              {category}
            </Button>
          ))}
        </div>
      </Card>

      {/* How Play2Earn Will Work */}
      <Card className="bg-gray-900 border-gray-800 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">How Play2Earn Will Work</h3>
        <div className="space-y-4 text-sm text-gray-300">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2"></div>
            <p>Play games using WikiBit tokens as entry fees</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
            <p>Win WikiBit token rewards based on performance</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
            <p>Participate in daily, weekly, and monthly tournaments</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
            <p>Earn bonus rewards for consistent play</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2"></div>
            <p>Lottery system with guaranteed payouts</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-pink-500 rounded-full mt-2"></div>
            <p>Provably fair gaming using smart contracts</p>
          </div>
        </div>
      </Card>

      {/* Newsletter Signup */}
      <Card className="bg-gradient-to-r from-purple-900 to-blue-900 border-purple-700 p-6">
        <div className="text-center">
          <h3 className="text-lg font-semibold mb-2">Stay Updated</h3>
          <p className="text-gray-300 mb-4">Be the first to know when Play2Earn launches</p>
          <Button className="bg-gradient-to-r from-yellow-400 to-blue-500 text-black hover:opacity-90">
            Join Telegram for Updates
          </Button>
        </div>
      </Card>

      {/* Development Progress */}
      <Card className="bg-gray-900 border-gray-800 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Development Roadmap</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-white">Game Engine Integration</span>
            <div className="flex items-center gap-2">
              <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden">
                <div className="w-3/4 h-full bg-gradient-to-r from-yellow-400 to-blue-500"></div>
              </div>
              <span className="text-xs text-gray-400">75%</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-white">Smart Contract Development</span>
            <div className="flex items-center gap-2">
              <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden">
                <div className="w-1/2 h-full bg-gradient-to-r from-yellow-400 to-blue-500"></div>
              </div>
              <span className="text-xs text-gray-400">50%</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-white">UI/UX Design</span>
            <div className="flex items-center gap-2">
              <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden">
                <div className="w-1/4 h-full bg-gradient-to-r from-yellow-400 to-blue-500"></div>
              </div>
              <span className="text-xs text-gray-400">25%</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
