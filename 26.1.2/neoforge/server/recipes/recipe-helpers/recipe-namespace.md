---
title: Check a recipe namespace
topic_id: core.server.recipe-namespace
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-namespace.example
section: Server scripts
related:
  - core.server.guide-matches-group
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`event.recipes.containsKey(namespace)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `namespace` | `'minecraft'` | Namespace to check for recipe functions. |

`event.recipes.containsKey(namespace)` checks the namespace map without looking up a specific recipe.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	console.info('recipe-namespace ' + event.recipes.containsKey('minecraft'))
})
```

## What it does

The recipe namespace map contains `minecraft`.
