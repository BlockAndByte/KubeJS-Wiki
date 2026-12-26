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

Requires [Tactical JS 1.1.0 beta](https://modrinth.com/mod/tactical-js/version/5il5XGKL).

`kubejs/startup_scripts/tactical-js_melee.js`

## Syntax

`TJSServerEvents.meleeIndexLoad(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `TJSServerEvents.meleeIndexLoad` fires. |

## Example

```javascript
// Record each melee index entry as it loads.
TJSServerEvents.meleeIndexLoad(event => {
  global.hasMeleeEntry = true
  console.info('Melee entry loaded')
})
```

## What it does

The startup callback sets `global.hasMeleeEntry` and logs a line for each loaded entry. The test pack logged three entries. In Tactical JS 1.0.0 the group was named `TacticalJSEvents`.
