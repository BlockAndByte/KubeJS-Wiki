---
layout: wiki
title: "Check the loaded mod map"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('util-mod-list ' + (Platform.getMods().containsKey('minecraft')))
})
```

## What it does

Checks the mod map for `minecraft`. The key was present.
