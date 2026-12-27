---
title: Change friction
topic_id: core.startup.block-modify-friction
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-modify-friction.example
section: Startup scripts
related:
  - core.startup.change-block-properties
  - core.startup.block-modify-sound
  - core.startup.block-modify-tool
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:white_glazed_terracotta'` | Selects the entries to modify. |
| `callback` | `block => { … }` | Receives the selected entry so its properties can be changed. |

Inside the modification callback, set `block.friction` to `0.875`.

## Example

```javascript
// Modify the registered content configured below.
BlockEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:white_glazed_terracotta and apply the changes in the callback.
	event.modify('minecraft:white_glazed_terracotta', block => {
		block.friction = 0.875
	})
})
```

To combine settings for `minecraft:white_glazed_terracotta`, add these lines at the start of the `block => { … }` callback.

- `block.jumpFactor = 1.5`
- `block.speedFactor = 0.75`

## What it does

White glazed terracotta has a friction value of 0.875.
