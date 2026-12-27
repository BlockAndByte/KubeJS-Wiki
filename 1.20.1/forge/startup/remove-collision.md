---
title: "Remove block collision"
topic_id: core.startup.remove-collision
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.remove-collision.example1
---

Save this in `kubejs/startup_scripts/remove-collision.js`. Restart the server.

Use a disposable world. This changes collision for existing stone throughout the game.

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:stone'` | Selects the entries to modify. |
| `callback` | `block => { … }` | Receives the selected entry so its properties can be changed. |

## Example

```javascript
// Modify a registered block.
BlockEvents.modification(event => {
	// Select stone and disable collision.
	event.modify('minecraft:stone', block => {
		block.hasCollision = false
	})
})
```

To combine settings for `minecraft:stone`, add these lines at the start of the `block => { … }` callback.

- `block.destroySpeed = 4`
- `block.explosionResistance = 18`
- `block.soundType = 'wood'`

## What it does

The collision shape for stone was empty after startup.
