"use client";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseEther, formatEther } from "viem";
import { useState } from "react";
import { ArrowUpCircle, ArrowDownCircle, Loader2, Wallet } from "lucide-react";

// --- CONFIGURATION ---
const CONTRACT_ADDRESS = "0x981228061F4C972466b6D5EBe5fCfC484f57bB68"; // Local Anvil Address

// Simple ABI (Interface) for our Contract
const ABI = [
  { name: "deposit", type: "function", stateMutability: "payable", inputs: [], outputs: [] },
  { name: "withdraw", type: "function", stateMutability: "nonpayable", inputs: [{ type: "uint256", name: "_amount" }], outputs: [] },
  { name: "getBalance", type: "function", stateMutability: "view", inputs: [{ type: "address", name: "_user" }], outputs: [{ type: "uint256" }] },
] as const;

export default function Home() {
  const { address, isConnected } = useAccount();
  const [amount, setAmount] = useState("");
  const { writeContract, isPending, data: hash } = useWriteContract();
  
  // Wait for transaction to complete
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  // Read User Balance from Contract
  const { data: balance, refetch } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: ABI,
    functionName: "getBalance",
    args: [address as `0x${string}`],
    query: { enabled: !!address } // Only run if address exists
  });

  // Handle Deposit
  const handleDeposit = () => {
    if (!amount) return;
    writeContract({
      address: CONTRACT_ADDRESS,
      abi: ABI,
      functionName: "deposit",
      value: parseEther(amount), // Convert 1.5 to 1500000000000000000
    });
  };

  // Handle Withdraw
  const handleWithdraw = () => {
    if (!amount) return;
    writeContract({
      address: CONTRACT_ADDRESS,
      abi: ABI,
      functionName: "withdraw",
      args: [parseEther(amount)],
    });
  };

  // Auto-refresh balance after success
  if (isSuccess) {
    refetch();
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center p-8 font-sans">
      
      {/* Header */}
      <nav className="w-full max-w-3xl flex justify-between items-center mb-12">
        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
          YieldVault <span className="text-xs bg-slate-800 text-slate-400 px-2 py-1 rounded ml-2">Local Anvil</span>
        </h1>
        <ConnectButton />
      </nav>

      {/* Main Vault UI */}
      {isConnected ? (
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
          
          {/* Balance Display */}
          <div className="text-center mb-8">
            <p className="text-slate-400 text-sm uppercase tracking-wider mb-2">Your Staked Balance</p>
            <div className="text-5xl font-mono font-bold text-white flex items-center justify-center gap-2">
              {balance ? parseFloat(formatEther(balance)).toFixed(4) : "0.00"}
              <span className="text-lg text-slate-500">ETH</span>
            </div>
          </div>

          {/* Action Inputs */}
          <div className="space-y-4">
            <div className="bg-black/30 p-4 rounded-xl border border-slate-800">
              <input 
                type="number" 
                placeholder="0.0" 
                className="w-full bg-transparent text-2xl outline-none font-mono text-right"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={handleDeposit}
                disabled={isPending || isConfirming}
                className="bg-green-600 hover:bg-green-500 text-white py-4 rounded-xl font-bold flex flex-col items-center gap-1 transition-all disabled:opacity-50"
              >
                {isPending ? <Loader2 className="animate-spin" /> : <ArrowUpCircle />}
                Deposit
              </button>

              <button 
                onClick={handleWithdraw}
                disabled={isPending || isConfirming}
                className="bg-slate-700 hover:bg-slate-600 text-white py-4 rounded-xl font-bold flex flex-col items-center gap-1 transition-all disabled:opacity-50"
              >
                {isPending ? <Loader2 className="animate-spin" /> : <ArrowDownCircle />}
                Withdraw
              </button>
            </div>
          </div>

          {/* Status Messages */}
          {hash && (
            <div className="mt-6 p-3 bg-blue-900/20 text-blue-300 text-xs text-center rounded border border-blue-800/50">
              Transaction Hash: <span className="font-mono">{hash.slice(0, 10)}...</span>
            </div>
          )}

        </div>
      ) : (
        <div className="text-center text-slate-500 mt-20">
          <Wallet className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <p>Connect your wallet to access the Vault.</p>
        </div>
      )}

    </main>
  );
}