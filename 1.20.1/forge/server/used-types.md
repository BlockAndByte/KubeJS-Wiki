---
title: "Print recipe types in use"
topic_id: core.recipes.used-types
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.used-types.example1
---

Save this in `kubejs/server_scripts/used-types.js`. Start the server.

## Syntax

`event.printTypes()`

List the recipe types in use during this reload.

## Example

```javascript
// Inspect the recipes during loading.
ServerEvents.recipes(event=>{
	// Print the types used by recipes.
	event.printTypes()
})
```

## What it does

The server log listed used recipe types under the heading All recipe types [used].
