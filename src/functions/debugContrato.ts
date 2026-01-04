import { formatUnits } from 'ethers';

export async function debugContrato(contract: any, walletAddress: string) {
  try {
    const info = await contract.getDebugInfo(walletAddress);
    console.log('🧪 DEBUG DO CONTRATO:');
    console.log('- Presale fechada?:', info[0]);
    console.log('- minBuy (ETH):', formatUnits(info[1], 18));
    console.log('- maxBuy (ETH):', formatUnits(info[2], 18));
    console.log('- Tokens no contrato:', formatUnits(info[3], 18));
    console.log('- Saldo da carteira em BNB:', formatUnits(info[4], 18));
    console.log('- É contrato (anti-bot)?', info[5]);
    console.log('- Limite da fase (tokens):', formatUnits(info[6], 18));
    console.log('- Preço da fase (USD):', formatUnits(info[7], 18));
    console.log('- USD arrecadado até agora:', formatUnits(info[8], 18));
    console.log('- Tokens vendidos:', formatUnits(info[9], 18));
    console.log('- Limite por usuário (BNB):', formatUnits(info[10], 18));
  } catch (err) {
    console.error('❌ Erro ao chamar getDebugInfo:', err);
  }
}
