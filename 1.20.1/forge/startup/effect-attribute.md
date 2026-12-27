---
title: "Change an attribute while an effect lasts"
topic_id: core.startup.effect-attribute
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.effect-attribute.example1
---

Save this in `kubejs/startup_scripts/effect-attribute.js`. Restart the server.

## Syntax

`event.create(id).category(category).modifyAttribute(attribute, id, amount, operation)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'heart'` | Registry name for the new entry. |
| `category` | `'beneficial'` | Category assigned to the entry. |
| `attribute` | `'minecraft:generic.max_health'` | Attribute to modify. |
| `modifyAttribute.id` | `'kubejs:heart_health'` | Identifier that distinguishes this modifier from others on the same attribute. |
| `amount` | `2` | Modifier magnitude interpreted according to the operation. |
| `operation` | `'addition'` | How the modifier changes the attribute. |

## Example

```javascript
// Choose the status effect registry and supply its callback.
StartupEvents.registry('mob_effect', event => {
	// Register a beneficial effect.
	event.create('heart').category('beneficial')
		// Set the attribute ID, modifier ID, base amount of two and additive operation.
		.modifyAttribute('minecraft:generic.max_health','kubejs:heart_health',2,'addition')
})
```

### Example with optional settings

Replace `event.create('heart')` with the following expression. Keep the rest of the chain in place.

`event.create('heart').color(0x12ab34)`

- `.color(0x12ab34)` Uses the effect color #12AB34.

## What it does

The effect raised the pig's maximum health from 10 to 14 at amplifier one. After eight ticks it expired and maximum health returned to 10.
