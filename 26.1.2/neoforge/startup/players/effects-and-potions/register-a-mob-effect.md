---
title: Register a mob effect
topic_id: core.startup.register-a-mob-effect
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.register-a-mob-effect.example
section: Startup scripts
related:
  - core.startup.mob-effect-beneficial
  - core.startup.mob-effect-harmful
  - core.startup.register-a-potion
  - core.startup.mob-effect-instant
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).beneficial()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:audit_effect'` | Registry name for the new entry. |

## Example

```javascript
// Target the mob_effect registry and use the callback to register entries.
StartupEvents.registry('mob_effect', event => {
	// Register kubejs:audit_effect with the settings below.
	event.create('kubejs:audit_effect').beneficial()
})
```

### Example with optional settings

Replace `event.create('kubejs:audit_effect')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:audit_effect').color(0x12ab34)`

- `.color(0x12ab34)` Uses the effect color #12AB34.

## What it does

Registers a beneficial effect in the mob effect registry.

## Related tasks

- [Run an effect on each tick](mob-effect-tick.md)
- [Change an attribute](mob-effect-modifier.md)
