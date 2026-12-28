---
title: "Set and restore a game rule"
topic_id: core.server.rule-write
kind: guide
folders:
  - server_scripts
examples:
  - core.server.rule-write.example1
---

Load this server script before opening the world.

`kubejs/server_scripts/rule-write.js`

## Syntax

`rules.get(name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'keepInventory'` | Name of the rule to look up. |

`rules.set(name, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'keepInventory'` | Rule to update. |
| `value` | `'true'` | New value as a string. |

## Example

```javascript
// Temporarily enable keepInventory and restore its previous value.
ServerEvents.loaded(event => {
  let rules = event.server.gameRules
  let old = rules.get('keepInventory').get()
  try {
    // The setter takes a rule name and a string.
    rules.set('keepInventory', 'true')
    console.info('Temporary keepInventory: ' + rules.get('keepInventory').get())
  } finally {
    // Convert the saved Boolean back to the format the setter accepts.
    rules.set('keepInventory', String(old))
  }
  console.info('Restored keepInventory: ' + (rules.get('keepInventory').get() === old))
})
```

## What it does

The temporary value was `true`. The `finally` block passed `String(old)` to the setter and the final comparison confirmed that the original value was restored.
