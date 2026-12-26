---
title: Update a shared object
topic_id: addon.commonjs.commonjs-object
kind: guide
addon_id: commonjs
folders:
  - server_scripts
examples:
  - addon.commonjs.commonjs-object.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Change one field while keeping the other fields.

## Syntax

`CommonSync.assign(target, source)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `stock` | Object that receives the copied fields. |
| `source` | `{ apples: 5 }` | Object whose fields are copied to the target. |

`CommonSync.assign(stock, { apples: 5 })` Target, properties to copy.

## Example

```javascript
// Store two counts under the same key.
// Key, initial value.
const stock = SyncObject('example_stock', { apples: 2, sticks: 4 })

// Target, properties to copy.
CommonSync.assign(stock, { apples: 5 })
console.info('Stock totals ' + stock.apples + ' apples and ' + stock.sticks + ' sticks')
```

## What it does

The server logs 5 apples and 4 sticks. The patch changes the apple count and keeps the stick count. The dedicated server produced the same pair of values during startup.

## Shared player data

A value written using a player as the key could also be read using the profile UUID or its string form.
