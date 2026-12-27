---
title: "Make bats sensitive to water"
topic_id: addon.entityjs.make-bats-sensitive-to-water
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.make-bats-sensitive-to-water.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_make-bats-sensitive-to-water.js`. Restart Minecraft.

## Syntax

`event.modify(entityType, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entityType` | `'minecraft:bat'` | Entity type whose behavior or attributes should change. |
| `callback` | `bat => { … }` | Receives the selected entry so its properties can be changed. |

`modify(entityType, callback)` supplies a builder for that type. `isSensitiveToWater(() => true)` enables the water sensitivity flag.

## Example

```javascript
// Change how a bat responds to water.
EntityJSEvents.modifyEntity(event => {
	// Supply the entity type and configure the mob builder.
	event.modify('minecraft:bat', bat => {
		bat.isSensitiveToWater(() => true)
	})
})
```

## What it does

A newly created bat reported water sensitivity. After 40 ticks under water with AI disabled and air starting at 4, the sensitive bat had one health point left. A control bat had four. Both had −16 air.
