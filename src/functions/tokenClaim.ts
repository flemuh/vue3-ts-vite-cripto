export async function claimTokens({ contract, onStatusChange, atualizarStatus }: {
  contract: any;
  onStatusChange: (msg: string) => void;
  atualizarStatus: () => Promise<void>;
}) {
  try {
    const tx = await contract.claimTokens();
    onStatusChange('⌛ Claim in progress...');
    await tx.wait();
    onStatusChange('✅ Claim made');
    await atualizarStatus();
  } catch (err: any) {
    onStatusChange('❌ ' + (err.reason || err.message));
  }
}