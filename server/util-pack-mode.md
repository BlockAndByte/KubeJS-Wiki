---
layout: wiki
title: "Read the pack mode"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('util-pack-mode ' + (Platform.getPackMode() === ''))
})
```

## What it does

Checks for an empty pack mode. This install returned an empty string.
