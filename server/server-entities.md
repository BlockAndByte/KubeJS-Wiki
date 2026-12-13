---
layout: wiki
title: "Check the entity iterator"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('server-entities ' + (event.server.getMcEntities().iterator() != null))
})
```

## What it does

Obtains an iterator over the server’s entities without requiring the world to contain any particular entity.
