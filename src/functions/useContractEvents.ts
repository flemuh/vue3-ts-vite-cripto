import { ethers } from 'ethers';
import Toastify from 'toastify-js';
import 'toastify-js/src/toastify.css';

// This will be defined within your component or state management
let stopListening: () => void = () => {};

export async function startListening(
  contract: ethers.Contract,
  onPurchase?: () => void,
  onPhaseAdvanced?: () => void
) {
  try {
    // Remove listeners antigos se existirem
    contract.removeAllListeners(contract.filters.TokensPurchased());
    contract.removeAllListeners(contract.filters.PhaseAdvanced());

    const purchasedListener = function handleTokensPurchased(...args: any[]) {
      const event = args[args.length - 1];
      const buyer = event.args?.buyer;
      const amount = event.args?.amount;

      console.log("🛒 Tokens Purchased:", buyer, amount?.toString());

      if (buyer && amount !== undefined) {
        const formattedAmount = ethers.formatUnits(amount, 18);
        Toastify({
          text: `🛒 ${buyer.substring(0, 6)}... comprou ${formattedAmount} tokens!`,
          duration: 4000,
          close: true,
          gravity: "top",
          position: "right",
          style: { background: "#FF5722" },
        }).showToast();

        if (onPurchase) onPurchase();
      }
    };
    contract.on(contract.filters.TokensPurchased(), purchasedListener);

    const phaseListener = function handlePhaseAdvanced(...args: any[]) {
      const event = args[args.length - 1];
      const phase = event.args?.[0];

      console.log("📈 Phase advanced to:", phase?.toString());

      Toastify({
        text: `📈 Fase avançada para ${Number(phase) + 1}`,
        duration: 4000,
        close: true,
        gravity: "top",
        position: "right",
        style: { background: "#22c55e" },
      }).showToast();

      if (onPhaseAdvanced) onPhaseAdvanced();
    };
    contract.on(contract.filters.PhaseAdvanced(), phaseListener);

    stopListening = () => {
      contract.off(contract.filters.TokensPurchased(), purchasedListener);
      contract.off(contract.filters.PhaseAdvanced(), phaseListener);
    };
  } catch (err) {
    console.error("Erro no startListening", err);
    stopListening = () => {};
  }
}


// Exporta para usar no onUnmounted ou cleanup
export { stopListening };