---
title: "Start using a custom item"
topic_id: core.startup.item-use
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-use.example1
---

Save this in `kubejs/startup_scripts/item-use.js`. Restart the server.

Run one example per registry ID. Other articles reuse this ID with different callbacks.

## Syntax

`event.create(id).unstackable().useAnimation(useAnimation).useDuration(callback).use(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'wand'` | Registry name for the new entry. |
| `useAnimation` | `'bow'` | Animation shown while the item is in use. |
| `useDuration.callback` | `stack => { … }` | Returns how long the item can be used. |
| `use.callback` | `(level,player,hand) => { … }` | Handles the player using the registered object. |

`.use(callback)` receives the level, player and hand. The duration and animation are separate builder calls.

## Example

```javascript
// Select the item registry and supply a callback.
StartupEvents.registry('item', event => {
	// Register a wand that cannot stack.
	event.create('wand').unstackable()
		.useAnimation('bow').useDuration(stack => 32)
		// Accept the level, player and hand and allow use.
		.use((level,player,hand) => true)
})
```

### Example with optional settings

Replace `event.create('wand')` with the following expression. Keep the rest of the chain in place.

`event.create('wand').rarity('rare').fireResistant().glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The wand entered the active use state with a 32-tick duration and the bow animation setting.
