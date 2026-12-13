---
layout: wiki
title: "Repeat a random sequence"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const a = Utils.newRandom(42)
  const b = Utils.newRandom(42)
  console.info('util-random ' + (a.nextInt(100) + ' / ' + b.nextInt(100) + ' / ' + Utils.getRandom().nextInt(1) + ' / ' + Utils.randomOf(a, ['stick'])))
})
```

## What it does

Two generators seeded with 42 returned the same first number. A bound of one only allows zero. Picking from a one-entry list returned that entry.
