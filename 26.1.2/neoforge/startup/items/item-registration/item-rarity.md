---
title: Choose item rarity
topic_id: core.startup.item-rarity
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-rarity.example
section: Startup scripts
related:
  - core.startup.item-color
  - core.startup.item-jukebox
  - core.startup.item-custom-name
  - core.startup.item-repair
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).rarity(rarity)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_rarity'` | Registry name for the new entry. |
| `rarity` | `'epic'` | Rarity assigned to the entry. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_rarity with the settings below.
	event.create('kubejs:item_rarity').rarity('epic')
})
```

### Example with optional settings

Replace `event.create('kubejs:item_rarity')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_rarity').fireResistant(true).glow(true).maxStackSize(8)`

- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The registered item reports `EPIC` rarity.
