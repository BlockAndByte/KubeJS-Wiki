---
title: "Set a temporary player ban"
topic_id: core.server.temporary-ban
kind: guide
folders:
  - server_scripts
examples:
  - core.server.temporary-ban.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. This temporarily bans the test account and then removes the ban.

Load this server script before opening the test world.

The server listens for `disconnect`. The matching sender must send the message to trigger the callbacks.

The test used the player name `ForgeAudit`.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/temporary-ban.js`

```javascript
// Pass the message channel and handler.
NetworkEvents.dataReceived('disconnect', event => {
	const p = event.player

	const profile = p.gameProfile
	if (String(profile.name) !== 'ForgeAudit') return
	console.info('CORE1201 selected ' + profile.name + ' END')
	const bans = p.server.playerList.bans
	// Pass the issuer, reason and duration in milliseconds.
	p.ban('Local audit', 'Temporary test', 10000)
	const entry = bans.get(profile)
	console.info(
		'CORE1201 entry ' +
			[entry.source, entry.reason, entry.expires.time - entry.created.time].join('/') +
			' END'
	)
	bans.remove(profile)
	console.info('CORE1201 cleanup ' + (bans.get(profile) == null) + ' END')
})
```

## What it does

The arguments to `player.ban` are the issuer, reason and duration in milliseconds. The isolated test recorded the supplied issuer and reason with exactly 10,000 milliseconds between creation and expiry. Both sides logged the disconnect. The entry was removed immediately, so reconnecting after natural expiry was not tested.
