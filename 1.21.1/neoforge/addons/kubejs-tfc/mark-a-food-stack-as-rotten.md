---
title: "Mark a food stack as rotten"
topic_id: addon.kubejs-tfc.mark-a-food-stack-as-rotten
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.mark-a-food-stack-as-rotten.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_mark-a-food-stack-as-rotten.js`. Restart Minecraft.

## Syntax

`TFC.data.food.setRotten(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `apple` | Item stack to use. |

`TFC.data.food.isRotten(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `spoiled` | Item stack to use. |

`setRotten(stack)` returns the spoiled stack. `isRotten(stack)` checks its state.

## Example

```javascript
// Check spoilage on an example apple at login.
PlayerEvents.loggedIn(event => {
	// Make a fresh apple for this check.
	const apple = Item.of('tfc:food/green_apple')
	// Spoil the example stack.
	const spoiled = TFC.data.food.setRotten(apple)
	console.info('Spoiled: ' + TFC.data.food.isRotten(spoiled))
})
```

## What it does

A fresh green apple tested false before spoilage and true after it was marked rotten. No inventory slot changed.
