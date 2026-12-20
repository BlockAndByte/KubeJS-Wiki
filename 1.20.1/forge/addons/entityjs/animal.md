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

## What it does

Requires GeckoLib 4.8.6. Run `/summon example:field_mouse` to spawn the animal. The two size values set its width and height in blocks. This example defines the entity type and hitbox only.

```javascript
// Register a new animal type.
StartupEvents.registry('entity_type', event => {
	// The first argument names the entity and the second selects the animal builder.
	event.create('example:field_mouse', 'entityjs:animal').sized(0.6, 0.5)
})
```
