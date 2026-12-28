---
title: "Read typed game rules"
topic_id: core.server.rule-read
kind: guide
folders:
  - server_scripts
examples:
  - core.server.rule-read.example1
---

Load this server script before opening the world.

`kubejs/server_scripts/rule-read.js`

## Syntax

`rules.get(name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'keepInventory'` | Name of the rule to look up. |

`rules.get(name)` returns the rule or `null`. Call `.get()` on a known rule to read its current value. Check for `null` first when the name comes from another script.

## Example

```javascript
// Read a flag and an integer without changing the world.
ServerEvents.loaded(event => {
  let rules = event.server.gameRules
  console.info('Keep inventory: ' + rules.get('keepInventory').get())
  console.info('Random tick speed: ' + rules.get('randomTickSpeed').get())
  console.info('Unknown rule: ' + (rules.get('missingRule') == null))
})
```

## What it does

In the test world, `keepInventory` was `false` and `randomTickSpeed` was `3`. The lookup for `missingRule` returned `null`. Your world can have different values.
