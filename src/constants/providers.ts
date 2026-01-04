import { JsonRpcProvider } from 'ethers';

export const BSC_PUBLIC_RPC = 'https://bsc-dataseed.binance.org/';
export const BSC_TESTNET_RPC = 'https://data-seed-prebsc-1-s1.binance.org:8545/';
export const BSC_TESTNET_WSS = 'wss://bsc-testnet.publicnode.com'
export const BSC_WSS = 'wss://bsc-testnet.publicnode.com'


export const publicProvider = new JsonRpcProvider(BSC_PUBLIC_RPC);
export const testnetProvider = new JsonRpcProvider(BSC_TESTNET_RPC);
