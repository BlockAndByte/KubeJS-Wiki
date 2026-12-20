---
title: "React when a stage is removed"
topic_id: core.startup.stage-removed
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.stage-removed.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/stage-removed.js`

```javascript
// React when a stage is removed.
const Hooks = Java.loadClass('dev.latvian.mods.kubejs.stages.Stages')
const TagStages = Java.loadClass('dev.latvian.mods.kubejs.stages.TagWrapperStages')
Hooks.overrideCreation(e => {
	if (e.player.level.isClientSide()) return
	const blank = e.playerStages == null
	const stages = new TagStages(e.player)
	e.playerStages = stages
	console.info('CORE1201 create ' + [blank, stages === e.playerStages].join('/') + ' END')
})
function checkStage(e, label) {
	if (e.stage !== 'potter' || e.playerStages.player.level.isClientSide()) return
	console.info(
		'CORE1201 ' + label + ' ' + [e.stage, e.playerStages.has(e.stage)].join('/') + ' END'
	)
}
// React when a stage is removed.
Hooks.added(e => checkStage(e, 'added'))
// React when a stage is removed.
Hooks.removed(e => checkStage(e, 'removed'))
```

## What it does

The Java `Stages.removed` listener ran after removal. A duplicate removal returned false. Neither the duplicate nor `removeNoUpdate` fired the listener. Calling `Stages.invokeRemoved` directly delivered the callback while the player still had the stage. Use the stage collection to remove membership.
