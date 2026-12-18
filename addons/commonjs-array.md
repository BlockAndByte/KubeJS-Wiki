---
layout: wiki
title: "Edit a shared list"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use a shared list to store item IDs.

```javascript
// Start with two Minecraft item IDs.
const supplies = SyncArray('example_supplies', ['minecraft:stick', 'minecraft:apple'])

supplies.push('minecraft:diamond')
supplies.splice(1, 1, 'minecraft:bread')
console.info(supplies.join(', '))
```

## What it does

The server logs the IDs for a stick, bread and a diamond in that order. The splice replaces only the apple. In a two-player test, the shared value was 11 for both clients. Each player read a separate number, object field and array element. The host read 14, 15 and 16. The second player read 24, 25 and 26.
