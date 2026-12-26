---
title: "Detect EMC registration"
topic_id: addon.kubejs-projecte-fork.emc
kind: guide
addon_id: kubejs-projecte-fork
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-projecte-fork.emc.example1
---

Requires [KubeJS ProjectE Fork 1.0](https://modrinth.com/mod/kubejs-projecte-fork/version/KLeYooZr).

`kubejs/server_scripts/kubejs-projecte-fork_emc.js`

## Syntax

`ProjectEEvents.setEMC(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ProjectEEvents.setEMC` fires. |

## Example

```javascript
// Record when ProjectE collects EMC settings.
ProjectEEvents.setEMC(event => {
	global.emcReady = true
})
```

## What it does

The callback sets `global.emcReady` to true while ProjectE collects EMC settings.
