---
title: Set default potion contents
topic_id: core.startup.item-modify-potion-contents
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-potion-contents.example
section: Startup scripts
related:
  - core.startup.item-modify-data
  - core.startup.item-modify-model
  - core.startup.item-modify-tool
  - core.startup.item-modify-food-object
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:splash_potion'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.potionContents` to `{ potion: 'minecraft:healing' }` inside the modification callback to change the default for new stacks.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:splash_potion and apply the changes in the callback.
	event.modify('minecraft:splash_potion', item => {
		item.potionContents = { potion: 'minecraft:healing' }
	})
})
```

To combine settings for `minecraft:splash_potion`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

The default splash potion holds Healing.
