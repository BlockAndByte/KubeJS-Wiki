---
title: "Register a villager type"
topic_id: core.startup.villager-type
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.villager-type.example1
---

Save this in `kubejs/startup_scripts/villager-type.js`. Restart the server.

## Syntax

`event.create(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'valley'` | Registry name for the new entry. |

## Example

```javascript
// Select the villager type registry and add the valley entry.
StartupEvents.registry('villager_type', event => event.create('valley'))
```

## What it does

The registry contained `kubejs:valley`. No appearance was tested.
