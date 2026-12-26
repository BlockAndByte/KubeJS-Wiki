---
title: "Detect combo state registration"
topic_id: addon.slashblade-js.combo
kind: guide
addon_id: slashblade-js
section: Addons
folders:
  - startup_scripts
examples:
  - addon.slashblade-js.combo.example1
---

Requires [SlashBlade JS 1.1.5](https://modrinth.com/mod/slashblade-js/version/v4BEsHIb).

`kubejs/startup_scripts/slashblade-js_combo.js`

## Syntax

`SlashBladeJSEvents.comboStateRegistry(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `SlashBladeJSEvents.comboStateRegistry` fires. |

## Example

```javascript
// Record when SlashBlade registers combo states.
SlashBladeJSEvents.comboStateRegistry(event => {
	global.comboReady = true
})
```

## What it does

The callback sets `global.comboReady` to `true` during startup. Both the test and the control without SlashBlade JS logged two invalid SlashBlade asset paths. This check covers callback delivery only.
