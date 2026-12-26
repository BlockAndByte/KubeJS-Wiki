---
title: "Detect spawner stat registration"
topic_id: addon.apotheosisjs.stats
kind: guide
addon_id: apotheosisjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.apotheosisjs.stats.example1
---

The Forge check used Patchouli and a separate mapping resource on the Java classpath. The stock ApotheosisJS 1.0.0 file failed at startup in this setup.

Requires [ApotheosisJS 1.0.0](https://www.curseforge.com/minecraft/mc-mods/apotheosisjs/files/10299451).

`kubejs/startup_scripts/apotheosisjs_stats.js`

## Syntax

`ApothEvents.registerSpawnerStats(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ApothEvents.registerSpawnerStats` fires. |

Use `ApothEvents.registerSpawnerStats` to detect spawner stat registration. The callback stores a flag without editing a spawner.

## Example

```javascript
// Record when Apotheosis collects spawner statistics.
ApothEvents.registerSpawnerStats(event => {
	global.spawnerStatsReady = true
})
```

## What it does

The startup callback set `global.spawnerStatsReady` to true by the time the client read it in the world. It does not change a spawner.
