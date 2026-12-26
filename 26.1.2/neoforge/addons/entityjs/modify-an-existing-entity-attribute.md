---
title: Modify an existing entity attribute
topic_id: addon.entityjs.modify-an-existing-entity-attribute
kind: guide
addon_id: entityjs
folders:
  - startup_scripts
examples:
  - addon.entityjs.modify-an-existing-entity-attribute.example
section: Addons
---

Put this example in `kubejs/startup_scripts/`.

## Syntax

`EntityJSEvents.attributes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `EntityJSEvents.attributes` fires. |

`attributes.add(attribute, baseValue)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `attribute` | `'minecraft:max_health'` | Attribute to modify. |
| `baseValue` | `18` | Sets the starting attribute value before modifiers. |

In `EntityJSEvents.attributes`, select pigs and pass the attribute ID and base value to `attributes.add`.

## Example

```javascript
// Handle EntityJSEvents.attributes with the callback below.
EntityJSEvents.attributes(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:pig and apply the changes in the callback.
	event.modify('minecraft:pig', attributes => {
		// Attribute, base value.
		attributes.add('minecraft:max_health', 18)
	})
})
```

## What it does

A spawned pig has a maximum health of 18.
