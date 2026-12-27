---
title: "Change a jump factor"
topic_id: core.startup.jump-factor
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.jump-factor.example1
---

Save this in `kubejs/startup_scripts/jump-factor.js`. Restart the server.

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
	// Select stone and set the jump factor.
	event.modify('minecraft:stone', block => {
		block.jumpFactor = 1.5
	})
})
```

To combine settings for `minecraft:stone`, add these lines at the start of the `block => { … }` callback.

- `block.friction = 0.875`
- `block.speedFactor = 0.75`

## What it does

Stone reported a jump factor of 1.5.
