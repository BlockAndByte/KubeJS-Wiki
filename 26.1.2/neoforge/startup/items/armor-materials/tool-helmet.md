---
title: Choose a helmet material
topic_id: core.startup.tool-helmet
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tool-helmet.example
section: Startup scripts
related:
  - core.startup.tool-boots
  - core.startup.tool-chestplate
  - core.startup.tool-leggings
  - core.startup.tool-animal
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id, type).material(material)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:tool_helmet'` | The registry name for the new entry. |
| `type` | `'helmet'` | Selects the builder type. |
| `material` | `'iron'` | Material used to build the entry. |

Use `.material('iron')` on the `helmet` builder. The damage limit here measures durability.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:tool_helmet with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:tool_helmet', 'helmet').material('iron')
})
```

### Example with optional settings

Replace `event.create('kubejs:tool_helmet', 'helmet')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:tool_helmet', 'helmet').rarity('rare').fireResistant(true).glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

Using the iron material sets the maximum damage value to 165 for this armor item.
