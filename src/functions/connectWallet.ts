import { ethers } from 'ethers';
import { presaleAddress } from '@/constants/addresses';
import { testnetProvider, publicProvider } from '@/constants/providers';

export async function connectWallet(target: 'mainnet' | 'testnet' = 'testnet') {
  if (!window.ethereum) {
    alert('MetaMask não detectada!');
    return null;
  }

  // Configurações de rede
  const networks = {
    testnet: {
      chainId: '0x61', // 97
      rpcUrl: 'https://data-seed-prebsc-1-s1.binance.org:8545/',
      name: 'BNB Smart Chain Testnet',
      symbol: 'tBNB',
      explorer: 'https://testnet.bscscan.com',
      provider: testnetProvider
    },
    mainnet: {
      chainId: '0x38', // 56
      rpcUrl: 'https://bsc-dataseed.binance.org/',
      name: 'BNB Smart Chain',
      symbol: 'BNB',
      explorer: 'https://bscscan.com',
      provider: publicProvider
    }
  };

  const net = networks[target];

  try {
    // Solicita conexão à carteira
    await window.ethereum.request({ method: 'eth_requestAccounts' });

    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const address = await signer.getAddress();

    const currentNetwork = await provider.getNetwork();

    // Troca de rede se necessário
    if (`0x${currentNetwork.chainId.toString(16)}`.toLowerCase() !== net.chainId.toLowerCase()) {
      try {
        await window.ethereum.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: net.chainId }]
        });
        return await connectWallet(target); // Reexecuta após mudar a rede
      } catch (switchError: any) {
        if (switchError.code === 4902) {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [{
              chainId: net.chainId,
              chainName: net.name,
              rpcUrls: [net.rpcUrl],
              nativeCurrency: {
                name: net.symbol,
                symbol: net.symbol,
                decimals: 18
              },
              blockExplorerUrls: [net.explorer]
            }]
          });
          return await connectWallet(target); // Reexecuta após adicionar rede
        } else {
          throw switchError;
        }
      }
    }

    // Assinatura segura incluindo o domínio
    const domain = window.location.hostname;
    await signer.signMessage(`Confirm connection with BagMan Presale (${net.name}) on site ${domain}`);

    // Carrega ABI e contrato
    const response = await fetch('/BagManPresale.json');
    const data = await response.json();
    const abi = data.abi;

    const contract = new ethers.Contract(presaleAddress, abi, signer);         // Para transações
    const contractRead = new ethers.Contract(presaleAddress, abi, net.provider); // Apenas leitura

    const owner = await contractRead.owner();
    const isOwner = owner.toLowerCase() === address.toLowerCase();

    return {
      provider,
      signer,
      address,
      contract,
      contractRead,
      isOwner,
    };

  } catch (err: any) {
    console.error("Erro ao conectar:", err);
    return null;
  }
}
