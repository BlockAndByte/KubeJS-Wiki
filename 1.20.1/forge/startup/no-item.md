---
title: "Register a block without an item"
topic_id: core.startup.no-item
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.no-item.example1
---

Save this in `kubejs/startup_scripts/no-item.js`. Restart the server.

## Syntax

`event.create(id).noItem().noDrops().noCollision()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'marker'` | Registry name for the new entry. |

## Example

```javascript
// Select the block registry and supply its callback.
StartupEvents.registry('block', event => {
	// Create a marker without an inventory item, drops or collision.
	event.create('marker').noItem().noDrops().noCollision()
})
```

## What it does

The marker existed as a block with an empty collision shape and no drops. There was no item under the same ID.
