"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Building2, Clock, TrendingUp, Wallet } from "lucide-react"
import { cn } from "@/lib/utils"

interface StakeScreenProps {
  isWalletConnected: boolean
}

const stakePlans = [
  {
    id: 1,
    name: "Plan 1",
    duration: "30 Days",
    apy: "120%",
    minAmount: 10,
    maxAmount: 1000,
    color: "from-purple-500 to-blue-500",
    amounts: [10, 100, 1000],
  },
  {
    id: 2,
    name: "Plan 2",
    duration: "60 Days",
    apy: "140%",
    minAmount: 20,
    maxAmount: 2000,
    color: "from-blue-500 to-cyan-500",
    amounts: [20, 200, 2000],
  },
  {
    id: 3,
    name: "Plan 3",
    duration: "90 Days",
    apy: "160%",
    minAmount: 30,
    maxAmount: 3000,
    color: "from-cyan-500 to-purple-500",
    amounts: [30, 300, 3000],
  },
]

export default function StakeScreen({ isWalletConnected }: StakeScreenProps) {
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null)
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null)
  const [customAmount, setCustomAmount] = useState("")

  const handleStake = () => {
    if (!isWalletConnected) {
      alert("Please connect your wallet first")
      return
    }
    // Handle staking logic
    alert("Staking functionality would be implemented here")
  }

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Building2 className="w-8 h-8 text-black" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Stake WikiBit & Earn Rewards</h1>
        <p className="text-gray-400">Choose your plan and start earning daily rewards</p>
      </div>

      {/* Current Stakes */}
      {isWalletConnected && (
        <Card className="bg-gray-900 border-gray-800 p-6">
          <h3 className="text-lg font-semibold mb-4">Your Active Stakes</h3>
          <div className="text-center py-8 text-gray-400">
            <Wallet className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>No active stakes found</p>
            <p className="text-sm">Start staking to see your positions here</p>
          </div>
        </Card>
      )}

      {/* Stake Plans */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-center">STAKE PLANS</h2>

        {stakePlans.map((plan) => (
          <Card
            key={plan.id}
            className={cn(
              "bg-gray-900 border-2 transition-all cursor-pointer",
              selectedPlan === plan.id ? "border-white/10" : "border-gray-800 hover:border-gray-700",
            )}
            onClick={() => setSelectedPlan(plan.id)}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl text-white font-bold">{plan.name}</h3>
                <div className={`bg-gradient-to-r ${plan.color} text-white px-3 py-1 rounded-full text-sm font-medium`}>
                  {plan.apy} Return
                </div>
              </div>

              <div className="flex items-center gap-6 mb-4 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {plan.duration}
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Daily WikiBit Rewards
                </div>
              </div>

              {selectedPlan === plan.id && (
                <div className="space-y-4 pt-4 border-t border-gray-800">
                  <div>
                    <p className="text-sm text-gray-400 mb-3">Select Amount:</p>
                    <div className="grid grid-cols-3 gap-2 mb-3">
                      {plan.amounts.map((amount) => (
                        <Button
                          key={amount}
                          variant={selectedAmount === amount ? "default" : "outline"}
                          className={cn(
                            selectedAmount === amount
                              ? "bg-gradient-to-r from-yellow-400 to-blue-500 text-black"
                              : "border-gray-700 hover:bg-gray-800 bg-transparent text-white",
                          )}
                          onClick={() => {
                            setSelectedAmount(amount)
                            setCustomAmount("")
                          }}
                        >
                          ${amount}
                        </Button>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Custom amount"
                        value={customAmount}
                        onChange={(e) => {
                          setCustomAmount(e.target.value)
                          setSelectedAmount(null)
                        }}
                        className="bg-gray-800 border-gray-700 text-white"
                      />
                      <span className="flex items-center text-gray-400 text-sm px-3">USDT</span>
                    </div>
                  </div>

                  <Button
                    onClick={handleStake}
                    disabled={!isWalletConnected || (!selectedAmount && !customAmount)}
                    className="w-full bg-gradient-to-r from-yellow-400 to-blue-500 text-black hover:opacity-90 disabled:opacity-50"
                  >
                    {!isWalletConnected ? "CONNECT WALLET TO STAKE" : "STAKE NOW"}
                  </Button>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Info Card */}
      <Card className="bg-gray-900 border-gray-800 p-6">
        <h3 className="text-lg font-semibold text-white">How Staking Works</h3>
        <div className="space-y-3 text-sm text-gray-300">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center text-black font-bold text-xs mt-0.5">
              1
            </div>
            <p>Choose your preferred staking plan and amount</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xs mt-0.5">
              2
            </div>
            <p>Stake your USDT and receive daily WikiBit token rewards</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xs mt-0.5">
              3
            </div>
            <p>Withdraw your principal + rewards after the lock period</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
