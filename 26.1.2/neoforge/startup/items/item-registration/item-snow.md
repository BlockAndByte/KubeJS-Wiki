---
title: Allow walking on powder snow
topic_id: core.startup.item-snow
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-snow.example
section: Startup scripts
related:
  - core.startup.item-tooltip
  - core.startup.item-immune
  - core.startup.item-snow-check
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).canWalkOnPowderedSnow(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_snow'` | Registry name for the new entry. |
| `enabled` | `true` | Controls whether the wearer can walk over powdered snow. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_snow with the settings below.
	event.create('kubejs:item_snow').canWalkOnPowderedSnow(true)
})
```

## What it does

The powder snow check returns `true` for this stack.
