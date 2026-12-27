---
title: Change the correct tool requirement
topic_id: core.startup.block-modify-tool
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-modify-tool.example
section: Startup scripts
related:
  - core.startup.block-modify-sound
  - core.startup.block-modify-friction
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:brown_glazed_terracotta'` | Selects the entries to modify. |
| `callback` | `block => { … }` | Receives the selected entry so its properties can be changed. |

Inside the modification callback, set `block.requiresTool` to `false`.

## Example

```javascript
// Modify the registered content configured below.
BlockEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:brown_glazed_terracotta and apply the changes in the callback.
	event.modify('minecraft:brown_glazed_terracotta', block => {
		block.requiresTool = false
	})
})
```

To combine settings for `minecraft:brown_glazed_terracotta`, add these lines at the start of the `block => { … }` callback.

- `block.destroySpeed = 4`
- `block.explosionResistance = 18`
- `block.soundType = 'wood'`

## What it does

The correct-tool requirement on brown glazed terracotta is `false` after startup.
