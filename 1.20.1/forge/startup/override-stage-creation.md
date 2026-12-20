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

```javascript
// Choose player stage storage.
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
// Choose player stage storage.
Hooks.added(e => checkStage(e, 'added'))
// Choose player stage storage.
Hooks.removed(e => checkStage(e, 'removed'))
```

## What it does

The Java `Stages.overrideCreation` listener received a player with no stage store assigned. Setting `event.playerStages` to a new `TagWrapperStages(event.player)` installed the tag-backed store. This is an advanced startup hook.
