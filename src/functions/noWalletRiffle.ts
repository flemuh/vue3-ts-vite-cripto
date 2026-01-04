import { formatUnits, ethers } from 'ethers';

export async function fetchRaffleParticipants(contract: any) {
  try {
    const wallets = await contract.getRaffleParticipants();

    return {
      wallets: wallets
    };
  } catch (err) {
    console.error('Erro ao buscar riffle wallets:', err);
    return {
      wallets: '--',
    };
  }
}