---
title: Change default firework duration
topic_id: core.startup.item-modify-rocket
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-rocket.example
section: Startup scripts
related:
  - core.startup.change-item-stack-size
  - core.startup.item-modify-key
  - core.startup.item-modify-rarity
  - core.startup.item-modify-food
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:firework_rocket'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.fireworks` with `flight_duration` and a list of `explosions`. This rocket has no explosion entries.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:firework_rocket and apply the changes in the callback.
	event.modify('minecraft:firework_rocket', item => {
		item.fireworks = { flight_duration: 2, explosions: [] }
	})
})
```

To combine settings for `minecraft:firework_rocket`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

The default firework rocket stores a flight duration of 2.
