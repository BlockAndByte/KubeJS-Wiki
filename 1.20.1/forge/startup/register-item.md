---
title: "Register an item"
topic_id: core.startup.register-item
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.register-item.example1
---

Save this in `kubejs/startup_scripts/register-item.js`. Restart the server.

## Syntax

`event.create(id).maxStackSize(count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:probe_token'` | Registry name for the new entry. |
| `count` | `13` | Largest number of items permitted in one stack. |

`.maxStackSize(count)` limits the quantity in each stack of the new item.

## Example

```javascript
// Select the item registry and provide its registration callback.
StartupEvents.registry('item', event => {
	// Create the token and set the maximum stack size.
	event.create('kubejs:probe_token').maxStackSize(13)
})
```

## What it does

The token stacks to 13. The vanilla stick still stacks to 64. Each call to `builder.createItemProperties()` returned a fresh properties object. Its `itemBuilder` field pointed back to the original builder.
