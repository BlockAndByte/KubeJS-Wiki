---
title: Tag a pig while it has a specific name
topic_id: addon.entityjs.entityjs-beacon
kind: guide
addon_id: entityjs
folders:
  - server_scripts
examples:
  - addon.entityjs.entityjs-beacon.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use a name tag to name a pig Beacon. The goal adds a command tag while that name is active.

## Syntax

`event.customGoal(name, priority, canUse, canContinue, interruptible, start, stop, everyTick, tick)` checks the name before starting. A null continuation check reuses the name test. The start and stop callbacks add and remove the tag.

## Example

```javascript
// Register a custom goal for pigs.
// Type, configuration callback.
EntityJSEvents.addGoalSelectors('minecraft:pig', event => {
	// Start the goal when the pig is named Beacon.
	const isBeacon = pig => pig.hasCustomName() && pig.customName.string === 'Beacon'

	// Add the tag on start and remove it when the name changes.
	// Name, priority, can use, can continue to use, is interruptable, start, stop, requires update every tick, tick.
	event.customGoal(
		'beacon', 1, isBeacon, null, true,
		pig => pig.entityTags().add('beacon'),
		pig => pig.entityTags().remove('beacon'),
		false, pig => {}
	)
})
```

## What it does

Only the pig named Beacon received the `beacon` tag. Renaming it Stone removed the tag. A `null` continuation predicate makes the goal check its start condition again.
