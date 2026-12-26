---
title: Register conditional model properties
topic_id: core.startup.model-properties
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.model-properties.example
section: Startup scripts
related:
  - core.client.blockstates
  - core.client.item-textures
  - core.startup.tint-an-item-texture
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`ItemEvents.modelProperties(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ItemEvents.modelProperties` fires. |

`event.register(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'example:first'` | Identifier to register. |
| `callback` | `() => { … }` | Handles the selected entry when the registered hook runs. |

`event.registerAll(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'example:second'` | Identifier shared by the registered entries. |
| `callback` | `() => { … }` | Computes the model property for any item stack. |

Inside `ItemEvents.modelProperties`, pass the property ID and a function returning a boolean to `register` or `registerAll`.

## Example

```javascript
// Handle ItemEvents.modelProperties with the callback below.
ItemEvents.modelProperties(event => {
	// Register using the values below.
	// Property ID, value callback.
	event.register('example:first', () => true)
	// Register all using the values below.
	// Overwrite ID, callback.
	event.registerAll('example:second', () => false)
})
```

## What it does

Registers two conditional callbacks under different IDs. Both `register` and `registerAll` wrote to the same conditional property registry. This script only registers callbacks. It supplies no item model that uses them.
