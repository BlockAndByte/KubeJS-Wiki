---
title: Check the loaded mod map
topic_id: core.server.util-mod-list
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-mod-list.example
section: Server scripts
related:
  - core.server.util-loader
  - core.server.util-development
  - core.server.util-client
  - core.server.util-mod-check
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-mod-list ' + Platform.mods.containsKey('minecraft'))
})
```

## What it does

Checks the mod map for `minecraft`. The key was present.
