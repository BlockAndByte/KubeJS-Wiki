---
title: Keep an animal alive during a transformation
topic_id: addon.powahjs.powah-feed-pig
kind: guide
addon_id: powahjs
folders:
  - server_scripts
examples:
  - addon.powahjs.powah-feed-pig.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

This custom interaction exchanges a carrot for bone meal when you use it on a pig. The survival test used a simulated player.

## Syntax

`PowahEvents.registerEntityTransforms(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PowahEvents.registerEntityTransforms` fires. |

`Item.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:bone_meal'` | Item ID or stack used to create the stack. |

`event.add('kubejs:feed_pig', 'minecraft:carrot', 'minecraft:pig', Item.of('minecraft:bone_meal'))` ID, input item, target entity, output item.

## Example

```javascript
// Register a transformation for pigs.
PowahEvents.registerEntityTransforms(event => {
	// Keep the pig alive and consume the supplied carrot.
	// ID, input item, target entity, output item.
	event.add('kubejs:feed_pig', 'minecraft:carrot', 'minecraft:pig', Item.of('minecraft:bone_meal'))
		.killTarget(false)
		.consumeInput(true)
})
```

## What it does

With one carrot, bone meal replaced it in hand. With three carrots, two remained in hand and the bone meal went into inventory. The pig stayed alive. The same interaction on a cow left the carrot untouched.
