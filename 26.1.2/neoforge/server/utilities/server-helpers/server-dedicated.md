---
title: Check for a dedicated server
topic_id: core.server.server-dedicated
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-dedicated.example
section: Server scripts
related:
  - core.server.server-entities
  - core.server.server-players
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`event.server.dedicated` checks whether the server identifies itself as dedicated.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('server-dedicated ' + event.server.dedicated)
})
```

## What it does

The isolated GameTest server reported `false`. A headless test server can differ from a dedicated server.
