---
title: "Open the stage tree for a player"
topic_id: addon.progressivestages.open-the-stage-tree-for-a-player
kind: guide
addon_id: progressivestages
section: Addons
folders:
  - server_scripts
examples:
  - addon.progressivestages.open-the-stage-tree-for-a-player.example1
---

Requires [ProgressiveStages 3.2.0](overview.md).

Save this in `kubejs/server_scripts/progressivestages_open-the-stage-tree-for-a-player.js`. Restart Minecraft.

## Syntax

`ProgressiveStages.openGui(player)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |

`openGui(player)` requests the stage screen for a server player. This listener responds to a client packet named `open_stages`.

## Example

```javascript
// Show the stage tree when a player sends a request.
NetworkEvents.dataReceived('open_stages', event => {
	ProgressiveStages.openGui(event.player)
})
```

## What it does

Sending the packet opened the stage tree on the requesting client. The client closed the screen and returned to play.
