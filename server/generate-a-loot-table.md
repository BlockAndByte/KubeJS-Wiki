---
layout: wiki
title: "Generate a loot table"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.generateData('after_mods', event => {
    event.json('kubejs:loot_table/audit_torch', {
        type: 'minecraft:generic',
        pools: [{ rolls: 1, entries: [{ type: 'minecraft:item', name: 'minecraft:torch' }] }]
    })
})
```

## What it does

Loads a loot table that rolls exactly one torch.
