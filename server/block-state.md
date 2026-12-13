---
layout: wiki
title: "Change a block state in memory"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const text = Block.toBlockStateString('minecraft:oak_log', { axis: 'x' })
  const state = Block.parseBlockState(text)
  const other = Block.withProperties(state, { axis: 'z' })
  console.info('block-state ' + (text + ' ' + state + ' ' + other))
})
```

## What it does

Builds and parses the X-axis oak log state. Applying `axis: 'z'` returns the Z-axis state while the first state still reports X.
