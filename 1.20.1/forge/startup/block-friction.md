---
title: "Change block friction"
topic_id: core.startup.block-friction
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-friction.example1
---

Save this in `kubejs/startup_scripts/block-friction.js`. Restart the server.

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
	// Select stone and adjust its movement property.
	event.modify('minecraft:stone', block => {
		block.friction = 0.25
	})
})
```

To combine settings for `minecraft:stone`, add these lines at the start of the `block => { … }` callback.

- `block.jumpFactor = 1.5`
- `block.speedFactor = 0.75`

## What it does

After startup, stone reported friction of 0.25.
