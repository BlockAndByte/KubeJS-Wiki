---
layout: wiki
title: "Commit a water insertion"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_tank_tx_insert`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hook_tank_tx_insert')
    .blockEntity(info => info.fluidTank('tank', ['north'], 1000, 'minecraft:water'))
    .rightClick(ctx => {
      const be = ctx.getBlock().getEntity()
      const tank = be.fluidWrappers.get('tank')
      const Transaction = Java.loadClass('net.neoforged.neoforge.transfer.transaction.Transaction')
      tank.setFluid(Fluid.of('minecraft:water', 250))
      const tx = Transaction.openRoot()
      let moved
      try {
        moved = tank.insert(0, tank.getResource(0), 150, tx)
        tx.commit()
      } finally {
        tx.close()
      }
      const result = String(moved + ' / ' + tank.getAmountAsLong(0))
      be.data.putString('last_check', result)
      console.info(result)
    })
})
```

## What it does

Starts with 250 mB of water and requests an insertion of 150. The tank accepts the entire transfer. Committing applies the change. The log shows `150 / 400` for the amount offered by the transaction and the final stored amount.
