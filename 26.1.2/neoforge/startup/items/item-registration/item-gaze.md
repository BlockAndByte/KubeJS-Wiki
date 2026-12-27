---
title: Set gaze protection
topic_id: core.startup.item-gaze
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-gaze.example
section: Startup scripts
related:
  - core.startup.item-piglin
  - core.startup.tool-shears
  - core.startup.item-gaze-check
  - core.startup.item-width
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).protectFromGaze(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_gaze'` | Registry name for the new entry. |
| `enabled` | `true` | Controls whether the wearer is protected from an Enderman’s gaze. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_gaze with the settings below.
	event.create('kubejs:item_gaze').protectFromGaze(true)
})
```

### Example with optional settings

Replace `event.create('kubejs:item_gaze')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_gaze').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The stack reports `true` for the gaze disguise check.
