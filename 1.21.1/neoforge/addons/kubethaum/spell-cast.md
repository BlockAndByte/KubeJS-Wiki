---
title: "Change spell power and vis cost"
topic_id: addon.kubethaum.spell-cast
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.spell-cast.example1
---

Set the power and cost before a spell is cast. This example applies to every focus.

Save this in `kubejs/server_scripts/spell-cast.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.spellCast(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.setPower(power)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `power` | `9` | New spell power. |

`event.setVisCost(cost)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `cost` | `8` | New vis cost. |

## Example

```javascript
ThaumaturgeEvents.spellCast(event => {
  event.setPower(9)
  event.setVisCost(8)
})
```

## What it does

The pre-cast event started with power 2 and cost 3. It returned power 9 and cost 8.

The test dispatched the Thaumaturge event directly on the server. It verified the callback and the supplied event data only.
