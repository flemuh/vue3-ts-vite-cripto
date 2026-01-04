// src/utils/tokenPurchase.ts
import { ethers } from 'ethers';

/**
 * Cálculo de quantos tokens o usuário receberá baseado no valor em BNB e preço atual.
 */
export async function calcularTokensPreview({
  contract,
  bnbAmount
}: {
  contract: any;
  bnbAmount: string;
}): Promise<string> {
  try {
    if (!contract || !bnbAmount || isNaN(Number(bnbAmount)) || Number(bnbAmount) <= 0) {
      return '--';
    }

//   console.log(contract)

    const bnbPriceUsd = await contract.debugBNBPrice();
    const [, tokenPriceUsd] = await contract.debugPhaseInfo();

    const bnbAmountInWei = ethers.parseUnits(bnbAmount, 18);

    const estimatedTokens = (bnbAmountInWei * BigInt(bnbPriceUsd)) / BigInt(tokenPriceUsd);

    return parseFloat(ethers.formatUnits(estimatedTokens, 18)).toFixed(3);
  } catch (err) {
//     console.error('Erro ao calcular tokens estimados:', err);
    return '--';
  }
}

/**
 * Envia a transação de compra de tokens
 */
export async function buyTokens({
  contract,
  userAddress,
  bnbAmount,
  onStatusChange
}: {
  contract: any;
  userAddress: string;
  bnbAmount: string;
  onStatusChange: (msg: string) => void;
}): Promise<void> {
  try {
    if (!contract || !userAddress || !bnbAmount) {
      onStatusChange('Error: incomplete data for purchase.');
      return;
    }

    const amountToBuy = ethers.parseEther(bnbAmount);

    onStatusChange('⏳ Sending purchase transaction...');
    const tx = await contract.buyTokens({ value: amountToBuy }); // ✅ já está conectado
    await tx.wait();

    onStatusChange('✅ Purchase completed successfully!');
  } catch (err: any) {

    if (err.code === 'ACTION_REJECTED') {
      onStatusChange('Transaction rejected by user.');
    } else {
      const errorMessage =
    err.reason ||              // "Presale closed"
    err.data?.message ||       // fallback
    err.message ||             // geral
    'Unknown error';

      onStatusChange(`Error: ${errorMessage}`);
    }
  }
}

export async function calcularValidacaoCompra({
  contract,
  userAddress,
  signer,
  bnbAmount,
  setStatusMessage
}: {
  contract: any;
  userAddress: string;
  signer: any;
  bnbAmount: string;
  setStatusMessage: (msg: string) => void;
}): Promise<boolean> {
  try {
    if (!contract || !signer || !userAddress) {
      setStatusMessage('Connect Metamask');
      return false;
    }

    const bnb = bnbAmount;
    if (!bnb || isNaN(Number(bnb)) || Number(bnb) <= 0) {
      setStatusMessage('Invalid purchase value');
      return false;
    }

    const amountToBuy = ethers.parseEther(bnb);
    const info = await contract.getDebugInfo(userAddress);
    const bnbPriceUsd = await contract.debugBNBPrice();
    const bnbAmountInWei = ethers.parseUnits(bnb, 18);

    const minBuy = BigInt(info[1]);
    const maxBuy = BigInt(info[2]);
    const currentPhaseTokenLimit = BigInt(info[6]);
    const totalTokensSold = BigInt(info[9]);

    if (amountToBuy < minBuy) {
      setStatusMessage(`Minimum purchase: ${ethers.formatEther(minBuy)} BNB`);
      return false;
    }

    if (amountToBuy > maxBuy) {
      setStatusMessage(`Maximum purchase per transaction: ${ethers.formatEther(maxBuy)} BNB`);
      return false;
    }

    const [, tokenPriceUsd] = await contract.debugPhaseInfo();
    const estimatedTokens = (bnbAmountInWei * BigInt(bnbPriceUsd)) / BigInt(tokenPriceUsd);

    if (totalTokensSold + estimatedTokens > currentPhaseTokenLimit) {
      const limiteRestante = currentPhaseTokenLimit - totalTokensSold;
      const usdParaRestante = (limiteRestante * tokenPriceUsd) / BigInt(1e18);
      const bnbParaRestante = (usdParaRestante * BigInt(1e18)) / BigInt(bnbPriceUsd);
      const valorBNBFormatado = ethers.formatEther(bnbParaRestante);
      alert(`The amount exceeds the limit for this phase. Please purchase a maximum of ${valorBNBFormatado} BNB to complete this phase. Any excess will be refunded.`);
    }

    // Limite total por usuário
    const vestingCount = Number(await contract.getVestingCount(userAddress));
    let totalComprado = 0n;
    for (let i = 0; i < vestingCount; i++) {
      const v = await contract.getVesting(userAddress, i);
      totalComprado += BigInt(v.totalBought ?? v[0]);
    }

    const maxPerUser = BigInt(info[10]);
    const maxPerUserUsd = (maxPerUser * BigInt(bnbPriceUsd)) / BigInt(1e18);
    const compraAtualUsd = (amountToBuy * BigInt(bnbPriceUsd)) / BigInt(1e18);
    const compradoUsd = (totalComprado * tokenPriceUsd) / BigInt(1e18);

    if (compraAtualUsd + compradoUsd > maxPerUserUsd) {
      setStatusMessage("Purchase exceeds the total limit allowed per user.");
      return false;
    }

    return true;
  } catch (err) {
    console.error("Validation error:", err);
    setStatusMessage("Error validating purchase.");
    return false;
  }
}
