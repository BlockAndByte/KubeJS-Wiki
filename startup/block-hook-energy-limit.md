---
layout: wiki
title: "Fill a nearly full battery"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_energy_limit`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hook_energy_limit')
    .blockEntity(info => info.energyStorage('battery', ['east'], 1000, 100, 80, 0))
    .rightClick(ctx => {
      const be = ctx.getBlock().getEntity()
      const battery = be.energyWrappers.get('battery')
      battery.setEnergyStored(970)
      const added = battery.addEnergy(70, false)
      const result = String(added + ' / ' + battery.getEnergyStored())
      be.data.putString('last_check', result)
      console.info(result)
    })
})
```

## What it does

Offers 70 with only 30 free. The battery accepts 30 and reaches its capacity of 1000.
