---
title: Reload server resources
topic_id: core.verification.reload-server
kind: troubleshooting
examples:
  - core.verification.reload-server.example
section: Verification tools
related:
  - core.verification.check-tag
  - core.verification.read-errors
  - core.verification.gametest
  - core.verification.local-web-server
---

Use the loopback address reported in the game log. The tested instance used `127.0.0.1:61423`. The authenticated checks used the instance's configured bearer token.

## Syntax

`POST /api/reload/server`

Send a request to reload the server scripts.

## Example

```http
POST /api/reload/server
```

## What it does

Requests a server resource reload in the running world.

## Response from the test server
{: #live-test-result}

Authenticated HTTP 204. The game log subsequently confirmed server resource and recipe reload completion.
