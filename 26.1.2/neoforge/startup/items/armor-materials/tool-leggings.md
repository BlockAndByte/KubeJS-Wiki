---
title: Choose a leggings material
topic_id: core.startup.tool-leggings
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tool-leggings.example
section: Startup scripts
related:
  - core.startup.tool-chestplate
  - core.startup.tool-helmet
  - core.startup.tool-animal
  - core.startup.tool-boots
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id, type).material(material)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:tool_leggings'` | The registry name for the new entry. |
| `type` | `'leggings'` | Selects the builder type. |
| `material` | `'iron'` | Material used to build the entry. |

Use `.material('iron')` on the `leggings` builder. The damage limit here measures durability.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:tool_leggings with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:tool_leggings', 'leggings').material('iron')
})
```

### Example with optional settings

Replace `event.create('kubejs:tool_leggings', 'leggings')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:tool_leggings', 'leggings').rarity('rare').fireResistant(true).glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

Using the iron material sets the maximum damage value to 225 for this armor item.
