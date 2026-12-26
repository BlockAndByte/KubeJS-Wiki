---
title: Set piglin neutrality
topic_id: core.startup.item-piglin
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-piglin.example
section: Startup scripts
related:
  - core.startup.item-gaze
  - core.startup.tool-shears
  - core.startup.item-animation
  - core.startup.item-piglin-check
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).makesPiglinsNeutral(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_piglin'` | Registry name for the new entry. |
| `enabled` | `true` | Controls whether the item keeps piglins neutral. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_piglin with the settings below.
	event.create('kubejs:item_piglin').makesPiglinsNeutral(true)
})
```

## What it does

The piglin neutrality check returns `true` for this stack.
