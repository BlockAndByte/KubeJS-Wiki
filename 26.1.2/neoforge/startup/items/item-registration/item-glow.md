---
title: Give an item a glint
topic_id: core.startup.item-glow
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-glow.example
section: Startup scripts
related:
  - core.startup.item-custom-name
  - core.startup.item-repair
  - core.startup.item-durability
  - core.startup.item-only
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).glow(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_glow'` | Registry name for the new entry. |
| `enabled` | `true` | Controls whether the item displays a glint. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_glow with the settings below.
	event.create('kubejs:item_glow').glow(true)
})
```

### Example with optional settings

Replace `event.create('kubejs:item_glow')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_glow').rarity('rare').fireResistant(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The registered stack reports that it has a glint.
