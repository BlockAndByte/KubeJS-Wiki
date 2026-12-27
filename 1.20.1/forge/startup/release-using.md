---
title: "Handle an early release"
topic_id: core.startup.release-using
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.release-using.example1
---

Save this in `kubejs/startup_scripts/release-using.js`. Restart the server.

Run one example per registry ID. Other articles reuse this ID with different callbacks.

## Syntax

`event.create(id).unstackable().useAnimation(useAnimation).useDuration(callback).use(callback).releaseUsing(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'wand'` | Registry name for the new entry. |
| `useAnimation` | `'bow'` | Animation shown while the item is in use. |
| `useDuration.callback` | `stack => { … }` | Returns how long the item can be used. |
| `use.callback` | `(level,player,hand) => { … }` | Handles the player using the registered object. |
| `releaseUsing.callback` | `(stack,level,user,left) => { … }` | Handles releasing the item before use completes. |

`.releaseUsing(callback)` receives the stack, level, user and ticks remaining. The final argument counts down.

## Example

```javascript
// Select the item registry and supply a callback.
StartupEvents.registry('item', event => {
	// Register a wand that cannot stack.
	event.create('wand').unstackable()
		.useAnimation('bow').useDuration(stack => 32)
		// Accept the level, player and hand and allow use.
		.use((level,player,hand) => true)
		// Receive the stack, level, user and remaining ticks and store the ticks under left.
		.releaseUsing((stack,level,user,left) => user.persistentData.putInt('left',left))
})
```

### Example with optional settings

Replace `event.create('wand')` with the following expression. Keep the rest of the chain in place.

`event.create('wand').rarity('rare').fireResistant().glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The release hook received 13 when called with 13 ticks left. It stored that number on the user.
