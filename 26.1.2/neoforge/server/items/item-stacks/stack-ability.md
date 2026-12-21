---
title: Resolve a NeoForge item ability
topic_id: core.server.stack-ability
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-ability.example
section: Server scripts
related:
  - core.server.stack-identity
  - core.server.round-trip-stack-codec
  - core.server.stack-loot-seed
  - core.server.stack-loot-table
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Item.wrapItemAbility('hoe_till')`

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('stack-ability ' + Item.wrapItemAbility('hoe_till').name())
})
```

## What it does

Returns an item ability named `hoe_till`. This example looks up the ability without using a tool.
