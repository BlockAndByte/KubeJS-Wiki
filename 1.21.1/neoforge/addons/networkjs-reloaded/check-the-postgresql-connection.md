---
title: "Check the PostgreSQL connection"
topic_id: addon.networkjs-reloaded.check-the-postgresql-connection
kind: guide
addon_id: networkjs-reloaded
section: Addons
folders:
  - server_scripts
examples:
  - addon.networkjs-reloaded.check-the-postgresql-connection.example1
---

Requires [NetworkJS-Reloaded 1.2.0](overview.md).

Save this in `kubejs/server_scripts/networkjs-reloaded_check-the-postgresql-connection.js`. Restart Minecraft.

## Syntax

`Postgres.isConnected()`

Reports whether the database binding is ready.

## Example

```javascript
// Check whether a database connection is available before calling a query.
ServerEvents.loaded(event => {
	if (!Postgres.isConnected()) console.info('Database unavailable')
})
```

## What it does

With no PostgreSQL configuration the check returned false. Synchronous and asynchronous operations with and without parameters reported the missing connection. No statement reached a database.
