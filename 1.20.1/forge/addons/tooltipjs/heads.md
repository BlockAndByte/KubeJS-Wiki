---
title: "Display player heads in a tooltip"
summary: "Compare three ways to draw a player head on a leather cap."
topic_id: addon.tooltipjs.heads
kind: guide
addon_id: tooltipjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.tooltipjs.heads.example1
---

Compare three ways to draw a player head on a leather cap.

Requires [TooltipJS 1.0.1](overview.md). Save the script in `kubejs/client_scripts/mods/tooltipjs/heads.js`.

## Syntax

`TooltipJSEvents.gatherComponents(item, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:leather_helmet'` | Only handle this item. |
| `callback` | `event => { … }` | Arrange the components before rendering. |

Here `ui` is `tjs$TooltipUtil`, `player` is `Client.player`, and `name` is `player.name.string`.

`ui.playerHead(name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `name` | Create a 10-pixel portrait from a name. |

`ui.playerHead(name, size)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `name` | Supply the same name. |
| `size` | `16` | Draw a 16-pixel head. |

`ui.playerHead(name, uuid, size)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `name` | Supply the profile name. |
| `uuid` | `player.uuid` | Use the local player’s profile ID. |
| `size` | `24` | Draw a 24-pixel head. |

`event.add(component)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `component` | `ui.playerHead(name)` | Append this component to the tooltip. |

## Example

```javascript
// Compare the player head constructors on a leather helmet.
TooltipJSEvents.gatherComponents('minecraft:leather_helmet', event => {
	let player = Client.player
	let name = player.name.string
	let ui = tjs$TooltipUtil
	event.add(ui.playerHead(name))
	// Use the same name with a larger portrait.
	event.add(ui.playerHead(name, 16))
	// Supply the local player's UUID as well as the name.
	event.add(ui.playerHead(name, player.uuid, 24))
})
```

## What it does

Hover over a leather cap. Three portraits appear below the armor details. The two calls without a UUID use the same default ID. In the offline test those two faces matched each other, while the UUID-based portrait matched the local player.

Pass the player’s UUID when identity matters. The offline test did not verify retrieval of an online skin.
