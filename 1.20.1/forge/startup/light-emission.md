---
title: "Change emitted light"
topic_id: core.startup.light-emission
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.light-emission.example1
---

Save this in `kubejs/startup_scripts/light-emission.js`. Restart the server.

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
	// Select stone and set its emitted light.
	event.modify('minecraft:stone', block => {
		block.lightEmission = 9
	})
})
```

To combine settings for `minecraft:stone`, add these lines at the start of the `block => { … }` callback.

- `block.destroySpeed = 4`
- `block.explosionResistance = 18`
- `block.soundType = 'wood'`

## What it does

The stone block state reported a light emission of nine. Setting the stone state to 9 changed its reported emission from zero to 9. Restoring the value returned it to zero. This checks the state value only.
