---
layout: wiki
title: "Read the stored fluid resource"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_tank_resource`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hook_tank_resource')
    .blockEntity(info => info.fluidTank('tank', ['north'], 1000, 'minecraft:water'))
    .rightClick(ctx => {
      const be = ctx.getBlock().getEntity()
      const tank = be.fluidWrappers.get('tank')
      tank.setFluid(Fluid.of('minecraft:water', 500))
      const result = String(tank.getResource(0).getFluid().toString())
      be.data.putString('last_check', result)
      console.info(result)
    })
})
```

## What it does

Reads the fluid from the resource at index `0`. The log shows `minecraft:water`.
