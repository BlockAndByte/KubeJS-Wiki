---
title: "Set block hardness"
topic_id: core.startup.block-hardness
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hardness.example1
---

Save this in `kubejs/startup_scripts/block-hardness.js`. Restart the server.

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
	// Select stone and set its hardness.
	event.modify('minecraft:stone', block => {
		block.destroySpeed = 4
	})
})
```

To combine settings for `minecraft:stone`, add these lines at the start of the `block => { … }` callback.

- `block.explosionResistance = 18`
- `block.soundType = 'wood'`

## What it does

Stone reported a destroy speed of four. On the server, changing the stone state’s destroy speed to 3 and removing its tool requirement changed both readings. Restoring them returned the speed to 1.5 and reinstated the tool requirement.

## Related tasks

- [Change friction independently](block-friction.md)
