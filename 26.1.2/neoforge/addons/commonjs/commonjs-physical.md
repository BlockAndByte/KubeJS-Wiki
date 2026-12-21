---
title: Distinguish a server script from its host
topic_id: addon.commonjs.commonjs-physical
kind: guide
addon_id: commonjs
folders:
  - server_scripts
examples:
  - addon.commonjs.commonjs-physical.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Check the script context separately from the physical game process.

## Syntax

Read `Common.isServer` for the script side and `Common.isPhysicalClient` for the host process. Join the world to log both.

## Example

```javascript
// Run after the player enters the world.
PlayerEvents.loggedIn(event => {
	// Compare the script side and the process in which it runs.
	console.info('Server and physical client ' + Common.isServer + '/' + Common.isPhysicalClient)
})
```

## What it does

A server script in a singleplayer world can report true for both checks. The integrated server runs inside the client process. On a dedicated server, the same two properties read during server startup returned true and false respectively. The script ran on the server and there was no physical client in that process.
