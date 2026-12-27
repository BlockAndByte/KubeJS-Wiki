---
title: Set shears durability
topic_id: core.startup.tool-shears
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tool-shears.example
section: Startup scripts
related:
  - core.startup.item-gaze
  - core.startup.item-piglin
  - core.startup.item-animation
  - core.startup.item-duration
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id, type).maxDamage(durability)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:tool_shears'` | The registry name for the new entry. |
| `type` | `'shears'` | Selects the builder type. |
| `durability` | `155` | Maximum damage the item can take before it breaks. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:tool_shears with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:tool_shears', 'shears').maxDamage(155)
})
```

### Example with optional settings

Replace `event.create('kubejs:tool_shears', 'shears')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:tool_shears', 'shears').rarity('rare').fireResistant(true).glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The shears report a maximum damage value of 155.
