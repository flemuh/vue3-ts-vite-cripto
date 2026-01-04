<template>
  <div class="min-h-screen bg-gradient-to-b from-[#0f1119] to-[#1d2030] text-white">
    <div class="max-w-4xl mx-auto px-4 py-12">
      <h1 class="text-3xl font-bold mb-6 text-green-400">📘 Whitepaper — BagManToken</h1>

      <!-- Token Summary -->
      <section class="mb-10">
        <h2 class="text-2xl font-semibold mb-4">📌 Token & Presale Summary</h2>
          <ul class="list-disc ml-6 space-y-2 text-white text-sm">
          <li><strong>Token:</strong> BagManToken (BMT)</li>
          <li><strong>Total Supply:</strong> 30,000,000,000,000 BMT</li>
          <li><strong>Presale Hardcap:</strong> ~$200,000 USD</li>
          <li><strong>Softcap:</strong> $100,000</li>
          <li><strong>Presale phases:</strong> 10 phases</li>
          <li><strong>Purchase currency:</strong> BNB (Binance Smart Chain)</li>
          <li><strong>Price oracle:</strong> Chainlink BNB/USD</li>
          <li><strong>Minimum purchase:</strong> 0.0001 BNB</li>
          <li><strong>Max per transaction:</strong> 50 BNB</li>
          <li><strong>User limit:</strong> 100 BNB</li>
          <li><strong>Presale phases:</strong> 13 phases</li>
          <li><strong>Initial price:</strong> $0.00000140</li>
          <li><strong>Final price:</strong> $0.00000310</li>
          <li><strong>Cliff & Vesting:</strong> Individual per phase, linear release</li>
          <li><strong>Anti-bot start:</strong> 60 seconds after deploy</li>
          <li><strong>Auto refund:</strong> Yes, if purchase exceeds phase limit</li>
          <li><strong>Unsold tokens:</strong> Withdrawable via <code>onlyOwner</code></li>
          <li><strong>Claim:</strong> Enabled only after closure and release</li>
        </ul>
      </section>

      <!-- Technical Functions -->
    <section class="mb-10 mt-10">
      <h2 class="text-2xl font-semibold mb-4">🛠️ Technical Contract Functions</h2>
      <ul class="list-disc ml-6 space-y-2 text-white text-sm">
        <li>✅ Transfer Fee: Buy: 0% | Sell: 0%</li>
        <li>✅ Manual Burn: Yes</li>
        <li>❌ Minting: Disabled (fixed supply)</li>
        <li>❌ Pause Transactions: Not enabled</li>
      </ul>
    </section>

    <!-- Governance -->
    <section class="mb-10">
      <h2 class="text-2xl font-semibold mb-4">🛡️ Governance & Control</h2>
      <ul class="list-disc ml-6 space-y-2 text-white text-sm">
        <li>❌ No Token Minting</li>
        <li>❌ Account Freezing: Not allowed</li>
        <li>✅ Ownership Renunciation</li>
      </ul>
    </section>

      <!-- Security -->
      <section>
        <h2 class="text-2xl font-semibold mb-4">🔐 Security Mechanisms</h2>
        <ul class="list-disc ml-6 space-y-2 text-white text-sm">
          <li>✔️ Bot protection for early transactions (<code>antiBotUntil</code>)</li>
          <li>✔️ <code>ReentrancyGuard</code> applied to critical functions</li>
          <li>✔️ Individual vesting tracked per purchase</li>
          <li>✔️ <code>fallback()</code> and <code>receive()</code> revert direct calls</li>
          <li>✔️ <code>isContract()</code> check on early buys</li>
          <li>✔️ Admin control via <code>onlyOwner</code></li>
        </ul>
      </section>

      <!-- Real Stages -->
      <section class="mb-10 mt-10">
        <h2 class="text-2xl font-semibold mb-4">🔹 Presale Stages (Hardcap: $200,000)</h2>
        <p>🔒 Cliff: 0–90 days<br>📤 Vesting: 3–10 months</p>
        <table class="w-full mt-4 text-sm text-left">
          <thead class="text-green-400 border-b border-green-800">
            <tr>
              <th>Stage</th>
              <th>Tokens for Sale</th>
              <th>Price</th>
              <th>Target Raised</th>
            </tr>
          </thead>
            <tbody>
              <tr><td>1</td><td>40B</td><td>$0.000000050</td><td>$2,000</td></tr>
              <tr><td>2</td><td>110B</td><td>$0.000000055</td><td>$6,050</td></tr>
              <tr><td>3</td><td>250B</td><td>$0.000000060</td><td>$15,000</td></tr>
              <tr><td>4</td><td>550B</td><td>$0.000000065</td><td>$35,750</td></tr>
              <tr><td>5</td><td>800B</td><td>$0.000000070</td><td>$56,000</td></tr>
              <tr><td>6</td><td>600B</td><td>$0.000000075</td><td>$45,000</td></tr>
              <tr><td>7</td><td>350B</td><td>$0.000000080</td><td>$28,000</td></tr>
              <tr><td>8</td><td>150B</td><td>$0.000000085</td><td>$12,750</td></tr>
              <tr><td>9</td><td>100B</td><td>$0.000000090</td><td>$9,000</td></tr>
              <tr><td>10</td><td>50B</td><td>$0.000000100</td><td>$5,000</td></tr>
            </tbody>
            <tfoot class="font-bold border-t-2 border-green-700">
              <tr>
                <td>Total</td>
                <td>3T</td>
                <td>-</td>
                <td>~$214,550*</td>
              </tr>
            </tfoot>
        </table>
        <p class="text-xs text-gray-400 mt-2">*A projeção totaliza ~$214k se todos os tokens forem vendidos. A venda será interrompida automaticamente pelo contrato quando o hardcap de **$200.000** for atingido.</p>
      </section>

      <section class="mb-10">
        <h2 class="text-2xl font-semibold mb-4">📊 Vesting Summary by Stage Group</h2>
        <div class="overflow-x-auto rounded-md">
          <table class="w-full text-sm table-fixed border-separate border-spacing-y-2">
            <thead class="bg-[#1d2030] text-green-400">
              <tr class="text-left">
                <th class="px-3 py-2 w-1/4">Group</th>
                <th class="px-3 py-2 w-1/4">Tokens</th>
                <th class="px-3 py-2 w-1/4">Cliff</th>
                <th class="px-3 py-2 w-1/4">Vesting</th>
              </tr>
            </thead>
            <tbody class="text-white">
              <tr class="bg-[#2a2d40] rounded">
                <td class="px-3 py-2">Stages 1 to 2</td>
                <td class="px-3 py-2">550B</td>
                <td class="px-3 py-2">90 days</td>
                <td class="px-3 py-2">300 days</td>
              </tr>
              <tr class="bg-[#2a2d40] rounded">
                <td class="px-3 py-2">Stages 3 to 5</td>
                <td class="px-3 py-2">1.7T</td>
                <td class="px-3 py-2">60 days</td>
                <td class="px-3 py-2">270 days</td>
              </tr>
              <tr class="bg-[#2a2d40] rounded">
                <td class="px-3 py-2">Stages 6 to 7</td>
                <td class="px-3 py-2">450B</td>
                <td class="px-3 py-2">30 days</td>
                <td class="px-3 py-2">240 days</td>
              </tr>
              <tr class="bg-[#2a2d40] rounded">
                <td class="px-3 py-2">Stages 8 to 10</td>
                <td class="px-3 py-2">300B</td>
                <td class="px-3 py-2">0 days</td>
                <td class="px-3 py-2">90–180 days</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>
