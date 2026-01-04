export async function enableClaim(contract: any, onStatus: (msg: string) => void) {
  try {
    await (await contract.enableClaim()).wait();
    onStatus('✅ Claim habilitado.');
  } catch {
    onStatus('❌ Falha ao habilitar claim.');
  }
}

export async function disableClaim(contract: any, onStatus: (msg: string) => void) {
  try {
    await (await contract.disableClaim()).wait();
    onStatus('❌ Claim desabilitado.');
  } catch {
    onStatus('❌ Falha ao desabilitar.');
  }
}

export async function openPresale(contract: any, onStatus: (msg: string) => void) {
  try {
    await (await contract.reopenPresale()).wait();
    onStatus('✅ Pré-venda reaberta.');
  } catch {
    onStatus('❌ Falha ao reabrir pré-venda.');
  }
}

export async function closePresale(contract: any, onStatus: (msg: string) => void) {
  try {
    await (await contract.closePresale()).wait();
    onStatus('✅ Pré-venda encerrada.');
  } catch {
    onStatus('❌ Falha ao encerrar pré-venda.');
  }
}

export async function advancePhase(contract: any, onStatus: (msg: string) => void) {
  try {
    await (await contract.advancePhase()).wait();
    onStatus('✅ Fase da pré-venda avançada.');
  } catch {
    onStatus('❌ Falha ao avançar fase.');
  }
}

export async function withdrawRemainingTokens(contract: any, onStatus: (msg: string) => void) {
  try {
    await (await contract.withdrawRemainingTokens()).wait();
    onStatus('✅ Tokens restantes retirados.');
  } catch {
    onStatus('❌ Falha ao retirar tokens restantes.');
  }
}

export async function withdrawBNB(contract: any, onStatus: (msg: string) => void) {
  try {
    await (await contract.withdrawBNB()).wait();
    onStatus('✅ BNB retirado.');
  } catch {
    onStatus('❌ Falha ao retirar BNB.');
  }
}

export async function clearRaffleParticipants(contract: any, onStatus: (msg: string) => void) {
  try {
    await (await contract.clearRaffleParticipants()).wait();
    onStatus('✅ Lista de participantes do sorteio limpa.');
  } catch {
    onStatus('❌ Falha ao limpar participantes do sorteio.');
  }
}
