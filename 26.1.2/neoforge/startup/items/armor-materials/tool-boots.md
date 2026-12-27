---
title: Choose a boots material
topic_id: core.startup.tool-boots
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tool-boots.example
section: Startup scripts
related:
  - core.startup.tool-chestplate
  - core.startup.tool-helmet
  - core.startup.tool-leggings
  - core.startup.tool-animal
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id, type).material(material)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:tool_boots'` | The registry name for the new entry. |
| `type` | `'boots'` | Selects the builder type. |
| `material` | `'iron'` | Material used to build the entry. |

Use `.material('iron')` on the `boots` builder. The damage limit here measures durability.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:tool_boots with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:tool_boots', 'boots').material('iron')
})
```

### Example with optional settings

Replace `event.create('kubejs:tool_boots', 'boots')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:tool_boots', 'boots').rarity('rare').fireResistant(true).glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

Using the iron material sets the maximum damage value to 195 for this armor item.
