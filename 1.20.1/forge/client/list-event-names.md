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

```javascript
// List the names in an event group.
console.info('ClientEvents ' + Object.keys(ClientEvents).sort().join(','))
```

## What it does

Object.keys(ClientEvents).sort() listed eleven names, including atlasSpriteRegistry. Listing a name does not establish when the callback fires. Across the ten core groups, the keys matched all 85 declarations.
