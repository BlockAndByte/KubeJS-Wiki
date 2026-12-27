---
title: Change the stack limit
topic_id: core.startup.item-modify-stack
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-stack.example
section: Startup scripts
related:
  - core.startup.item-modify-remainder
  - core.startup.item-modify-durability
  - core.startup.item-modify-clear-resistance
  - core.startup.item-modify-repair
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:rabbit_hide'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.maxStackSize` to `32` inside the modification callback to change the default for new stacks.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:rabbit_hide and apply the changes in the callback.
	event.modify('minecraft:rabbit_hide', item => {
		item.maxStackSize = 32
	})
})
```

To combine settings for `minecraft:rabbit_hide`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

Rabbit hide stacks now hold up to 32 items.

For a new item, [set the limit during registration](../item-registration/item-stack.md).
