---
title: Change a block jump factor
topic_id: core.startup.block-modify-jump
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-modify-jump.example
section: Startup scripts
related:
  - core.startup.block-modify-light
  - core.startup.block-modify-speed
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:pink_glazed_terracotta'` | Selects the entries to modify. |
| `callback` | `block => { … }` | Receives the selected entry so its properties can be changed. |

Inside the modification callback, set `block.jumpFactor` to `1.5`.

## Example

```javascript
// Modify the registered content configured below.
BlockEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:pink_glazed_terracotta and apply the changes in the callback.
	event.modify('minecraft:pink_glazed_terracotta', block => {
		block.jumpFactor = 1.5
	})
})
```

To combine settings for `minecraft:pink_glazed_terracotta`, add these lines at the start of the `block => { … }` callback.

- `block.friction = 0.875`
- `block.speedFactor = 0.75`

## What it does

Pink glazed terracotta reports a jump factor of 1.5.
