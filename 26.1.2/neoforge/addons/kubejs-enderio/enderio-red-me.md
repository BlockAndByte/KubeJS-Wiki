---
title: Register a red ME conduit
topic_id: addon.kubejs-enderio.enderio-red-me
kind: guide
addon_id: kubejs-enderio
folders:
  - server_scripts
examples:
  - addon.kubejs-enderio.enderio-red-me.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Install Applied Energistics 2 with Ender IO and its KubeJS integration. Save the script before loading the world. Place the new conduit between a creative energy cell and an ME drive.

## Syntax

`event.registerMeConduit(id, name, color, dense)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'red_link'` | Identifier for the new conduit type. |
| `name` | `Text.of('Red Link')` | Name used to identify the entry. |
| `color` | `'red'` | Colour used for rendering. |
| `dense` | `true` | Controls whether the conduit uses the dense variant. |

`event.registerMeConduit(id, name, color, dense)` Supply the conduit ID, display text and channel color. The final flag enables dense channels.

## Example

```javascript
// Register a red ME conduit when Ender IO builds its conduit registry.
EnderIOEvents.conduits(event => {
	// Enable dense channels for the red conduit.
	// ID, display name, color, dense.
	event.registerMeConduit('red_link', Text.of('Red Link'), 'red', true)
})
```

For bold gold text with italics turned off, replace `Text.of('Red Link')` with `Text.of('Red Link').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The Red Link conduit joined the two devices into a single AE2 network. The drive became powered and active. Removing the conduit separated the devices and cut power to the drive. This setup checks connectivity with one drive.

## Issues

> A bundle containing scripted item, fluid, energy and ME conduits appeared black and magenta. The same pattern appeared without the ME conduit, while Ender IO’s built-in item, fluid and energy conduits showed their normal textures.
