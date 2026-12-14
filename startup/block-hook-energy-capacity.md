---
layout: wiki
title: "Read energy capacity"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_energy_capacity`. Right-click it while holding stone and check the server log.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hook_energy_capacity')
    .blockEntity(info => info.energyStorage('battery', ['east'], 1000, 100, 80, 0))
    .rightClick(ctx => {
      const be = ctx.getBlock().getEntity()
      const battery = be.energyWrappers.get('battery')
      const result = String(battery.getCapacityAsLong())
      be.data.putString('last_check', result)
      console.info(result)
    })
})
```

## What it does

Reads the configured capacity of `1000` even when the battery is empty.
