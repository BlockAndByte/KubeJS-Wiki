---
title: "Detect revelation registration"
topic_id: addon.revelationaryjs.registration
kind: guide
addon_id: revelationaryjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.revelationaryjs.registration.example1
---

Requires [RevelationaryJS 2001forge-1.1.0](https://www.curseforge.com/minecraft/mc-mods/revelationaryjs/files/5109611).

`kubejs/server_scripts/revelationaryjs_registration.js`

Tested with Revelationary 1.3.9, Sinytra Connector 1.0.0-beta.49 and Forgified Fabric API 0.92.6+1.11.15.

## Syntax

`ServerEvents.revelation(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.revelation` fires. |

## Example

```javascript
// Detect the revelation registration event.
ServerEvents.revelation(event => {
	global.revelationsReady = true
})
```

## What it does

The event set `global.revelationsReady` to true during server startup. Read it from a server script after the world loads.
