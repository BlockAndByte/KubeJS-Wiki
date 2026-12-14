---
layout: wiki
title: "Roll back a water extraction"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_tank_tx_extract_rollback`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hook_tank_tx_extract_rollback')
    .blockEntity(info => info.fluidTank('tank', ['north'], 1000, 'minecraft:water'))
    .rightClick(ctx => {
      const be = ctx.getBlock().getEntity()
      const tank = be.fluidWrappers.get('tank')
      const Transaction = Java.loadClass('net.neoforged.neoforge.transfer.transaction.Transaction')
      tank.setFluid(Fluid.of('minecraft:water', 250))
      const tx = Transaction.openRoot()
      let moved
      try {
        moved = tank.extract(0, tank.getResource(0), 150, tx)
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

Starts with 250 mB of water and requests an extraction of 150. The tank accepts the entire transfer. Closing without committing rolls it back. The log shows `150 / 250` for the amount offered by the transaction and the final stored amount.
