---
title: Check the entity iterator
topic_id: core.server.server-entities
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-entities.example
section: Server scripts
related:
  - core.server.server-dedicated
  - core.server.server-players
  - core.server.server-entity
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`event.server.mcEntities.iterator()`

Returns an iterator. This checks its availability without counting entities.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('server-entities ' + (event.server.mcEntities.iterator() != null))
})
```

## What it does

Obtains an iterator over the server’s entities without requiring the world to contain any particular entity.
