---
title: "Log a stage grant"
topic_id: addon.progressivestages.log-a-stage-grant
kind: guide
addon_id: progressivestages
section: Addons
folders:
  - server_scripts
examples:
  - addon.progressivestages.log-a-stage-grant.example1
---

Requires [ProgressiveStages 3.2.0](overview.md).

Save this in `kubejs/server_scripts/progressivestages_log-a-stage-grant.js`. Restart Minecraft.

## Syntax

`ProgressiveStages.onGranted(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `(player, stage) => { … }` | Runs when the player receives the stage. |

`onGranted(callback)` passes the player and stage ID to the callback.

## Example

```javascript
// Log the player and stage whenever a grant succeeds.
ProgressiveStages.onGranted((player, stage) => {
	console.info(player.username + ' gained ' + stage)
})
```

## What it does

Granting the Ranger stage logged the player name and ID. Removing it triggered the separate revocation callback.
