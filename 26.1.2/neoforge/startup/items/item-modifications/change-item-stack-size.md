---
title: Change an item stack size
topic_id: core.startup.change-item-stack-size
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.change-item-stack-size.example
section: Startup scripts
related:
  - core.startup.item-modify-glint
  - core.startup.item-modify-lore
  - core.startup.item-modify-key
  - core.startup.item-modify-rocket
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

Use `ItemEvents.modification` in a startup script. Select the item with `event.modify` and assign `item.maxStackSize` in the callback.

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:feather'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.maxStackSize` to `16` inside the modification callback to change the default for new stacks.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:feather and apply the changes in the callback.
	event.modify('minecraft:feather', item => {
		item.maxStackSize = 16
	})
})
```

To combine settings for `minecraft:feather`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

Sets feathers to a maximum stack size of 16. Sticks still stack to 64.
