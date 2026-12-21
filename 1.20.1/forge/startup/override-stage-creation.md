---
title: "Choose player stage storage"
topic_id: core.startup.override-stage-creation
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.override-stage-creation.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/override-stage-creation.js`

This shared example installs all three stage hooks. Use one copy across the three guides. It changes how player stages are stored, so try it in a test world.

## Syntax

`Hooks.overrideCreation(callback)`

The callback receives the player in `e.player`. Assign `e.playerStages` to choose the store. The script skips the client side and assigns a tag-backed store on the server.

## Example

```javascript
// Choose the store for a new player.
const Hooks = Java.loadClass('dev.latvian.mods.kubejs.stages.Stages')
// Load the store that keeps stages in player tags.
const TagStages = Java.loadClass('dev.latvian.mods.kubejs.stages.TagWrapperStages')
// Assign stage storage on the server.
Hooks.overrideCreation(e => {
	if (e.player.level.isClientSide()) return
	// Check whether a previous handler assigned a store.
	const blank = e.playerStages == null
	// Create a tag-backed store for this player.
	const stages = new TagStages(e.player)
	e.playerStages = stages
	console.info('create ' + [blank, stages === e.playerStages].join('/'))
})
function checkStage(e, label) {
	if (e.stage !== 'potter' || e.playerStages.player.level.isClientSide()) return
	console.info(
		'' + label + ' ' + [e.stage, e.playerStages.has(e.stage)].join('/')
	)
}
// Log membership after adding the potter stage.
Hooks.added(e => checkStage(e, 'added'))
// Log membership after removing the potter stage.
Hooks.removed(e => checkStage(e, 'removed'))
```

## What it does

The Java `Stages.overrideCreation` listener received a player with no stage store assigned. Setting `e.playerStages` to a new `TagWrapperStages(e.player)` installed the tag-backed store. This is an advanced startup hook.
