---
layout: wiki
title: "Normalize event names"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('string-event ' + (StringUtils.stripIdForEvent('minecraft:diamond_hoe') + ' ' + StringUtils.stripEventName('PlayerEvents.loggedIn') + ' ' + StringUtils.getUniqueId({ item: 'minecraft:stick' })))
})
```

## What it does

Replaces the ID separator with a dot, leaves `PlayerEvents.loggedIn` unchanged, and prints an ID generated from the supplied JSON.
