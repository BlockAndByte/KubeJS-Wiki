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

After joining, send `Client.player.sendData('disconnect')` once from a client tick handler.

The test used the player name `ForgeAudit`.

`kubejs/server_scripts/temporary-ban.js`

Use an unbanned disposable account on an isolated server only. This writes to the ban list and disconnects the named test user. The cleanup line requires the handler to reach the end.

## Syntax

`p.ban(issuer, reason, milliseconds)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `issuer` | `'Local audit'` | Name recorded as the issuer of the temporary ban. |
| `reason` | `'Temporary test'` | Explanation stored in the ban entry. |
| `milliseconds` | `10000` | Time until the temporary ban expires, in milliseconds. |

`p.ban(issuer, reason, milliseconds)` adds a temporary ban for the matched test profile. The example reads the entry and removes it immediately.

## Example

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('disconnect', event => {
	// Select the sender.
	const p = event.player

	// Check the test profile.
	const profile = p.gameProfile
	if (String(profile.name) !== 'ForgeAudit') return
	console.info('selected ' + profile.name)
	// Read the server ban list.
	const bans = p.server.playerList.bans
	// Pass the issuer, reason and duration in milliseconds.
	p.ban('Local audit', 'Temporary test', 10000)
	// Inspect the temporary entry before removal.
	const entry = bans.get(profile)
	console.info(
		'entry ' +
			[entry.source, entry.reason, entry.expires.time - entry.created.time].join('/')
	)
	bans.remove(profile)
	console.info('cleanup ' + (bans.get(profile) == null))
})
```

## What it does

The arguments to `player.ban` are the issuer, reason and duration in milliseconds. The isolated test recorded the supplied issuer and reason with exactly 10,000 milliseconds between creation and expiry. Both sides logged the disconnect. The entry was removed immediately, so reconnecting after natural expiry was not tested.
