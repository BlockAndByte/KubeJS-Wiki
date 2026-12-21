---
title: "Switch the player camera"
topic_id: addon.startres.camera
kind: guide
addon_id: startres
section: Addons
folders:
  - server_scripts
examples:
  - addon.startres.camera.example1
---

Requires [Startres 1.0.1](https://modrinth.com/mod/startres/version/b5nxlbhT).

`kubejs/server_scripts/startres_camera.js`

Use a private test world. Each `view` request spawns a pig. Restoring the camera leaves the pig in the world.

## Syntax

`NetworkEvents.dataReceived(channel, callback)` handles each client message. The `view` handler passes the player and the new pig to `View.setCamera`. The `restore` handler calls `View.resetCamera` for that player.

## Example

```javascript
// Use the server-side camera helper.
const View = Java.loadClass('com.example.startres.ViewHelper')
// Change the camera when the client requests the view.
NetworkEvents.dataReceived('view', event => {
	// Create the pig that will carry the camera.
	const pig = event.player.level.createEntity('minecraft:pig')
	// Use the player's x, y and z coordinates.
	pig.setPosition(event.player.x, event.player.y, event.player.z)
	pig.spawn()
	// Give the player's camera to the pig.
	View.setCamera(event.player, pig)
})
// Restore the camera to the player.
NetworkEvents.dataReceived('restore', event => View.resetCamera(event.player))
```

## What it does

The server reacts to the view and restore messages. On the client, send `Client.player.sendData('view')` to view the pig and `Client.player.sendData('restore')` to switch back.
