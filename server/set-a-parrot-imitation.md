---
layout: wiki
title: "Set a parrot imitation"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.generateData('after_mods', event => {
    event.setParrotImitation('minecraft:pig', 'minecraft:entity.zombie.ambient')
})
```

## What it does

Uses the zombie ambient sound for the pig’s parrot-imitation entry.
