---
title: Give an item durability
topic_id: core.startup.item-durability
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-durability.example
section: Startup scripts
related:
  - core.startup.item-repair
  - core.startup.item-glow
  - core.startup.item-only
  - core.startup.item-single
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).maxDamage(durability)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_durability'` | Registry name for the new entry. |
| `durability` | `60` | Maximum damage the item can take before it breaks. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_durability with the settings below.
	event.create('kubejs:item_durability').maxDamage(60)
})
```

### Example with optional settings

Replace `event.create('kubejs:item_durability')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_durability').rarity('rare').fireResistant(true).glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

Sets maximum damage to 60.
