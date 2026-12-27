---
title: Read an existing default component
topic_id: core.startup.item-modify-read
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-read.example
section: Startup scripts
related:
  - core.startup.item-modify-dyed-tooltip
  - core.startup.item-modify-unbreakable
  - core.startup.item-modify-remove
  - core.startup.item-modify-item-name
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`item.get(componentId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `componentId` | `'minecraft:max_stack_size'` | Identifier of the component to read. |

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:leather'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Read `item.get(componentId)` before setting `item.maxStackSize` so the calculation uses the starting limit.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:leather and apply the changes in the callback.
	event.modify('minecraft:leather', item => {
		item.maxStackSize = item.get('minecraft:max_stack_size') / 2
	})
})
```

To combine settings for `minecraft:leather`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

Reads the default maximum stack size and divides it by two. Leather stacks had a limit of 32 after startup.
