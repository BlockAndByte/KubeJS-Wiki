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

```javascript
// React when a stage is added.
const Hooks = Java.loadClass('dev.latvian.mods.kubejs.stages.Stages')
const TagStages = Java.loadClass('dev.latvian.mods.kubejs.stages.TagWrapperStages')
Hooks.overrideCreation(e => {
	if (e.player.level.isClientSide()) return
	const blank = e.playerStages == null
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
// React when a stage is added.
Hooks.added(e => checkStage(e, 'added'))
// React when a stage is added.
Hooks.removed(e => checkStage(e, 'removed'))
```

## What it does

The Java `Stages.added` listener saw `event.stage` equal to `potter` and found the stage present through `event.playerStages`. A duplicate add returned false. Neither the duplicate nor `addNoUpdate` fired the listener. Calling `Stages.invokeAdded` directly delivered the callback while the stage was still absent. Use the stage collection to grant membership. The added callback returned the same server player who had received the stage.
