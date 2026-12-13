---
layout: wiki
title: "Register a configured feature"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.registry('minecraft:worldgen/configured_feature', event => {
    event.createFromJson('kubejs:audit_stone_feature', {
        type: 'minecraft:simple_block',
        config: {
            to_place: { type: 'minecraft:simple_state_provider', state: { Name: 'minecraft:stone' } }
        }
    })
})
```

## What it does

Registers a configured feature named kubejs:audit_stone_feature. The test invokes the loaded feature and confirms that it places stone.
