---
title: Change a block speed factor
topic_id: core.startup.block-modify-speed
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-modify-speed.example
section: Startup scripts
related:
  - core.startup.block-modify-jump
  - core.startup.block-modify-light
  - core.startup.block-modify-name
  - core.startup.block-modify-resistance
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

Inside the modification callback, set `block.speedFactor` to `0.75`.

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:orange_glazed_terracotta'` | Selects the entries to modify. |
| `callback` | `block => { … }` | Receives the selected entry so its properties can be changed. |

## Example

```javascript
// Modify the registered content configured below.
BlockEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:orange_glazed_terracotta and apply the changes in the callback.
	event.modify('minecraft:orange_glazed_terracotta', block => {
		block.speedFactor = 0.75
	})
})
```

## What it does

The movement speed factor of orange glazed terracotta becomes 0.75.
