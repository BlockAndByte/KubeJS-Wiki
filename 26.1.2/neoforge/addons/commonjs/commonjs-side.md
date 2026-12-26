---
title: Check the script side
topic_id: addon.commonjs.commonjs-side
kind: guide
addon_id: commonjs
folders:
  - server_scripts
examples:
  - addon.commonjs.commonjs-side.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use the server callback to identify which script context is running.

## Syntax

`Common.onServer(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `() => { … }` | Runs on the server side of the channel or script. |

Runs when `Common.onServer` fires.

## Example

```javascript
// Run this callback only for server scripts.
Common.onServer(() => {
	console.info('Script side is ' + Common.side)
})
```

## What it does

The server log shows Script side is server in singleplayer. The server context can run inside the Minecraft client. The same callback reported server on a dedicated NeoForge process.
