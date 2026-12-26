---
title: Make an item unstackable
topic_id: core.startup.item-single
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-single.example
section: Startup scripts
related:
  - core.startup.item-only
  - core.startup.item-fire
  - core.startup.item-damage
  - core.startup.item-durability
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).unstackable()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_single'` | Registry name for the new entry. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_single with the settings below.
	event.create('kubejs:item_single').unstackable()
})
```

## What it does

Limits the new item to one per stack.
