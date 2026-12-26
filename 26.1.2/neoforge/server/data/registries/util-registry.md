---
title: Find a sound by ID
topic_id: core.server.util-registry
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-registry.example
section: Server scripts
related:
  - core.server.reg-size
  - core.server.reg-key
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Utils.getSound(id).location()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:block.stone.break'` | Identifier of the sound event to look up. |

`Utils.getSound(id)` resolves a sound event. Call `location()` to read its ID.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-registry ' + Utils.getSound('minecraft:block.stone.break').location())
})
```

## What it does

Reads back the registered ID of the stone breaking sound without playing it.
