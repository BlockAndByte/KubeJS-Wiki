---
title: "Log player dimension changes"
topic_id: addon.kubejs-additions.travel
kind: guide
addon_id: kubejs-additions
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-additions.travel.example1
---

Requires [KubeJS Additions 4.3.4](https://modrinth.com/mod/kubejs-additions/version/6D8WV9Cf).

`kubejs/server_scripts/kubejs-additions_travel.js`

## Syntax

`CommonAddedEvents.playerChangeDimension(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `CommonAddedEvents.playerChangeDimension` fires. |

The example reads `event.oldLevel` from the callback parameter.

## Example

```javascript
// Report the old and new dimensions when a player travels.
CommonAddedEvents.playerChangeDimension(event => {
	console.info('Travel ' + event.oldLevel.dimension + ' to ' + event.newLevel.dimension)
})
```

## What it does

The server logs both dimension IDs. A trip through the Nether and back produces two lines with the IDs in opposite order.
