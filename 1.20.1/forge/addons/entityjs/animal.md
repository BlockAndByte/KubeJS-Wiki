---
title: "Register an animal"
topic_id: addon.entityjs.animal
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.animal.example1
---

Requires [EntityJS 0.7.6](https://modrinth.com/mod/entityjs/version/Jvo8lbqP).

`kubejs/startup_scripts/entityjs_animal.js`

Install GeckoLib 4.8.6 alongside EntityJS.

## Syntax

`event.create(id, type).sized(width, height)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'example:field_mouse'` | The registry name for the new entry. |
| `type` | `'entityjs:animal'` | Selects the builder type. |
| `width` | `0.6` | Width of the hitbox in blocks. |
| `height` | `0.5` | Height of the hitbox in blocks. |

`.sized(width, height)` sets the hitbox dimensions in blocks.

## Example

```javascript
// Register a new animal type.
StartupEvents.registry('entity_type', event => {
	// The first argument names the entity and the second selects the animal builder.
	event.create('example:field_mouse', 'entityjs:animal').sized(0.6, 0.5)
})
```

## What it does

Run `/summon example:field_mouse` to spawn the animal. The two size values set its width and height in blocks. This example defines the entity type and hitbox only.
