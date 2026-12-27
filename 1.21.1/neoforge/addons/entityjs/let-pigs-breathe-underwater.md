---
title: "Let pigs breathe underwater"
topic_id: addon.entityjs.let-pigs-breathe-underwater
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.let-pigs-breathe-underwater.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_let-pigs-breathe-underwater.js`. Restart Minecraft.

## Syntax

`pig.canBreatheUnderwater(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `enabled` | `true` | Controls whether this entity can breathe underwater. |

`canBreatheUnderwater(enabled)` sets the breathing flag for a living entity type.

## Example

```javascript
// Allow pigs to breathe underwater.
EntityJSEvents.modifyEntity(event => {
	// Supply the pig type and its modification callback.
	event.modify('minecraft:pig', pig => {
		pig.canBreatheUnderwater(true)
	})
})
```

## What it does

The pig reported underwater breathing while a cow retained its original false flag. In a submerged test with AI disabled and air set to 4, the pig still had 4 air after 40 ticks. A cow under the same conditions had −16 air and had lost two health points.
