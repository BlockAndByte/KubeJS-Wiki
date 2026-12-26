---
title: Return a bucket after crafting
topic_id: core.startup.item-crafting
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-crafting.example
section: Startup scripts
related:
  - core.startup.item-fire-option
  - core.startup.item-stack
  - core.startup.item-component
  - core.startup.item-damage
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).craftingRemainingItem(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_crafting'` | Registry name for the new entry. |
| `callback` | `stack => { … }` | Returns the stack left in the grid after crafting. |

`.craftingRemainingItem(callback)` receives the input stack and returns the stack left after crafting.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_crafting with the settings below.
	event.create('kubejs:item_crafting').craftingRemainingItem(stack => Item.of('minecraft:bucket'))
})
```

## What it does

The callback returns one empty bucket as the crafting remainder for the registered item.
