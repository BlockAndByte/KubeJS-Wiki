---
title: Manage groups, claims and homes
check_scope: Server command
topic_id: addon.kubeui.groups
kind: guide
limitation: The chat check confirmed delivery to the sender. Delivery to distant players was not tested.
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

## Groups, claims and homes

In a server test with two simulated players, `inviteToGuild` immediately added the second player. A second invitation failed. A party member could create a separate party only after leaving the first one.

A claim limit of one and an area limit of 100 allowed a 10 by 10 claim and rejected an 11 by 11 claim. Only the owner could add a member in this check. Saving the same home name twice produced one entry. After moving three blocks away, the player could return to the saved position.

## Friends, rankings and territory

Adding someone to a friend list did not add the first player to the other list. A duplicate entry was rejected. A custom presence of `away` returned to `online` when reset. Denying a teleport request removed it from the pending list.

A leaderboard stored a fractional score of 4.5. Limiting the result to one returned one of two entries. Removing one score and clearing the board left it empty.

With a maximum level of 3 and 10 XP per level, a guild reached level 1 at 19 XP and stopped at level 3 after gaining 30 more. Setting a relation on one guild also changed the reverse relation.

Splitting a claim at its boundary failed. Splitting it through the middle produced two claims that could be merged again. Rent of 5 failed with insufficient funds. With 7 available, the renter kept 2 and the owner received 5.

A structure zone at the player’s coordinates registered only after structure information was enabled. Changing its dimension removed it from the player’s current zones.

## Send messages to a group

The connected player received guild, party and nearby chat with the guild name, Party and Local labels respectively. The local message used a radius of three blocks.

For an orange area indicator, use a radius of 4 and the signed ARGB value `-39424` (`0xFFFF6600`). The client displayed an orange dotted circle around the crosshair.

## Accept a request and grant a visit

Accepting a teleport request moved the connected requester to the simulated recipient’s location. Accepting the same request again returned an empty name.

A visitor initially lacked access to the claim. Granting a temporary visit made the access check succeed. Revoking the visit removed access. The owner retained access.

The `KubeUIChatScriptEvents.decorate` handler also changed a test message from `ping` to `test-ping` when the server posted a chat event.