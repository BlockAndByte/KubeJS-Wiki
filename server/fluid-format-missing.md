---
layout: wiki
title: "Detect an unknown fluid ID"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const parsed = Fluid.ingredientOfString('minecraft:missing_fluid')
  console.info('fluid-format-missing ' + (parsed.isSuccess()))
})
```

## What it does

Parsing an unregistered fluid ID returns an unsuccessful result. Check `isSuccess()` before calling `getOrThrow()`.
