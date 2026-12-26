---
title: Edit a shared list
topic_id: addon.commonjs.commonjs-array
kind: guide
addon_id: commonjs
folders:
  - server_scripts
examples:
  - addon.commonjs.commonjs-array.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use a shared list to store item IDs.

## Syntax

`supplies.splice(start, deleteCount, item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `start` | `1` | Index at which to begin changing the list. |
| `deleteCount` | `1` | Number of existing entries to remove at the starting index. |
| `item` | `'minecraft:bread'` | Item or stack to use. |

`supplies.splice(1, 1, 'minecraft:bread')` Index, delete count, inserted item.

## Example

```javascript
// Start with two Minecraft item IDs.
// Key, initial value.
const supplies = SyncArray('example_supplies', ['minecraft:stick', 'minecraft:apple'])

supplies.push('minecraft:diamond')
// Index, delete count, inserted item.
supplies.splice(1, 1, 'minecraft:bread')
console.info(supplies.join(', '))
```

## What it does

The server logs the IDs for a stick, bread and a diamond in that order. The splice replaces only the apple. In a two-player test, the shared value was 11 for both clients. Each player read a separate number, object field and array element. The host read 14, 15 and 16. The second player read 24, 25 and 26.
