---
title: Read a tag
topic_id: core.verification.check-tag
kind: troubleshooting
examples:
  - core.verification.check-tag.example
section: Verification tools
related:
  - core.verification.check-whether-a-mod-is-loaded
  - core.verification.list-items
  - core.verification.read-errors
  - core.verification.reload-server
---

Use the loopback address reported in the game log. The tested instance used `127.0.0.1:61423`. The authenticated checks used the instance's configured bearer token.

## Syntax

`GET /api/tags/minecraft/item/values/minecraft/planks`

Request the data at this path from the local KubeJS server.

## Example

```http
GET /api/tags/minecraft/item/values/minecraft/planks
```

## What it does

Returns the item IDs that belong to the planks tag in the running game.

## Response from the test server
{: #live-test-result}

HTTP 200. The result contained `minecraft:oak_planks`.
