---
title: "Set an ingredient count"
topic_id: core.server.input-count-overload
kind: guide
folders:
  - server_scripts
examples:
  - core.server.input-count-overload.example1
---

Save this in `kubejs/server_scripts/input-count-overload.js` and start the server or reopen the world.

## Syntax

`InputItem.of(ingredient)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ingredient` | `ingredient` | Ingredient to match. |

`InputItem.of(ingredient, count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ingredient` | `ingredient` | Ingredient to match. |
| `count` | `2` | Number of units in the resulting stack or ingredient. |

`InputItem.of(ingredient)` uses one item. Pass `InputItem.of(ingredient, count)` to require a specific quantity.

## Example

```javascript
// Set an ingredient count.
ServerEvents.loaded(event => {
	// Match sticks.
	const ingredient = Ingredient.of('minecraft:stick')
	// Compare the default count with an explicit count of two.
	const one = InputItem.of(ingredient)
	// Pass the stick ingredient and the required item count.
	const pair = InputItem.of(ingredient, 2)
	console.info('Input counts: ' + one.count + ', ' + pair.count)
})
```

## What it does

The server logged `Input counts: 1, 2`. The default count was one and the second ingredient required two sticks.
