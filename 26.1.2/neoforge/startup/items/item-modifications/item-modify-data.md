---
title: Set default custom data
topic_id: core.startup.item-modify-data
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-data.example
section: Startup scripts
related:
  - core.startup.item-modify-resist
  - core.startup.item-modify-state
  - core.startup.item-modify-model
  - core.startup.item-modify-potion-contents
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:clay_ball'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.customData` to `{ garden: true }` inside the modification callback to change the default for new stacks.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:clay_ball and apply the changes in the callback.
	event.modify('minecraft:clay_ball', item => {
		item.customData = { garden: true }
	})
})
```

To combine settings for `minecraft:clay_ball`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

Clay ball stacks contain `garden` set to true in their custom data.
