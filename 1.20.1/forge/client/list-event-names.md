---
title: "List the names in an event group"
topic_id: core.client.list-event-names
kind: guide
folders:
  - client_scripts
examples:
  - core.client.list-event-names.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/list-event-names.js`

## Syntax

`Object.keys(ClientEvents).sort().join(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ClientEvents` | `ClientEvents` | Event group whose available names are listed. |
| `value` | `','` | Separator between adjacent entries. |

Read and sort the exposed keys of an event group.

## Example

```javascript
// List the names in an event group.
console.info('ClientEvents ' + Object.keys(ClientEvents).sort().join(','))
```

## What it does

The client log lists eleven names under `ClientEvents`, including `atlasSpriteRegistry`. A name in the list tells you that the event exists. It does not tell you what triggers it.
