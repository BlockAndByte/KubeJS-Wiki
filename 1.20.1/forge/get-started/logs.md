---
title: Find script errors
topic_id: core.get-started.logs
kind: getting-started
section: Get started with KubeJS
---

Start with the log that matches the folder where you saved your file.

| Script folder | Log file |
| --- | --- |
| `server_scripts` | `logs/kubejs/server.log` |
| `startup_scripts` | `logs/kubejs/startup.log` |
| `client_scripts` | `logs/kubejs/client.log` |

Search for the file name and read the first error near it. If a line number is shown, check that line and the one above it for a missing quote, bracket or comma.

A file can load correctly without its event firing. For [the login example](first-script.md), enter the world after the script loads.
