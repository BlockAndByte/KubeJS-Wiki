---
layout: wiki
title: "Check a fluid filter"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_tank_valid`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hook_tank_valid')
    .blockEntity(info => info.fluidTank('tank', ['north'], 1000, 'minecraft:water'))
    .rightClick(ctx => {
      const be = ctx.getBlock().getEntity()
      const tank = be.fluidWrappers.get('tank')
      tank.setFluid(Fluid.of('minecraft:water', 500))
      const water = tank.getResource(0)
      tank.setFluid(Fluid.of('minecraft:lava', 500))
      const lava = tank.getResource(0)
      const result = String(lava.getFluid().toString() + ' / ' + tank.isValid(0, water) + ' / ' + tank.isValid(0, lava))
      be.data.putString('last_check', result)
      console.info(result)
    })
})
```

## What it does

Checks water and lava against the water filter. The log shows `minecraft:lava / true / false`. Directly setting the fluid can bypass the filter, so check `isValid` before writing.
