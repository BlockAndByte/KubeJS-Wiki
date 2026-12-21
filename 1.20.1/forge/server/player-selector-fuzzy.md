---
title: "Find a player by part of a name"
topic_id: core.server.player-selector-fuzzy
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.player-selector-fuzzy.example1
  - core.server.player-selector-fuzzy.example2
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players.

Save the following files before starting Minecraft. Restart after changing startup scripts.

After joining, send `Client.player.sendData('selectors')` once from a client tick handler.

The test used the player name `ForgeAudit`.

`kubejs/startup_scripts/player-selector-fuzzy.js`

The server comparison expects the sender to be named `ForgeAudit`. The separate startup example also alters the Tools tab and is unrelated to selector matching.

## Syntax

`S.fuzzyName(text).getPlayer(server)` looks for a partial name on the connected server.

## Examples

```javascript
// The first argument selects the creative tab. The function handles matching events.
StartupEvents.modifyCreativeTab('minecraft:tools_and_utilities', event => {
	event.displayName = Text.of('Useful Tools')
	// Remove the displayed diamond hoe.
	event.removeDisplay('minecraft:diamond_hoe')
	// Remove the search entry for stone hoes.
	event.removeSearch('minecraft:stone_hoe')
	// Prepare the startup bindings for this example.
	event.addBefore('minecraft:iron_hoe', ['minecraft:carrot'], 'parent_tab_only')
	// Prepare the startup bindings for this example.
	event.addAfter('minecraft:iron_hoe', ['minecraft:potato'], 'search_tab_only')
	// Prepare the startup bindings for this example.
	event.add(['minecraft:apple'], 'parent_tab_only')
	// Remove golden hoes before reinserting.
	event.remove('minecraft:golden_hoe')
	// Prepare the startup bindings for this example.
	event.add(['minecraft:golden_hoe'], 'search_tab_only')
	// Remove wooden hoes before reinserting.
	event.remove('minecraft:wooden_hoe')
	// Prepare the startup bindings for this example.
	event.add(['minecraft:wooden_hoe'], 'parent_tab_only')
})
```

`kubejs/server_scripts/player-selector-fuzzy.js`

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('selectors', event => {
	// Select the sender.
	const p = event.player

	// Load the selector class.
	const S = Java.loadClass('dev.latvian.mods.kubejs.core.PlayerSelector')
	// Access the player lookup.
	const s = p.server
	// Prepare a name with no match.
	const missing = S.name('MissingUser')
	console.info(
		'selectors ' +
			[
				S.identity(p).getPlayer(s) === p,
				S.uuid(p.uuid).getPlayer(s) === p,
				S.name('ForgeAudit').getPlayer(s) === p,
				S.fuzzyName('audit').getPlayer(s) === p,
				S.of('AuDiT').getPlayer(s) === p,
				missing.getPlayer(s) == null,
				missing.or(S.identity(p)).getPlayer(s) == null,
				missing.or('ForgeAudit').getPlayer(s) === p
			].join('/')
	)
})
```

## What it does

Load `dev.latvian.mods.kubejs.core.PlayerSelector` as S with `Java.loadClass()`. Both `S.fuzzyName('audit').getPlayer(server)` and `S.of('AuDiT').getPlayer(server)` found ForgeAudit. Identity, UUID and full name matched the same player.
