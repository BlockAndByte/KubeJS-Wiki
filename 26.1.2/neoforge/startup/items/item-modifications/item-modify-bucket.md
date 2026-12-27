---
title: Set bucket entity data
topic_id: core.startup.item-modify-bucket
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-bucket.example
section: Startup scripts
related:
  - core.startup.item-modify-block-data
  - core.startup.item-modify-styled-lore
  - core.startup.item-modify-resist
  - core.startup.item-modify-state
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:salmon_bucket'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.bucketEntityData` to `{ Health: 2 }` inside the modification callback to change the default for new stacks.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:salmon_bucket and apply the changes in the callback.
	event.modify('minecraft:salmon_bucket', item => {
		item.bucketEntityData = { Health: 2 }
	})
})
```

To combine settings for `minecraft:salmon_bucket`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

The salmon bucket stores health 2 in its bucket entity data.
