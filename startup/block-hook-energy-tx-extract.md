---
layout: wiki
title: "Commit an energy extraction"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_energy_tx_extract`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hook_energy_tx_extract')
    .blockEntity(info => info.energyStorage('battery', ['east'], 1000, 100, 80, 0))
    .rightClick(ctx => {
      const be = ctx.getBlock().getEntity()
      const battery = be.energyWrappers.get('battery')
      const Transaction = Java.loadClass('net.neoforged.neoforge.transfer.transaction.Transaction')
      battery.setEnergyStored(250)
      const tx = Transaction.openRoot()
      let moved
      try {
        moved = battery.extract(150, tx)
        tx.commit()
      } finally {
        tx.close()
      }
      const result = String(moved + ' / ' + battery.getEnergyStored())
      be.data.putString('last_check', result)
      console.info(result)
    })
})
```

## What it does

Starts with 250 energy units and requests an extraction of 150. The configured extraction limit caps this transfer at 80. Committing applies the change. The log shows `80 / 170` for the amount offered by the transaction and the final stored amount.
