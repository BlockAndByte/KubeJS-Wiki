---
title: Reload a shared configuration
topic_id: addon.commonjs.commonjs-config
kind: guide
addon_id: commonjs
folders:
  - server_scripts
examples:
  - addon.commonjs.commonjs-config.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Save this script and load the world. In the commonjs folder under config, open `orchard_sample_368.json`. Change apples to 7, save the file and run `/commonjs reload`.

## Syntax

`CommonConfig.define(id, defaults)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'orchard_sample_368'` | Identifies the entry. |
| `defaults` | `{ apples: 3, basket: { slots: 9 } }` | Initial values used when no overrides are supplied. |

`CommonConfig.define(id, defaults)` supplies the settings object. Register `$onChange` on that object to read the updated values.

## Example

```javascript
// Create the orchard configuration with a default harvest size.
// Config ID, default settings.
const orchard = CommonConfig.define('orchard_sample_368', { apples: 3, basket: { slots: 9 } })

// Log the harvest size each time the server reloads this configuration.
orchard.$onChange(() => {
	console.info('Apples per harvest ' + orchard.apples)
})
```

## What it does

The file starts with 3 apples and 9 basket slots. Reloading the configuration with only the apples value set to 7 restored the missing basket setting to 9. The server logged `Apples per harvest 7` and the connected client received both values.
