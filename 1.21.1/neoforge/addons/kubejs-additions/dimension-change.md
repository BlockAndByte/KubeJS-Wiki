---
title: "Log travel between dimensions"
topic_id: addon.kubejs-additions.dimension-change
kind: guide
addon_id: kubejs-additions
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-additions.dimension-change.example1
---

Requires [KubeJS Additions kubejsadditions-neoforge-6.0.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-additions_dimension-change.js`. Restart Minecraft.

## Syntax

`CommonAddedEvents.playerChangeDimension(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `CommonAddedEvents.playerChangeDimension` fires. |

`event.oldWorldKey.location()`

`event.newWorldKey.location()`

`CommonAddedEvents.playerChangeDimension(callback)` supplies the old and new dimension keys. Call `location()` on each key to read its ID.

## Example

```javascript
// Report the old and new dimensions when a player travels.
CommonAddedEvents.playerChangeDimension(event => {
	console.info('Travel ' + event.oldWorldKey.location() + ' to ' + event.newWorldKey.location())
})
```

## What it does

The log showed the overworld as the starting dimension on the trip to the Nether. On the return trip, the two IDs were reversed.
