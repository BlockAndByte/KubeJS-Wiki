---
title: "Set sky and fog colors"
topic_id: addon.worldjs-kubejs-addon.colors
kind: guide
addon_id: worldjs-kubejs-addon
section: Addons
folders:
  - client_scripts
examples:
  - addon.worldjs-kubejs-addon.colors.example1
---

Requires [WorldJS 1.0.0](https://www.curseforge.com/minecraft/mc-mods/worldjs-kubejs-addon/files/8047974).

`kubejs/client_scripts/worldjs-kubejs-addon_colors.js`

## Syntax

`WorldJS.setSkyColor(rgb)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `rgb` | `0x3366CC` | Colour of the visible sky. |

`WorldJS.setFogColor(rgb)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `rgb` | `0xAABBCC` | Colour applied to the fog. |

`WorldJS.setSkyColor(rgb)` and `WorldJS.setFogColor(rgb)` take separate `0xRRGGBB` values on the client.

## Example

```javascript
// Set sky and fog colors when joining a world.
ClientEvents.loggedIn(event => {
	WorldJS.setSkyColor(0x3366CC)
	WorldJS.setFogColor(0xAABBCC)
})
```

## What it does

The client stores the two RGB targets as hexadecimal values. The tested file is worldjs-1.0.1.jar. Its metadata reports 1.0.0.
