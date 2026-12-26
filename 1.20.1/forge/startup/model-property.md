---
title: "Register a model property"
topic_id: core.startup.model-property
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.model-property.example1
---

Save this in `kubejs/startup_scripts/model-property.js`. Restart the server.

## Syntax

`event.register(item, name, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:stick'` | Item or stack to use. |
| `name` | `'trial'` | Name used to identify the entry. |
| `callback` | `(stack,level,entity,seed) => { … }` | Handles the selected entry when the registered hook runs. |

`event.register(item, name, callback)` registers a model property for one item. The callback supplies the number a model override can read.

## Example

```javascript
// Register the property during client startup.
ItemEvents.modelProperties(event => {
	// Pass the item, property ID and callback that returns the value.
	event.register('minecraft:stick','trial',(stack,level,entity,seed)=>0.75)
})
```

## What it does

The client returned 0.75 for `kubejs:trial` on a stick. This registers the value. A model would need to reference it to change the appearance. On a dedicated server, the event class could be instantiated but neither `register` nor `registerAll` was available. Run model property registration on a client.
