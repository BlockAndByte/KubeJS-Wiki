---
layout: wiki
title: "Choose point of interest states"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('point_of_interest_type', event => {
  event.create('kubejs:point_of_interest_type_states').blocks([Block.getBlock('minecraft:emerald_block').defaultBlockState()])
})
```

## What it does

The registered point of interest matches exactly one state, the default state of an emerald block.
