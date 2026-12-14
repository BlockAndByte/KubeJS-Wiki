---
layout: wiki
title: "Remove energy"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_energy_remove`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hook_energy_remove')
    .blockEntity(info => info.energyStorage('battery', ['east'], 1000, 100, 80, 0))
    .rightClick(ctx => {
      const be = ctx.getBlock().getEntity()
      const battery = be.energyWrappers.get('battery')
      battery.setEnergyStored(250)
      const removed = battery.removeEnergy(150, false)
      const result = String(removed + ' / ' + battery.getEnergyStored())
      be.data.putString('last_check', result)
      console.info(result)
    })
})
```

## What it does

Removes 150 from 250. The log shows `150 / 100` for the amount removed and the remaining charge.
