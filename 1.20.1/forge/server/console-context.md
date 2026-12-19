---
title: "Choose the console for the current script"
topic_id: core.server.console-context
kind: reference
folders:
  - server_scripts
---

Use the built-in `console` for script logging. It matched the server console during `ServerEvents.loaded` and the client console during `ClientEvents.tick`.

## Issues

On this integrated run, explicitly calling the Rhino context overload of `ConsoleJS.getCurrent(null)` selected the startup console on the server thread and the server console during the client tick. A null context did not reliably identify the current script.
