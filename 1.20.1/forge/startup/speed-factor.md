---
title: "Change a movement factor"
topic_id: core.startup.speed-factor
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.speed-factor.example1
---

Save this in `kubejs/startup_scripts/speed-factor.js`. Restart the server.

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
	// Select stone and set the speed factor.
	event.modify('minecraft:stone', block => {
		block.speedFactor = 0.75
	})
})
```

To combine settings for `minecraft:stone`, add these lines at the start of the `block => { … }` callback.

- `block.friction = 0.875`
- `block.jumpFactor = 1.5`

## What it does

Stone reported a speed factor of 0.75. This check read the property directly.
