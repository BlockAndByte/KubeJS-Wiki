---
title: "Check for empty values"
topic_id: addon.kube-utils.empty
kind: guide
addon_id: kube-utils
section: Addons
folders:
  - server_scripts
examples:
  - addon.kube-utils.empty.example1
---

Requires [Kube Utils 20.1.1](https://modrinth.com/mod/kube-utils/version/uQXgPO5v).

`kubejs/server_scripts/kube-utils_empty.js`

## Syntax

`Ku.Utils.nullOrEmpty(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:air'` | Input to check for a missing or empty value. |

`Ku.Utils.notNullOrEmpty(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:diamond_hoe'` | Input to check for a missing or empty value. |

`Ku.Utils.nullOrEmpty(value)` checks whether the value counts as empty. `Ku.Utils.notNullOrEmpty(value)` performs the inverse check.

## Example

```javascript
// Check empty values after the server starts.
ServerEvents.loaded(event => {
	console.info(Ku.Utils.nullOrEmpty('minecraft:air'))
	console.info(Ku.Utils.notNullOrEmpty('minecraft:diamond_hoe'))
})
```

## What it does

Both calls print true. The empty check recognizes null, minecraft:air and minecraft:empty. It returned false for undefined and for a missing property. Check undefined separately before using a value.
