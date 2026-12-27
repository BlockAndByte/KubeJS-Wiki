---
title: Add an effect attribute modifier
topic_id: core.startup.mob-effect-modifier
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.mob-effect-modifier.example
section: Startup scripts
related:
  - core.startup.potion-basic
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'mob_effect'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).modifyAttribute(attributeId, modifierId, amount, operation)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:mob_effect_modifier'` | Registry name for the new entry. |
| `attributeId` | `'minecraft:max_health'` | Attribute whose value changes. |
| `modifierId` | `'kubejs:extra_health'` | Identifier used to distinguish and remove the modifier. |
| `amount` | `4` | Modifier magnitude interpreted according to the operation. |
| `operation` | `'add_value'` | How the modifier changes the attribute. |

`.modifyAttribute(attributeId, modifierId, amount, operation)` targets maximum health. The second ID identifies this particular modifier.

## Example

```javascript
// Target the mob_effect registry and use the callback to register entries.
StartupEvents.registry('mob_effect', event => {
	// Register kubejs:mob_effect_modifier with the settings below.
	event
		.create('kubejs:mob_effect_modifier')
		// Attribute, ID, amount, operation.
		.modifyAttribute('minecraft:max_health', 'kubejs:extra_health', 4, 'add_value')
})
```

### Example with optional settings

Replace `event.create('kubejs:mob_effect_modifier')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:mob_effect_modifier').beneficial().color(0x12ab34)`

- `.beneficial()` Classifies the effect as beneficial.
- `.color(0x12ab34)` Uses the effect color #12AB34.

## What it does

Applying the effect’s attribute modifiers at amplifier 0 increased a test chicken’s maximum health by 4.
