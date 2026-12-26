---
title: "Check a public Gist"
topic_id: addon.netjs-kubejs-addon.gist
kind: guide
addon_id: netjs-kubejs-addon
section: Addons
folders:
  - server_scripts
examples:
  - addon.netjs-kubejs-addon.gist.example1
---

Requires [NetJS 1.2.0](https://www.curseforge.com/minecraft/mc-mods/netjs-kubejs-addon/files/5011225).

`kubejs/server_scripts/netjs-kubejs-addon_gist.js`

## Syntax

`NetJS.getGists(id, async, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'9f5f8cb4121fda4141dbd2cfd5b3d5c9'` | Identifies the entry. |
| `async` | `true` | Controls whether the request runs asynchronously. |
| `callback` | `result => { … }` | Processes the returned gists. |

`NetJS.getGists(id, async, callback)` contacts GitHub on server startup. The `true` flag requests asynchronous handling. Read `response_code` inside the callback.

## Example

```javascript
// Request a public Gist after the server starts.
ServerEvents.loaded(event => {
	// Pass the public Gist ID, run asynchronously and inspect the response status.
	NetJS.getGists('9f5f8cb4121fda4141dbd2cfd5b3d5c9', true, result => {
		global.gistStatus = result.get('response_code')
		console.info('HTTP status ' + global.gistStatus)
	})
})
```

## What it does

The example contacts GitHub and logs the HTTP response code. The callback received 200. It does not run the returned code.
