---
title: "Read an equipment tier after registration"
topic_id: core.startup.equipment-builder-fields
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.equipment-builder-fields.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/equipment-builder-fields.js`

## Syntax

`event.create(id, type).tier(name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'garden_cap'` | Registry name for the new entry. |
| `type` | `'helmet'` | Selects the builder type. |
| `name` | `'diamond'` | Name used to identify the entry. |

`.tier(name)` selects the starting material for each builder. This script stores the builders for inspection.

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('item', event => {
	// The first argument names the entry. The second selects its builder.
	global.cap = event.create('garden_cap', 'helmet').tier('diamond')
	// The first argument names the entry. The second selects its builder.
	global.spade = event.create('garden_spade', 'shovel').tier('iron')
})
```

### Example with optional settings

Replace `event.create('garden_cap', 'helmet')` with the following expression. Keep the rest of the chain in place.

`event.create('garden_cap', 'helmet').rarity('rare').fireResistant().glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The helmet builder exposed `armorType` and `armorTier`. The diamond helmet shared that material and provided three defense points. On the iron shovel builder, `toolTier` and `anim` were undefined. Reading the finished shovel’s `item.tier.uses` gave 250.
