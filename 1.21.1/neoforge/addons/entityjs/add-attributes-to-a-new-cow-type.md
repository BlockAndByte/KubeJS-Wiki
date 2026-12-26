---
title: "Add attributes to a new cow type"
topic_id: addon.entityjs.add-attributes-to-a-new-cow-type
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.add-attributes-to-a-new-cow-type.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_add-attributes-to-a-new-cow-type.js`. Restart Minecraft.

## Syntax

`event.create(id, type).attributes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:health_cow'` | Registry name for the new entry. |
| `type` | `'minecraft:cow'` | Uses the cow as the base entity type. |
| `callback` | `attributes => { … }` | Sets the starting attribute values for the new entity. |

`attributes.add(attribute, baseValue)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `attribute` | `'minecraft:generic.max_health'` | Attribute to modify. |
| `baseValue` | `32` | Sets the starting attribute value before modifiers. |

`event.create(type, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'kubejs:health_cow'` | Entity type whose attributes are being defined. |
| `callback` | `attributes => { … }` | Defines the attributes for the selected entity type. |

`attributes.add(attribute, baseValue)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `attribute` | `'minecraft:generic.attack_damage'` | Attribute to modify. |
| `baseValue` | `5` | Sets the starting attribute value before modifiers. |

`attributes.add(attribute)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `attribute` | `'minecraft:generic.attack_speed'` | Attribute to modify. |

`attributes(callback)` sets the starting values. `event.create(type, callback)` updates the type at attribute creation. `add(attribute)` uses the default value and `add(attribute, value)` supplies a number.

## Example

```javascript
// Give the custom cow a starting health value.
StartupEvents.registry('entity_type', event => {
	// Supply a new ID and the cow builder.
	event.create('kubejs:health_cow', 'minecraft:cow')
		.attributes(attributes => {
			// Supply the maximum health attribute and its value.
			attributes.add('minecraft:generic.max_health', 32)
		})
})

// Add attack attributes when EntityJS builds the attribute map.
EntityJSEvents.createAttributes(event => {
	// Supply the custom type and its attribute callback.
	event.create('kubejs:health_cow', attributes => {
		// Supply the attack damage attribute and its base value.
		attributes.add('minecraft:generic.attack_damage', 5)
		attributes.add('minecraft:generic.attack_speed')
	})
})
```

## What it does

The cow had 32 maximum health and five base attack damage. Attack speed was present.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
