---
title: "Choose a fallback player"
topic_id: core.server.player-selector-fallback
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.player-selector-fallback.example1
  - core.server.player-selector-fallback.example2
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players.

Save the following files before starting Minecraft. Restart after changing startup scripts.

The server listens for `selectors`. The matching sender must send the message to trigger the callbacks.

The test used the player name `ForgeAudit`.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/player-selector-fallback.js`

```javascript
// Pass the event filter and callback.
StartupEvents.modifyCreativeTab('minecraft:tools_and_utilities', event => {
	event.displayName = Text.of('Useful Tools')
	event.removeDisplay('minecraft:diamond_hoe')
	event.removeSearch('minecraft:stone_hoe')
	// Prepare the startup bindings for this example.
	event.addBefore('minecraft:iron_hoe', ['minecraft:carrot'], 'parent_tab_only')
	// Prepare the startup bindings for this example.
	event.addAfter('minecraft:iron_hoe', ['minecraft:potato'], 'search_tab_only')
	// Prepare the startup bindings for this example.
	event.add(['minecraft:apple'], 'parent_tab_only')
	event.remove('minecraft:golden_hoe')
	// Prepare the startup bindings for this example.
	event.add(['minecraft:golden_hoe'], 'search_tab_only')
	event.remove('minecraft:wooden_hoe')
	// Prepare the startup bindings for this example.
	event.add(['minecraft:wooden_hoe'], 'parent_tab_only')
})
```

`kubejs/server_scripts/player-selector-fallback.js`

```javascript
// Pass the message channel and handler.
NetworkEvents.dataReceived('selectors', event => {
	const p = event.player

	const S = Java.loadClass('dev.latvian.mods.kubejs.core.PlayerSelector')
	const s = p.server
	const missing = S.name('MissingUser')
	console.info(
		'CORE1201 selectors ' +
			[
				S.identity(p).getPlayer(s) === p,
				S.uuid(p.uuid).getPlayer(s) === p,
				S.name('ForgeAudit').getPlayer(s) === p,
				S.fuzzyName('audit').getPlayer(s) === p,
				S.of('AuDiT').getPlayer(s) === p,
				missing.getPlayer(s) == null,
				missing.or(S.identity(p)).getPlayer(s) == null,
				missing.or('ForgeAudit').getPlayer(s) === p
			].join('/') +
			' END'
	)
})
```

## What it does

Using `PlayerSelector.name('MissingUser').or('ForgeAudit').getPlayer(server)` found ForgeAudit after the first lookup missed.

## Issues

Passing `PlayerSelector.identity(player)` to `or()` returned null for the same missing player. Passing the fallback name directly worked.
