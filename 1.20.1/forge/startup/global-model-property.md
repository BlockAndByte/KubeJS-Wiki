---
title: "Register a model property for all items"
topic_id: core.startup.global-model-property
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.global-model-property.example1
---

Save this in `kubejs/startup_scripts/global-model-property.js`. Restart the server.

## Syntax

`event.registerAll(name, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'condition'` | Name used to identify the entry. |
| `callback` | `(stack,level,entity,seed) => { … }` | Computes the model property for any item stack. |

`event.registerAll(name, callback)` receives the stack, level, entity and seed. Compare the returned numbers with the clamped client values.

## Example

```javascript
// Register item model properties at startup.
ItemEvents.modelProperties(event=>{
	// Name the property and supply a callback that receives the stack, level, entity and seed.
	event.registerAll('condition',(stack,level,entity,seed)=>{
		if(stack.id==='minecraft:diamond_hoe')return 2
		if(stack.id==='minecraft:stick')return 0.5
		return -1
	})
})
```

## What it does

The client reads `kubejs:condition` as 1 for a diamond hoe, 0.5 for a stick and 0 for coal. Values outside the range are clamped. A resource pack can use the property to select a model.
