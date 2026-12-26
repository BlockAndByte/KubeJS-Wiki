---
title: "Draw an icon in the HUD"
topic_id: core.client.draw-icon
kind: reference
folders:
  - client_scripts
---

In a client render callback, use `KubeIconRenderer.from(icon)` to select the renderer. The tested callback used the graphics object from NeoForge’s `RenderGuiEvent.Post`.

## Syntax

`renderer.draw(client, graphics, x, y, size)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `client` | Running client | Provides the Minecraft client. |
| `graphics` | Current drawing context | Draws into the active GUI. |
| `x` | Horizontal position | Left edge in GUI coordinates. |
| `y` | Vertical position | Top edge in GUI coordinates. |
| `size` | `32` | Icon size in GUI units for all three renderers. |

## Choose an icon

| Icon source | Tested input |
| --- | --- |
| Item | A diamond hoe stack from `Item.of('minecraft:diamond_hoe')` |
| Texture | The texture file `minecraft:textures/item/stick.png` |
| Atlas sprite | The atlas `minecraft:textures/atlas/blocks.png` followed by the sprite `minecraft:item/diamond` |

## What it does

Each renderer drew over a solid background and left the graphics pose unchanged. Depth testing was disabled while drawing the overlay. The atlas argument identifies the texture file, while the sprite argument identifies the entry within it.
