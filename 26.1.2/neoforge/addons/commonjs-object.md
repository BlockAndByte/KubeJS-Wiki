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

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Change one field while keeping the other fields.

```javascript
// Store two counts under the same key.
const stock = SyncObject('example_stock', { apples: 2, sticks: 4 })

CommonSync.assign(stock, { apples: 5 })
console.info('Stock totals ' + stock.apples + ' apples and ' + stock.sticks + ' sticks')
```

## What it does

The server logs 5 apples and 4 sticks. The patch changes the apple count and keeps the stick count. The dedicated server produced the same pair of values during startup.
