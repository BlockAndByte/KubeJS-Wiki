---
title: Check for an empty recipe group
topic_id: core.server.guide-matches-group
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-matches-group.example
section: Server scripts
related:
  - core.server.recipe-namespace
  - core.server.inspect-special-flags
  - core.server.guide-matches-inputs
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. The example assumes the vanilla recipe is present.

## Syntax

`recipe.getGroup()` returns a string. Compare it with `''` to test for an empty group.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('Check for an empty recipe group = ' + (recipe.getGroup() === ''))
})
```

## What it does

The vanilla glass recipe has an empty group string. The comparison returns `true`.
