---
title: "Detect objective registration"
topic_id: addon.kubejs-easynpc.objective
kind: guide
addon_id: kubejs-easynpc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-easynpc.objective.example1
---

Requires [KubeJS Easy NPC 1.0.0](https://www.curseforge.com/minecraft/mc-mods/kubejs-easynpc/files/9353729).

`kubejs/startup_scripts/kubejs-easynpc_objective.js`

## Syntax

`EasyNPCStartupEvents.registerObjective(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `EasyNPCStartupEvents.registerObjective` fires. |

## Example

```javascript
// Record when Easy NPC registers objectives.
EasyNPCStartupEvents.registerObjective(event => {
	global.objectivesReady = true
})
```

## What it does

The startup event set `global.objectivesReady` to true while collecting objectives.
