---
title: "Register an item"
topic_id: core.startup.register-item
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.register-item.example1
---

Save this in `kubejs/startup_scripts/register-item.js`. Restart Minecraft and open a world.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the item registry. |
| `callback` | `event => { … }` | Runs while the registry accepts new entries. |

## Example

```javascript
// Choose the item registry and run the callback during registration.
StartupEvents.registry('item', event => {
	// Register the item as kubejs:copper_token.
	event.create('copper_token')
})
```

## What it does

Calling `event.create('copper_token')` registers `kubejs:copper_token`. No custom texture is included.
