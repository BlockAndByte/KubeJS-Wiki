---
title: "Change a mod display name"
topic_id: core.startup.custom-mod-name
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.custom-mod-name.example1
---

Give KubeJS a pack-specific label while keeping its ID.

Save this in `kubejs/startup_scripts/custom-mod-name.js`. Restart Minecraft and open a world.

## Syntax

`Platform.getInfo(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs'` | Selects the mod whose display name will change. |

Assign `'Orchard Tools'` to the returned entry’s `.name` property.

## Example

```javascript
Platform.getInfo('kubejs').name = 'Orchard Tools'
```

## What it does

Both the integrated server and the client read back `Orchard Tools` for the ID `kubejs`. This checks the KubeJS name lookup. Individual interfaces may use a different source for their labels.
