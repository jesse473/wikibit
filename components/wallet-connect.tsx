"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Wallet, ChevronDown, Copy, ExternalLink } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

interface WalletConnectProps {
  isConnected: boolean
  onConnect: () => void
  onDisconnect: () => void
}

// BNB Chain configuration
const BNB_CHAIN_ID = "0x38" // 56 in hex
const BNB_CHAIN_CONFIG = {
  chainId: BNB_CHAIN_ID,
  chainName: "BNB Smart Chain",
  nativeCurrency: {
    name: "BNB",
    symbol: "BNB",
    decimals: 18,
  },
  rpcUrls: ["https://bsc-dataseed.binance.org/"],
  blockExplorerUrls: ["https://bscscan.com/"],
}

export default function WalletConnect({ isConnected, onConnect, onDisconnect }: WalletConnectProps) {
  const [isConnecting, setIsConnecting] = useState(false)
  const [walletAddress, setWalletAddress] = useState<string>("")
  const [currentWallet, setCurrentWallet] = useState<string>("")

  useEffect(() => {
    checkWalletConnection()
  }, [])

  const checkWalletConnection = async () => {
    if (typeof window !== "undefined" && window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: "eth_accounts" })
        if (accounts.length > 0) {
          setWalletAddress(accounts[0])
          onConnect()
        }
      } catch (error) {
        console.error("Error checking wallet connection:", error)
      }
    }
  }

  const addBNBChain = async () => {
    try {
      await window.ethereum.request({
        method: "wallet_addEthereumChain",
        params: [BNB_CHAIN_CONFIG],
      })
    } catch (error) {
      console.error("Error adding BNB chain:", error)
    }
  }

  const switchToBNBChain = async () => {
    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: BNB_CHAIN_ID }],
      })
    } catch (error: any) {
      // Chain not added to wallet
      if (error.code === 4902) {
        await addBNBChain()
      }
    }
  }

  const handleConnect = async (walletType: string) => {
    setIsConnecting(true)

    try {
      if (walletType === "metamask") {
        if (typeof window !== "undefined" && window.ethereum && window.ethereum.isMetaMask) {
          const accounts = await window.ethereum.request({ method: "eth_requestAccounts" })
          await switchToBNBChain()
          setWalletAddress(accounts[0])
          setCurrentWallet("MetaMask")
          onConnect()
        } else {
          window.open("https://metamask.io/download/", "_blank")
        }
      } else if (walletType === "trust") {
        if (typeof window !== "undefined" && window.ethereum && window.ethereum.isTrust) {
          const accounts = await window.ethereum.request({ method: "eth_requestAccounts" })
          await switchToBNBChain()
          setWalletAddress(accounts[0])
          setCurrentWallet("Trust Wallet")
          onConnect()
        } else {
          window.open("https://trustwallet.com/download", "_blank")
        }
      } else if (walletType === "binance") {
        if (typeof window !== "undefined" && window.BinanceChain) {
          const accounts = await window.BinanceChain.request({ method: "eth_requestAccounts" })
          setWalletAddress(accounts[0])
          setCurrentWallet("Binance Wallet")
          onConnect()
        } else {
          window.open("https://www.binance.org/en/smartChain", "_blank")
        }
      }
    } catch (error) {
      console.error("Wallet connection error:", error)
    } finally {
      setIsConnecting(false)
    }
  }

  const handleDisconnect = () => {
    setWalletAddress("")
    setCurrentWallet("")
    onDisconnect()
  }

  const copyAddress = () => {
    navigator.clipboard.writeText(walletAddress)
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  if (isConnected && walletAddress) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="bg-gradient-to-r from-yellow-400 to-blue-500 text-white border-0 hover:opacity-90 font-semibold"
          >
            <Wallet className="w-4 h-4 mr-2" />
            {formatAddress(walletAddress)}
            <ChevronDown className="w-4 h-4 ml-2" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="bg-gray-800 border-gray-700 w-56">
          <div className="px-3 py-2">
            <p className="text-sm text-gray-400">Connected with {currentWallet}</p>
            <p className="text-xs text-gray-500 mt-1">{walletAddress}</p>
          </div>
          <DropdownMenuSeparator className="bg-gray-700" />
          <DropdownMenuItem onClick={copyAddress} className="text-white hover:text-yellow-400">
            <Copy className="w-4 h-4 mr-2" />
            Copy Address
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => window.open(`https://bscscan.com/address/${walletAddress}`, "_blank")}
            className="text-white hover:text-blue-400"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            View on BSCScan
          </DropdownMenuItem>
          <DropdownMenuSeparator className="bg-gray-700" />
          <DropdownMenuItem onClick={handleDisconnect} className="text-red-400 hover:text-red-300">
            Disconnect
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          className="bg-gradient-to-r from-yellow-400 to-blue-500 text-white hover:opacity-90 font-semibold"
          disabled={isConnecting}
        >
          <Wallet className="w-4 h-4 mr-2" />
          {isConnecting ? "Connecting..." : "Connect"}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-gray-800 border-gray-700">
        <DropdownMenuItem onClick={() => handleConnect("metamask")}>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-xs font-bold">
              M
            </div>
            MetaMask
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleConnect("trust")}>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-xs font-bold">T</div>
            Trust Wallet
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleConnect("binance")}>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center text-xs font-bold">
              B
            </div>
            Binance Wallet
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

declare global {
  interface Window {
    ethereum?: any
    BinanceChain?: any
  }
}
