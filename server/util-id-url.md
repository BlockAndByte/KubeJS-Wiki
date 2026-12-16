---
layout: wiki
title: "Encode an identifier for a URL"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-id-url ' + ID.url('minecraft:block/stone'))
})
```

## What it does

The encoded result is `minecraft/block%2Fstone`. The embedded slash becomes `%2F`.
