---
title: "Look up a horse model"
topic_id: addon.modifyjs.look-up-a-horse-model
kind: guide
addon_id: modifyjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.modifyjs.look-up-a-horse-model.example1
---

Requires [ModifyJS 1.1.0.3-neoforge](overview.md).

Save this in `kubejs/client_scripts/modifyjs_look-up-a-horse-model.js`. Restart Minecraft.

## Syntax

`MJSRenderUtils.getHorseModel(horse).isPresent()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `horse` | `horse` | Horse whose model is requested. |

`getHorseModel(horse)` returns an optional model. Call `isPresent()` before reading the value.

## Example

```javascript
// Check whether the client can resolve the horse model.
ClientEvents.loggedIn(event => {
	// Create an unspawned horse for the model lookup.
	const horse = Client.level.createEntity('minecraft:horse')
	console.info('Horse model: ' + MJSRenderUtils.getHorseModel(horse).isPresent())
})
```

## What it does

The client found a model for an unspawned horse. Passing null returned an empty result.
