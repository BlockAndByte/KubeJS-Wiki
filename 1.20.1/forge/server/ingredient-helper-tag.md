---
title: "Match items in a tag"
topic_id: core.server.ingredient-helper-tag
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-helper-tag.example1
---

Save this in `kubejs/server_scripts/ingredient-helper-tag.js` and start the server or reopen the world.

## Syntax

`IngredientHelper.tag(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:logs'` | Identifier of the tag to check. |

`IngredientHelper.tag(id)` takes a tag name without a leading `#`.

## Example

```javascript
// Match items in a tag.
ServerEvents.loaded(event => {
	// Match any log.
	const wood = IngredientHelper.tag('minecraft:logs')
	console.info('Oak log: ' + wood.test(Item.of('minecraft:oak_log')))
	console.info('Stick: ' + wood.test(Item.of('minecraft:stick')))
})
```

## What it does

The server log shows the following values.

- `Oak log: true`
- `Stick: false`
