---
title: Set default model data
topic_id: core.startup.item-modify-model
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-model.example
section: Startup scripts
related:
  - core.startup.item-modify-state
  - core.startup.item-modify-data
  - core.startup.item-modify-potion-contents
  - core.startup.item-modify-tool
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`item.setCustomModelData(channel, values)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `channel` | `'float'` | Message channel shared by sender and receiver. |
| `values` | `[1.5]` | Custom model values to store on the stack. |

`ItemEvents.modification(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ItemEvents.modification` fires. |

`item.setCustomModelData(channel, values)` takes the channel name and a list. The example stores one float without supplying a new model.

`item.setCustomModelData('float', [1.5])` Type, values.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:quartz and apply the changes in the callback.
	event.modify('minecraft:quartz', item => {
		// Type, values.
		item.setCustomModelData('float', [1.5])
	})
})
```

To combine settings for `minecraft:quartz`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

Quartz has a float value of `1.5` in its custom model data.
