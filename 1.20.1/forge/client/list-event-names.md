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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/list-event-names.js`

```javascript
// List the names in an event group.
console.info('CORE1201 ClientEvents ' + Object.keys(ClientEvents).sort().join(',') + ' END')
```

## What it does

Object.keys(ClientEvents).sort() listed eleven names, including atlasSpriteRegistry. Listing a name does not establish when the callback fires. Across the ten core groups, the keys matched all 85 declarations.
