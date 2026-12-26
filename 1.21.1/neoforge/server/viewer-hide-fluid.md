---
title: "Hide a fluid entry"
topic_id: core.server.viewer-hide-fluid
kind: guide
folders:
  - server_scripts
examples:
  - core.server.viewer-hide-fluid.example1
---

Save this in `kubejs/server_scripts/viewer-hide-fluid.js`. Restart Minecraft and open a world.

## Syntax

`event.remove(filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `'minecraft:lava'` | Limits which entries the call affects. |

Pass the ID of the fluid to hide.

## Example

```javascript
// Select fluid entries and run the callback when viewer data is collected.
RecipeViewerEvents.removeEntries('fluid', event => {
	// Hide the lava entry in the recipe viewer.
	event.remove('minecraft:lava')
})
```

## What it does

The server sent a removal filter that matched lava and excluded water. This operation targets the viewer entry. The check examined the server’s viewer data. How the entry appears depends on the installed viewer.
