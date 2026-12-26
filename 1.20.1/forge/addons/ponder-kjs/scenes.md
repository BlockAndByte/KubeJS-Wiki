---
title: "Detect Ponder scene registration"
topic_id: addon.ponder-kjs.scenes
kind: guide
addon_id: ponder-kjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.ponder-kjs.scenes.example1
---

Requires [PonderJS 1.20.1-2.1.0+forge](https://modrinth.com/mod/ponder-kjs/version/5J8TMODW).

`kubejs/client_scripts/ponder-kjs_scenes.js`

## Syntax

`Ponder.registry(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Registers the scenes and their associated items. |

Runs when `Ponder.registry` fires.

## Example

```javascript
// Record when Ponder collects scenes.
Ponder.registry(event => {
	global.ponderReady = true
})
```

## What it does

When the client collects Ponder scenes, the callback sets `global.ponderReady` to true.
