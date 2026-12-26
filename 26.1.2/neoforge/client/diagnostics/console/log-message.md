---
title: Log a client message
topic_id: core.client.log-message
kind: guide
folders:
  - client_scripts
examples:
  - core.client.log-message.example
section: Client scripts
related:
  - core.server.util-console-muted
  - core.server.util-console-line
  - core.server.util-console-debug
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

Use `console.info()` to write a message from a client script.

## Syntax

`console.info(message)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `message` | `'Hello, World! (Loaded client example script)'` | Message written to the log. |

## Example

```javascript
console.info('Hello, World! (Loaded client example script)')
```

## What it does

Writes the sample greeting to the client log when KubeJS loads the script.
