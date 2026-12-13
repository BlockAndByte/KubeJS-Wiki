---
layout: wiki
title: "Read registry access"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const access = Registry.access()
  console.info('reg-access ' + ([access.item().key().identifier(), access.block().key().identifier(), access.wrapRegistry('minecraft:item').contains('minecraft:stick'), access.registries().count()].join(' / ')))
})
```

## What it does

Reads the item and block registry IDs, checks for a stick in the wrapped item registry and counts the available registries.
