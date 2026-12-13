---
layout: wiki
title: "Create identity matrices"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const a = KMath.m3f()
  const b = KMath.m4f()
  const q = KMath.quaternion(0, 0, 0, 1)
  console.info('math-matrix ' + (a.m00() + ' ' + a.m01() + ' ' + b.m33() + ' ' + q.w))
})
```

## What it does

Reads diagonal and off-diagonal entries from the new matrices and the last component of a quaternion. The values are 1, 0, 1 and 1.
