---
title: "Read a local JSON response"
topic_id: addon.networkjs-reloaded.read-a-local-json-response
kind: guide
addon_id: networkjs-reloaded
section: Addons
folders:
  - server_scripts
examples:
  - addon.networkjs-reloaded.read-a-local-json-response.example1
---

Requires [NetworkJS-Reloaded 1.2.0](overview.md).

Save this in `kubejs/server_scripts/networkjs-reloaded_read-a-local-json-response.js`. Restart Minecraft.

## Syntax

`FetchBinding.fetch(url)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `url` | `'http://127.0.0.1:18761/status'` | Address to request. |

`response.text()`

This example needs a trusted HTTP service running on this computer at port 18761. In singleplayer, review installed scripts before enabling requests with `/networkjs enable`. `fetch(url)` waits for a response. `text()` reads the body as text.

## Example

```javascript
// Read the local status service when a player joins.
PlayerEvents.loggedIn(event => {
	// Request the JSON document from the loopback service.
	const response = FetchBinding.fetch('http://127.0.0.1:18761/status')
	if (response.isOk()) console.info('Local service: ' + response.text())
})
```

## What it does

The local endpoint returned status 200 and a JSON object with `ready` set to true. Both `fetch` and `fetchAsync` accepted a URL alone or a URL and a `FetchOptions` object. Disable requests after testing with `/networkjs disable`.
