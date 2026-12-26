---
title: "Detect the Tetra data queue"
topic_id: addon.tetra-data-kubejs.queue
kind: guide
addon_id: tetra-data-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.tetra-data-kubejs.queue.example1
---

Requires [Tetra Data KubeJS 1.3.3](https://www.curseforge.com/minecraft/mc-mods/tetra-data-kubejs/files/9752675).

`kubejs/server_scripts/tetra-data-kubejs_queue.js`

## Syntax

`hp_TetraDataEvents.queue(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `hp_TetraDataEvents.queue` fires. |

## Example

```javascript
// Detect the Tetra queue phase.
hp_TetraDataEvents.queue(event => {
	global.tetraQueued = true
})
```

## What it does

The server event sets `global.tetraQueued` to true.
