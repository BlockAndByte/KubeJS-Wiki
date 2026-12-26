---
title: "Check whether a spell is enabled"
topic_id: addon.isskjs.check-whether-a-spell-is-enabled
kind: guide
addon_id: isskjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.isskjs.check-whether-a-spell-is-enabled.example1
---

Requires [Iron’s Spells JS 7.2-3.16-r2](overview.md).

Save this in `kubejs/server_scripts/isskjs_check-whether-a-spell-is-enabled.js`. Restart Minecraft.

## Syntax

`Spell.checkStatus(id).name()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `id` | Identifies the status to check. |

`Spell.checkStatus(id)` returns the registration status. `Spell.exists(id)` checks registration and `Spell.isEnabled(id)` checks whether a registered spell is enabled.

## Example

```javascript
// Check a spell before using it.
ServerEvents.loaded(event => {
	// Use the registered Fireball ID.
	const id = 'irons_spellbooks:fireball'
	console.info('Fireball status: ' + Spell.checkStatus(id).name())
})
```

## What it does

Fireball returned `ENABLED`. A missing ID returned `UNREGISTERED`. `Spell.isSpell` accepted the object from `Spell.of(id)` and rejected the ID string.
