import { useState, useCallback } from "react";

export function useFakePayment({ failureRate = 0.12, minDelay = 800, maxDelay = 2500 } = {}) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastTx, setLastTx] = useState(null);

  const preparePayment = useCallback((payment) => {
    return {
      ...payment,
      preparedAt: new Date().toISOString(),
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    };
  }, []);

  const sendPayment = useCallback(
    async (preparedPayment) => {
      setIsProcessing(true);
      setLastTx(null);

      const delay = Math.floor(Math.random() * (maxDelay - minDelay + 1)) + minDelay;
      await new Promise((r) => setTimeout(r, delay));

      const fail = Math.random() < failureRate;
      const txHash = "0x" + Math.random().toString(16).slice(2, 66);

      const result = fail
        ? { success: false, txHash: null, reason: "Simulated network error or user rejected" }
        : { success: true, txHash, reason: null };

      setLastTx({
        preparedPayment,
        result,
        timestamp: new Date().toISOString(),
      });

      setIsProcessing(false);
      return result;
    },
    [failureRate, minDelay, maxDelay],
  );

  return {
    isProcessing,
    lastTx,
    preparePayment,
    sendPayment,
  };
}
