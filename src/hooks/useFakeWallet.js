import React, { createContext, useContext, useState, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";

const FakeWalletContext = createContext(null);

export function FakeWalletProvider({ children }) {
  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState(0);
  const [connectedAt, setConnectedAt] = useState(null);

  const connect = useCallback(({ initialBalance = 1.5 } = {}) => {
    const addr = "0x" + uuidv4().replace(/-/g, "").slice(0, 40);
    setAccount(addr);
    setBalance(initialBalance);
    setConnectedAt(new Date().toISOString());
    return addr;
  }, []);

  const disconnect = useCallback(() => {
    setAccount(null);
    setBalance(0);
    setConnectedAt(null);
  }, []);

  const pretendSign = useCallback(
    async (message) => {
      await new Promise((r) => setTimeout(r, 600));
      const payload = `${message}|${account || "no-account"}|sig`;
      return btoa(payload).slice(0, 88);
    },
    [account],
  );

  const getBalance = useCallback(() => balance, [balance]);

  const adjustBalance = useCallback((amountDelta) => {
    setBalance((b) => Math.max(0, Number((b + amountDelta).toFixed(8))));
  }, []);

  const value = {
    account,
    balance,
    connectedAt,
    connect,
    disconnect,
    pretendSign,
    getBalance,
    adjustBalance,
  };

  return <FakeWalletContext.Provider value={value}>{children}</FakeWalletContext.Provider>;
}

export function useFakeWallet() {
  const ctx = useContext(FakeWalletContext);
  if (!ctx) {
    throw new Error("useFakeWallet must be used within FakeWalletProvider");
  }
  return ctx;
}
