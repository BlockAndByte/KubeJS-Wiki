---
title: "Capture a console stack trace"
topic_id: core.server.capture-trace
kind: reference
folders:
  - server_scripts
---

`log.handleError(line, error, null, false)` filled `line.stackTrace` with the exception reason while leaving the original message intact. The final `false` suppressed printing the trace. Use a line returned by `log.info()` on an unmuted console.
