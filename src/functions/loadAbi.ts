import { ethers } from 'ethers';

export async function loadPresaleAbi(presaleAddress: string) {
  try {
    const response = await fetch('/BagManPresale.json');
    const data = await response.json();

    if (!data.abi) {
      console.error('ABI não encontrado no arquivo JSON.');
      return null;
    }

    const abi = data.abi;
    const provider = ethers.getDefaultProvider();
    const contract = new ethers.Contract(presaleAddress, abi, provider);

    //console.log('✅ ABI carregada e contrato instanciado:', contract);

    return {
      abi,
      contract,
    };
  } catch (error) {
    console.error('❌ Erro ao carregar ABI:', error);
    return null;
  }
}
