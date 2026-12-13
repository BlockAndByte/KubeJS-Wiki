---
layout: wiki
title: "Create decimal tags"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const tag = NBT.compoundTag({
    float: NBT.floatTag(1.5), f: NBT.f(1.5),
    double: NBT.doubleTag(1.5), d: NBT.d(1.5)
  })
  console.info('nbt-decimals ' + (tag.toString()))
})
```

## What it does

The float forms printed `1.5f`. The double forms printed `1.5d`.
