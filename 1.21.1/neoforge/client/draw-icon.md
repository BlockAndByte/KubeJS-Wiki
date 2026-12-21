---
title: "Draw an icon in the HUD"
topic_id: core.client.draw-icon
kind: reference
folders:
  - client_scripts
---

In a client render callback, use `KubeIconRenderer.from(icon)` to select the renderer. The three icon classes and the renderer are in `dev.latvian.mods.kubejs.client.icon`. The tested callback used the graphics object from NeoForge’s `RenderGuiEvent.Post`.

## Syntax

`renderer.draw(client, graphics, x, y, size)`

| Argument | What to pass |
| --- | --- |
| `client` | The running Minecraft client |
| `graphics` | The current event’s `GuiGraphics` |
| `x` and `y` | The drawing position in GUI coordinates |
| `size` | The icon size in GUI units. The three icons were drawn at size 32. |

## Choose an icon

| Icon class | Tested input |
| --- | --- |
| `ItemKubeIcon` | A diamond hoe stack from `Item.of('minecraft:diamond_hoe')` |
| `TextureKubeIcon` | The texture file `minecraft:textures/item/stick.png` |
| `AtlasSpriteKubeIcon` | The atlas `minecraft:textures/atlas/blocks.png` followed by the sprite `minecraft:item/diamond` |

## What it does

Each renderer drew over a solid background and left the graphics pose unchanged. Depth testing was disabled while drawing the overlay. The atlas argument identifies the texture file, while the sprite argument identifies the entry within it.
