---
title: "Replace an entity's drops"
topic_id: core.server.add-drop
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-drop.example1
---

Save this in `kubejs/server_scripts/add-drop.js`. Start the server.

## Syntax

`EntityEvents.drops(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:pig'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.drops` fires. |

`event.drops.clear()`

`event.drops.clear()` Clear the original drops.

## Example

```javascript
// Pass the pig entity ID and a handler for its drops.
EntityEvents.drops('minecraft:pig',event=>{
	// Clear the original drops.
	event.drops.clear()
	// Add an apple and keep the resulting item entity.
	const a=event.addDrop('minecraft:apple')
	// Supply the diamond hoe and a probability of one for a guaranteed drop.
	const b=event.addDrop('minecraft:diamond_hoe',1)
})
```

## What it does

Clearing the pig's drops and adding an apple and a diamond hoe spawned just those two items. Both started with a pickup delay of ten ticks. Passing an empty stack returned null without creating a drop.
