---
title: "Disconnect a player with a reason"
topic_id: core.server.disconnect-player
kind: guide
folders:
  - server_scripts
examples:
  - core.server.disconnect-player.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. This disconnects the test player.

Load this server script before opening the test world.

After joining, send `Client.player.sendData('disconnect')` once from a client tick handler.

The test used the player name `ForgeAudit`.

`kubejs/server_scripts/disconnect-player.js`

## Syntax

`p.kick(message)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `message` | `Text.of('Session finished')` | Text to display. |

`p.kick(message)` disconnects the sender only if their profile name matches `ForgeAudit`.

## Example

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('disconnect', event => {
	// Identify the sender.
	const p = event.player

	// Check the target profile before disconnecting.
	const profile = p.gameProfile
	if (String(profile.name) !== 'ForgeAudit') return
	console.info('selected ' + profile.name)
	p.kick(Text.of('Session finished'))
})
```

For bold gold text with italics turned off, replace `Text.of('Session finished')` with `Text.of('Session finished').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Calling `player.kick(Text.of('Session finished'))` disconnected the selected test player. The server recorded the supplied reason and both sides received the logout event. Calling `player.kick()` without an argument used the default message, Kicked by an operator.
