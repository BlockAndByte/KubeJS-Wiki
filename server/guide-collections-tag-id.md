---
layout: wiki
title: "Read a tag wrapper’s identifier"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
// Apply these tag changes when tags load or reload.
ServerEvents.tags('item', event => {
	// Look up minecraft:planks in event.
	const tag = event.get('minecraft:planks')
	console.info('Read a tag wrappers identifier = ' + tag.id().toString())
})
```

## What it does

The item tag wrapper reports `minecraft:planks`.
