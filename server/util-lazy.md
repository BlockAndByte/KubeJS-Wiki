---
layout: wiki
title: "Cache a calculated value"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  let calls = 0
  const value = Utils.lazy(() => ++calls)
  console.info('util-lazy ' + (value.get() + ' / ' + value.get() + ' / ' + calls))
})
```

## What it does

Two reads returned one. The counter shows that the supplier ran once.
