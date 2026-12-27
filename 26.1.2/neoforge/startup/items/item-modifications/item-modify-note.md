---
title: Set a note block sound
topic_id: core.startup.item-modify-note
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-note.example
section: Startup scripts
related:
  - core.startup.item-modify-repair-cost
  - core.startup.item-modify-instrument
  - core.startup.item-modify-block-data
  - core.startup.item-modify-styled-lore
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:zombie_head'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.noteBlockSound` to `'minecraft:block.note_block.bell'` inside the modification callback to change the default for new stacks.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:zombie_head and apply the changes in the callback.
	event.modify('minecraft:zombie_head', item => {
		item.noteBlockSound = 'minecraft:block.note_block.bell'
	})
})
```

To combine settings for `minecraft:zombie_head`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

The zombie head’s note block sound is `minecraft:block.note_block.bell`.
