---
title: Change a block translation key
topic_id: core.startup.block-modify-name
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-modify-name.example
section: Startup scripts
related:
  - core.startup.block-modify-light
  - core.startup.block-modify-speed
  - core.startup.block-modify-resistance
  - core.startup.block-modify-hardness
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

Inside the modification callback, set `block.nameKey` to `'block.minecraft.terracotta'`.

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:purple_glazed_terracotta'` | Selects the entries to modify. |
| `callback` | `block => { … }` | Receives the selected entry so its properties can be changed. |

## Example

```javascript
// Modify the registered content configured below.
BlockEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:purple_glazed_terracotta and apply the changes in the callback.
	event.modify('minecraft:purple_glazed_terracotta', block => {
		block.nameKey = 'block.minecraft.terracotta'
	})
})
```

## What it does

Purple glazed terracotta now uses the translation key for plain terracotta.
