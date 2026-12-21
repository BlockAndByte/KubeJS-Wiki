---
title: Read server script errors
topic_id: core.verification.read-errors
kind: troubleshooting
examples:
  - core.verification.read-errors.example
section: Verification tools
related:
  - core.verification.list-items
  - core.verification.check-tag
  - core.verification.reload-server
  - core.verification.gametest
---

Use the loopback address reported in the game log. The tested instance used `127.0.0.1:61423`. The authenticated checks used the instance's configured bearer token.

## Syntax

`GET /api/console/server/errors`

Request the data at this path from the local KubeJS server.

## Example

```http
GET /api/console/server/errors
```

## What it does

Returns the current KubeJS server script errors.

## Response from the test server
{: #live-test-result}

Authenticated HTTP 200. The server returned `[]` after reload.
