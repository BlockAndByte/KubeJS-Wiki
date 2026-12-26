---
title: "Set the bowl on a food stack"
topic_id: addon.kubejs-tfc.set-the-bowl-on-a-food-stack
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.set-the-bowl-on-a-food-stack.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_set-the-bowl-on-a-food-stack.js`. Restart Minecraft.

## Syntax

`TFC.data.food.setBowl(stack, bowl)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `soup` | Item stack to use. |
| `bowl` | `Item.of('minecraft:bowl')` | Container returned after the food is eaten. |

`TFC.data.food.setBowl(stack, bowl)` writes the bowl component to the supplied food stack.

## Example

```javascript
// Attach a bowl to a stack of mushroom stew.
ServerEvents.loaded(event => {
	// Create the stack to change.
	const soup = Item.of('minecraft:mushroom_stew')
	// Supply the food stack and the container stack.
	TFC.data.food.setBowl(soup, Item.of('minecraft:bowl'))
	console.info('Stored bowl: ' + soup.get('tfc:bowl').stack().id)
})
```

## What it does

The stack stored a Minecraft bowl. This checks the component on one stack without eating the food or changing a recipe.
