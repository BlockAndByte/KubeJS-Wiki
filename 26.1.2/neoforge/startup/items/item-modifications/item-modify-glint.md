---
title: Add default glint
topic_id: core.startup.item-modify-glint
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-glint.example
section: Startup scripts
related:
  - core.startup.item-modify-name
  - core.startup.item-modify-add-resist
  - core.startup.item-modify-lore
  - core.startup.change-item-stack-size
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:echo_shard'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.glintOverride` to `true` inside the modification callback to change the default for new stacks.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:echo_shard and apply the changes in the callback.
	event.modify('minecraft:echo_shard', item => {
		item.glintOverride = true
	})
})
```

To combine settings for `minecraft:echo_shard`, add this line at the start of the `item => { … }` callback.

- `item.rarity = 'epic'`

## What it does

A new echo shard reports a glint.
