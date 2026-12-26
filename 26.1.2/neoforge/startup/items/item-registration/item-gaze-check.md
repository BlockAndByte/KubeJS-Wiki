---
title: Check gaze protection
topic_id: core.startup.item-gaze-check
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-gaze-check.example
section: Startup scripts
related:
  - core.startup.item-action
  - core.startup.item-piglin-check
  - core.startup.item-snow-check
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).protectFromGaze(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_gaze_check'` | Registry name for the new entry. |
| `callback` | `(stack, wearer, entity) => { … }` | Determines whether the worn item protects against an Enderman’s gaze. |

`.protectFromGaze(callback)` passes the stack, wearer and other entity. This callback accepts a stack of exactly one.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_gaze_check with the settings below.
	event
		.create('kubejs:item_gaze_check')
		.protectFromGaze((stack, wearer, entity) => stack.getCount() === 1)
})
```

## What it does

The callback checks the stack count. The gaze disguise query accepted a one-item stack.
