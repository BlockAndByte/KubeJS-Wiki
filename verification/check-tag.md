---
layout: wiki
title: "Read a tag"
section: Verification tools
---

Use the loopback address reported in the game log. The tested instance used `127.0.0.1:61423`. The authenticated checks used the instance's configured bearer token.

```http
GET /api/tags/minecraft/item/values/minecraft/planks
```

## What it does

Returns the item IDs that belong to the planks tag in the running game.

## Live test result

HTTP 200. The result contained `minecraft:oak_planks`.
