---
title: Find script errors
topic_id: core.get-started.logs
kind: getting-started
section: Get started with KubeJS
related:
  - core.get-started.installation
  - core.get-started.reload
---

Open `logs/latest.log` in the game directory to check when KubeJS loaded a script and whether it reported an error. Keep the script filename and the earliest relevant error together when diagnosing a problem.

If a page asks you to read a message, perform the described action and look for that message. A callback waiting for a click or a login will not produce its result merely because the file loaded.

The local web server provides a server error endpoint. See [Read server script errors](../verification/read-errors.md) for the request and [Use the local web server](../verification/local-web-server.md) for connection and authentication instructions.

[Return to getting started](index.md).
