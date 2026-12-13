---
layout: wiki
title: "Read server script errors"
section: Verification tools
---

Use the loopback address reported in the game log. The tested instance used `127.0.0.1:61423`. The authenticated checks used the instance's configured bearer token.

```http
GET /api/console/server/errors
```

## What it does

Returns the current KubeJS server script errors.

## Live test result

Authenticated HTTP 200. The server returned `[]` after reload.
