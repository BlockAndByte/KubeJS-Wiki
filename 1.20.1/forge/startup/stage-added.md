---
title: "React when a stage is added"
topic_id: core.startup.stage-added
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.stage-added.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/stage-added.js`

This shared example installs all three stage hooks. Use one copy across the three guides. It changes how player stages are stored, so try it in a test world.

## Syntax

`Hooks.added(callback)`

The callback receives the stage name in `e.stage`. For `potter`, the server checks membership after the addition and logs `added potter/true`.

## Example

```javascript
// Watch the potter stage being granted.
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

The Java `Stages.added` listener saw `e.stage` equal to `potter` and found the stage present through `e.playerStages`. A duplicate add returned false. Neither the duplicate nor `addNoUpdate` fired the listener. Calling `Stages.invokeAdded` directly delivered the callback while the stage was still absent. Use the stage collection to grant membership. The added callback returned the same server player who had received the stage.
