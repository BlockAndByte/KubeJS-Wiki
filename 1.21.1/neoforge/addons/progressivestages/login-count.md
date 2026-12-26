---
title: "Count player logins"
topic_id: addon.progressivestages.login-count
kind: guide
addon_id: progressivestages
section: Addons
folders:
  - server_scripts
examples:
  - addon.progressivestages.login-count.example1
---

Requires [ProgressiveStages 3.2.0](overview.md).

Save this in `kubejs/server_scripts/progressivestages_login-count.js`. Restart Minecraft.

## Syntax

`ProgressiveStages.addCounter(player, name, delta)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |
| `name` | `'logins'` | Name of the counter to change. |
| `delta` | `1` | Signed change to the existing counter. |

`ProgressiveStages.addCounter(player, name, delta)` increments a named counter. Read it with `counter(player, name)` or clear it with `resetCounter(player, name)`.

## Example

```javascript
// Count logins separately for each player.
PlayerEvents.loggedIn(event => {
	// Increment this player's login counter by one.
	ProgressiveStages.addCounter(event.player, 'logins', 1)
})
```

## What it does

One login set the counter to 1 while a separate counter read 0. Adding two more and resetting returned 3 and then 0.
