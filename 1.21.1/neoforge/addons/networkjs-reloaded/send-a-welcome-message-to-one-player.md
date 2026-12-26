---
title: "Send a welcome message to one player"
topic_id: addon.networkjs-reloaded.send-a-welcome-message-to-one-player
kind: guide
addon_id: networkjs-reloaded
section: Addons
folders:
  - server_scripts
examples:
  - addon.networkjs-reloaded.send-a-welcome-message-to-one-player.example1
---

Requires [NetworkJS-Reloaded 1.2.0](overview.md).

Save this in `kubejs/server_scripts/networkjs-reloaded_send-a-welcome-message-to-one-player.js`. Restart Minecraft.

## Syntax

`sendRawMessageToPlayer(name, message)` selects a player by their name. `getPlayerNames()` lists the connected players.

## Example

```javascript
// Welcome a player after they join.
PlayerEvents.loggedIn(event => {
	// Supply the joining player's name and the private greeting.
	Server.sendRawMessageToPlayer(event.player.username, 'Welcome to the world!')
})
```

## What it does

The joining test player received one welcome message. This check used a single player, so it does not verify what other players see.
