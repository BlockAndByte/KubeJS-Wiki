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
  - core.server.stack-loot-seed
  - core.server.stack-loot-table
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`Item.wrapItemAbility(wrapItemAbility).name()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `wrapItemAbility` | `'hoe_till'` | Item ability to convert to the scripting representation. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('stack-ability ' + Item.wrapItemAbility('hoe_till').name())
})
```

## What it does

Returns an item ability named `hoe_till`. This example looks up the ability without using a tool.
