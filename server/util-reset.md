---
layout: wiki
title: "Clear a counting map"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const counts = Utils.newCountingMap()
  counts.set('stick', 2)
  counts.add('stick', 3)
  counts.add('diamond', 1)
  let seen = 0
  counts.forEach(entry => seen++)
  counts.clear()
  console.info('util-reset ' + (seen + ' / ' + counts.getSize() + ' / ' + counts.getTotalCount()))
})
```

## What it does

Visits both entries, clears the counts, then reads zero for both the number of keys and the total count.
