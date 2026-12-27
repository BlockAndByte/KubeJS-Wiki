---
title: "Return an item after use"
topic_id: core.startup.finish-using
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.finish-using.example1
---

Save this in `kubejs/startup_scripts/finish-using.js`. Restart the server.

Run one example per registry ID. Other articles reuse this ID with different callbacks.

## Syntax

`event.create(id).unstackable().useAnimation(useAnimation).useDuration(callback).use(callback).finishUsing(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'wand'` | Registry name for the new entry. |
| `useAnimation` | `'bow'` | Animation shown while the item is in use. |
| `useDuration.callback` | `stack => { … }` | Returns how long the item can be used. |
| `use.callback` | `(level,player,hand) => { … }` | Handles the player using the registered object. |
| `finishUsing.callback` | `(stack,level,user) => { … }` | Handles completion of the item’s use. |

`.finishUsing(callback)` receives the stack, level and user. The returned stack replaces the used item.

## Example

```javascript
// Select the item registry and supply a callback.
StartupEvents.registry('item', event => {
	// Register a wand that cannot stack.
	event.create('wand').unstackable()
		.useAnimation('bow').useDuration(stack => 32)
		// Accept the level, player and hand and allow use.
		.use((level,player,hand) => true)
		// Receive the stack, level and user and return a stick.
		.finishUsing((stack,level,user) => Item.of('minecraft:stick'))
})
```

### Example with optional settings

Replace `event.create('wand')` with the following expression. Keep the rest of the chain in place.

`event.create('wand').rarity('rare').fireResistant().glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The finish hook returned a stick when the wand finished use.
