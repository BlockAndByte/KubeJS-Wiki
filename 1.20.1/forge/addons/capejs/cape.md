---
title: "Assign a cape resource"
topic_id: addon.capejs.cape
kind: guide
addon_id: capejs
section: Addons
folders:
  - client_scripts
examples:
  - addon.capejs.cape.example1
---

Requires [CapeJS 1.0.0](https://modrinth.com/mod/capejs/version/MVU7hNMg).

`kubejs/client_scripts/capejs_cape.js`

## Syntax

`event.register(playerUuid, capeName)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `playerUuid` | `'91c526a4-9dfc-4d88-8ade-50ff32368b2e'` | Identifies the player who receives the cape. |
| `capeName` | `'orchard'` | Name used to look up the cape. |

`event.register(playerUuid, capeName)` maps the player to the named cape texture. The example uses a specific test UUID.

## Example

```javascript
// Assign a cape when the client registers capes.
CapeJS.addCapes(event => {
	// Pair the example player UUID with the orchard cape resource.
	event.register('91c526a4-9dfc-4d88-8ade-50ff32368b2e', 'orchard')
})
```

## What it does

The test client mapped this UUID to `capejs:textures/capes/orchard.png`. To use your own cape, supply its texture and your player UUID. This tests the mapping only.
