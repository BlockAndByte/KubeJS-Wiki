---
layout: wiki
title: "Check the entity iterator"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('server-entities ' + (event.server.getMcEntities().iterator() != null))
})
```

## What it does

Obtains an iterator over the server’s entities without requiring the world to contain any particular entity.
