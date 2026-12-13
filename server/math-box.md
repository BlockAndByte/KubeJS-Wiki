---
layout: wiki
title: "Create a bounding box"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const a = AABB.of(0, 0, 0, 2, 3, 4)
  const b = AABB.ofSize(2, 3, 4)
  const c = AABB.ofSize(KMath.v3(10, 10, 10), 2, 3, 4)
  console.info('math-box ' + (a + ' ' + b + ' ' + c))
})
```

## What it does

`of` uses two corners. `ofSize` centers the same dimensions at the origin or at a supplied position. The third box spans X from 9 to 11.
