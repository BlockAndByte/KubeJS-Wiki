---
title: "Add combat attributes to pigs"
topic_id: addon.entityjs.add-combat-attributes-to-pigs
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.add-combat-attributes-to-pigs.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_add-combat-attributes-to-pigs.js`. Restart Minecraft.

## Syntax

`event.modify(type, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'minecraft:pig'` | Selects the type to use. |
| `callback` | `attributes => { … }` | Receives the attribute builder for the selected entity type. |

`attributes.add(attribute, baseValue)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `attribute` | `'minecraft:generic.attack_damage'` | Attribute to modify. |
| `baseValue` | `6` | Sets the starting attribute value before modifiers. |

`attributes.add(attribute)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `attribute` | `'minecraft:generic.attack_speed'` | Attribute to modify. |

`modify(type, callback)` selects an existing entity type. `add(attribute, value)` supplies a base value. Omit the value to use the default.

## Example

```javascript
// Add combat attributes to pigs.
EntityJSEvents.attributes(event => {
	// Select the pig entity type and configure its attributes.
	event.modify('minecraft:pig', attributes => {
		// Set base attack damage to six.
		attributes.add('minecraft:generic.attack_damage', 6)
		attributes.add('minecraft:generic.attack_speed')
	})
})
```

## What it does

A new pig had base attack damage 6 and an attack speed attribute. A comparison cow had no attack speed attribute. Adding attributes alone does not give pigs an attack goal.
