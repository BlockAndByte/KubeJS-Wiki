---
title: "Detect melee index loading"
topic_id: addon.tactical-js.melee
kind: guide
addon_id: tactical-js
section: Addons
folders:
  - startup_scripts
examples:
  - addon.tactical-js.melee.example1
---

Requires [Tactical JS 1.0.0](https://modrinth.com/mod/tactical-js/version/Ssb53n0w).

`kubejs/startup_scripts/tactical-js_melee.js`

## Syntax

`TacticalJSEvents.meleeIndexLoad(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `TacticalJSEvents.meleeIndexLoad` fires. |

## Example

```javascript
// Record whether a melee index entry was loaded.
TacticalJSEvents.meleeIndexLoad(event => {
	global.hasMeleeEntry = true
})
```

## What it does

The startup callback set `global.hasMeleeEntry` to true when an entry loaded.
