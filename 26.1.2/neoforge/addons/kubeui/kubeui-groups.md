---
title: Count a player’s claims
check_scope: Server command
topic_id: addon.kubeui.groups
kind: guide
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
examples:
  - addon.kubeui.groups.example
---

With KubeUI 0.4.0 installed, run `/myclaims` as a player and check the server log.

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

## Syntax

`ServerEvents.basicCommand(command, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'myclaims'` | The command name without a leading slash. |
| `callback` | `event => { … }` | Runs when someone enters this command. The example requires a player. |

`KubeUIActions.claimsOf(claimsOf)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `claimsOf` | `event.player` | Owner whose claims are requested. |

`KubeUIActions.claimsOf(event.player)` Count the land claims owned by this player.

## Example

```javascript
// Register /myclaims and run this handler for each command.
ServerEvents.basicCommand('myclaims', event => {
	if (!event.player) return
	// Count the land claims owned by this player.
	const claims = KubeUIActions.claimsOf(event.player)
	console.info('Claims: ' + claims.size())
})
```

## What it does

The server logs the number of claims you own. With no claims, expect `Claims: 0`.

## Further reading

- <span id="accept-a-request-and-grant-a-visit"></span>[Accept or deny a teleport request](accept-or-deny-a-teleport-request.md)
- [Check friend activity notifications](check-friend-activity-notifications.md)
- <span id="groups-claims-and-homes"></span><span id="check-membership-and-chat-delivery"></span>[Check party membership and sharing flags](check-party-membership-and-sharing-flags.md)
- <span id="send-messages-to-a-group"></span>[Filter party, guild and nearby chat](filter-party-guild-and-nearby-chat.md)
- [Grant temporary access to a claim](grant-temporary-access-to-a-claim.md)
- <span id="friends-rankings-and-territory"></span>[Limit and split land claims](limit-and-split-land-claims.md)
- [Manage guild invitations and roles](manage-guild-invitations-and-roles.md)
- [Mark a structure zone](mark-a-structure-zone.md)
- [Read leaderboard scores](read-leaderboard-scores.md)
