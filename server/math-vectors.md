---
layout: wiki
title: "Create position vectors"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const point = KMath.v3(1, 2, 3)
  const precise = KMath.v3d(4, 5, 6)
  const small = KMath.v3f(7, 8, 9)
  const four = KMath.v4f(10, 11, 12, 13)
  console.info('math-vectors ' + (point.x + ' ' + precise.y + ' ' + small.z + ' ' + four.w))
})
```

## What it does

Builds a Minecraft position vector, double and float vectors, and a four-component float vector. The log shows one coordinate from each.
