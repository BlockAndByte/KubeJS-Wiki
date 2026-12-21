---
title: Set a stack limit
topic_id: core.startup.item-stack
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-stack.example
section: Startup scripts
related:
  - core.startup.item-crafting
  - core.startup.item-component
  - core.startup.item-fire-option
  - core.startup.item-lifespan
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.maxStackSize(24)`.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_stack with the settings below.
	event.create('kubejs:item_stack').maxStackSize(24)
})
```

## What it does

Sets the new item’s stack limit to 24.
