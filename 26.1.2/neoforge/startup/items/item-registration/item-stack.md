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

`event.create(id).maxStackSize(count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_stack'` | Registry name for the new entry. |
| `count` | `24` | Largest number of items permitted in one stack. |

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
