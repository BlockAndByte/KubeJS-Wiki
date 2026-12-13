---
layout: wiki
title: "Reload server resources"
section: Verification tools
---

Use the loopback address reported in the game log. The tested instance used `127.0.0.1:61423`. The authenticated checks used the instance's configured bearer token.

```http
POST /api/reload/server
```

## What it does

Requests a server resource reload in the running world.

## Live test result

Authenticated HTTP 204. The game log subsequently confirmed server resource and recipe reload completion.
