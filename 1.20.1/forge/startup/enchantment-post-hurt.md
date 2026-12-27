---
title: "React after an enchanted wearer is hurt"
topic_id: core.startup.enchantment-post-hurt
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.enchantment-post-hurt.example1
---

Save this in `kubejs/startup_scripts/enchantment-post-hurt.js`. Restart the server.

Run one example per registry ID. Other articles reuse this ID with different callbacks.

## Syntax

`event.create(id).weapon().maxLevel(maxLevel).postHurt(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'guard'` | Registry name for the new entry. |
| `maxLevel` | `3` | Highest permitted level. |
| `callback` | `(user,target,level) => { … }` | Runs after the enchanted wearer takes damage. |

`.postHurt(callback)` supplies the user, other entity and level. The callback writes the level on the user.

## Example

```javascript
// Select the enchantment registry and supply a callback.
StartupEvents.registry('enchantment', event => {
	// Create a weapon enchantment with three levels.
	event.create('guard').weapon().maxLevel(3)
		// Receive the wearer, other entity and level and store the level under hurt on the wearer.
		.postHurt((user,target,level) => user.persistentData.putInt('hurt',level))
})
```

### Example with optional settings

Replace `event.create('guard')` with the following expression. Keep the rest of the chain in place.

`event.create('guard').uncommon()`

- `.uncommon()` Sets the enchantment rarity to uncommon.

## What it does

The first argument received the hurt marker with the supplied level of three when the post-hurt hook was called.
