---
title: List registered items
topic_id: core.verification.list-items
kind: troubleshooting
examples:
  - core.verification.list-items.example
section: Verification tools
related:
  - core.verification.check-whether-a-mod-is-loaded
  - core.verification.check-tag
  - core.verification.read-errors
---

Use the loopback address reported in the game log. The tested instance used `127.0.0.1:61423`. The authenticated checks used the instance's configured bearer token.

## Syntax

`GET /api/registries/minecraft/item/keys`

Request the data at this path from the local KubeJS server.

## Example

```http
GET /api/registries/minecraft/item/keys
```

## What it does

Returns the IDs in the running game’s item registry.

## Response from the test server
{: #live-test-result}

HTTP 200. The result contained `minecraft:stick`.
