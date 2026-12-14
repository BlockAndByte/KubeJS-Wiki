---
layout: wiki
title: "Read energy as a long"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_energy_amount`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hook_energy_amount')
    .blockEntity(info => info.energyStorage('battery', ['east'], 1000, 100, 80, 0))
    .rightClick(ctx => {
      const be = ctx.getBlock().getEntity()
      const battery = be.energyWrappers.get('battery')
      battery.setEnergyStored(350)
      const result = String(battery.getAmountAsLong())
      be.data.putString('last_check', result)
      console.info(result)
    })
})
```

## What it does

Reads the current charge as a long integer. The log shows `350`.
