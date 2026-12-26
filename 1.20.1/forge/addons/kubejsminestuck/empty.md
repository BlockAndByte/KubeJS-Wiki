---
title: "Check an empty grist set"
topic_id: addon.kubejsminestuck.empty
kind: guide
addon_id: kubejsminestuck
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejsminestuck.empty.example1
---

Requires [KubeJS Minestuck 3.2.0](https://www.curseforge.com/minecraft/mc-mods/kubejsminestuck).

`kubejs/server_scripts/kubejsminestuck_empty.js`

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`GristSet.EMPTY.isEmpty()`

Runs when the server finishes loading.

## Example

```javascript
// Check whether the empty grist set contains any grist.
ServerEvents.loaded(event => {
	console.info(GristSet.EMPTY.isEmpty())
})
```

## What it does

`GristSet.EMPTY.isEmpty()` returned true on the integrated server.
