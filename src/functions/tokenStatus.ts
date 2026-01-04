// src/utils/tokenStatus.ts
import { ethers, formatUnits, JsonRpcProvider  } from 'ethers';

export async function atualizarStatus({
  contract,
  userAddress,
  provider,
  rpcProvider,
  setVestings,
  setTotals,
  fetchPhaseProgress,
  setShowClaimButton
}: {
  contract: any;
  userAddress: string;
  provider: any;
  rpcProvider: JsonRpcProvider;       // ← obrigatório
  setVestings: (v: any[]) => void;
  setTotals: (data: {
    totalBought: string;
    totalClaimed: string;
    claimableNow: string;
    currentPhase: number;
    tokensContract: number;
    sold: string;
    cap: string;
    percent: number;
  }) => void;
  fetchPhaseProgress: (contract: any, runner: any) => Promise<void>;
  setShowClaimButton: (enabled: boolean) => void;
}) {
  const contractWithProvider = contract.runner ? contract : contract.connect(provider);

  const presaleClosed = await contractWithProvider.presaleClosed();
  const presaleClosedAt = Number(await contractWithProvider.presaleClosedAt?.()) || 0;
  const phase = await contractWithProvider.currentPhase();
  const latestBlock = await rpcProvider.getBlock('latest');
  const now         = latestBlock.timestamp;

  await fetchPhaseProgress(contract, provider);

  const count = Number(await contractWithProvider.getVestingCount(userAddress));

  const vestingsArray = await Promise.all(
    Array.from({ length: count }, async (_, i) => {
      const v = await contractWithProvider.getVesting(userAddress, i);
      const totalBoughtV = BigInt(v.totalBought ?? v[0]);
      const totalClaimedV = BigInt(v.totalClaimed ?? v[1]);
      const unlockPct = Number(v.unlockPercent ?? v[2]);
      const cliffDuration = Number(v.cliff ?? v[3]);
      const vestingDuration = Number(v.vestingDuration ?? v[4]);
      const priceUsd = BigInt(v.priceUsd ?? v[5]);
      const timebuy = Number(v.timebuy ?? v[6]);

      const presaleClosedAtNum = Number(presaleClosedAt);
      const cliffDurationNum = Number(cliffDuration);
      const vestingDurationNum = Number(vestingDuration);
      const timebuyNum = Number(timebuy);
      const cliffStart = timebuyNum < presaleClosedAtNum
        ? presaleClosedAtNum + cliffDurationNum
        : timebuyNum + cliffDurationNum;


      const vestingEnd = cliffStart + vestingDurationNum;

      const secondsToCliffDisplay = Math.max(0, cliffStart - now);
      const secondsInVestingDisplay = Math.max(0, vestingEnd - now);


   //console.log(`⏰ [Vesting ${i}] timebuy:     ${new Date(timebuyNum * 1000).toLocaleTimeString()}`);
// console.log(`⏱ [Vesting ${i}] cliffStart:  ${new Date(cliffStart * 1000).toLocaleTimeString()} (faltam ${secondsToCliffDisplay}s)`);
  // console.log(`⏳ [Vesting ${i}] vestingEnd:  ${new Date(vestingEnd * 1000).toLocaleTimeString()} (faltam ${secondsInVestingDisplay}s)`);
  // console.log(`🕒 [Vesting ${i}] now:         ${new Date(now * 1000).toLocaleTimeString()}`);



      let percentUnlocked = 0;
      if (now >= vestingEnd) {
        percentUnlocked = 100;
      } else if (now >= cliffStart) {
        const elapsed = now - cliffStart;
        percentUnlocked = Math.min(100, (elapsed / vestingDuration) * 100);
      }

      const unlockedAmount = (totalBoughtV * BigInt(Math.floor(percentUnlocked * 100))) / 10000n;
      const claimableNow = unlockedAmount > totalClaimedV ? unlockedAmount - totalClaimedV : 0n;

      return {
        totalBought: totalBoughtV,
        totalClaimed: totalClaimedV,
        unlockPercent: unlockPct,
        cliff: cliffDuration,
        vestingDuration,
        priceUsd,
        claimable: claimableNow,
        percentUnlocked,
        secondsToCliff: secondsToCliffDisplay,
        secondsInVesting: secondsInVestingDisplay
      };
    })
  );

  setVestings(vestingsArray);

  const contractClaimable = await contractWithProvider.claimableNow(userAddress);
  const tokenBalance = await contractWithProvider.tokenBalance();
  const total = await contractWithProvider.totalUsdRaised();
  const max = await contractWithProvider.HARDCAP_USD();
  const claimEnabled = await contractWithProvider.claimEnabled();

  let totalBoughtSum = 0n;

  let totalClaimedSum = 0n;
  for (const v of vestingsArray) {
    totalBoughtSum += v.totalBought;
    totalClaimedSum += v.totalClaimed;
  }

  setTotals({
    totalBought: formatUnits(totalBoughtSum, 18),
    totalClaimed: formatUnits(totalClaimedSum, 18),
    claimableNow: formatUnits(contractClaimable, 18),
    currentPhase: Number(phase),
    tokensContract: Number(ethers.formatUnits(tokenBalance, 18)),
    sold: formatUnits(total, 18),
    cap: formatUnits(max, 18),
    percent: Math.min(100, Number(((Number(total) / Number(max)) * 100).toFixed(2)))
  });

  setShowClaimButton(claimEnabled && contractClaimable > 0n);
}
