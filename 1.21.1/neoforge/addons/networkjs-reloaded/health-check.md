---
title: "Read a local HTTP status"
topic_id: addon.networkjs-reloaded.health-check
kind: guide
addon_id: networkjs-reloaded
section: Addons
folders:
  - server_scripts
examples:
  - addon.networkjs-reloaded.health-check.example1
---

Requires [NetworkJS-Reloaded 1.2.0](overview.md).

Save this in `kubejs/server_scripts/networkjs-reloaded_health-check.js`. Restart Minecraft.

## Syntax

`fetch(url)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `url` | `'http://127.0.0.1:18761/health'` | Address to request. |

`fetch(url)` performs a synchronous GET. Use only a trusted, responsive endpoint. This example requires a local service listening on port 18761 with a `/health` route. In singleplayer an operator must enable NetworkJS with `/networkjs enable` before the check. Review all installed scripts first. Use `/networkjs disable` when finished.

## Example

```javascript
// Check a local HTTP endpoint when a player joins.
PlayerEvents.loggedIn(event => {
	// Send a GET request to the local health check.
	const response = fetch('http://127.0.0.1:18761/health')
	console.info('Health status: ' + response.status)
})
```

## What it does

A loopback service returned status 200 for the health route. A missing route returned 404 and `isOk()` was false.
