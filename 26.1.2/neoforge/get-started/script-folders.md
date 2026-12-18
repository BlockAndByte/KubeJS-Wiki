---
title: Script folders
topic_id: core.get-started.script-folders
kind: getting-started
folders:
  - client_scripts
  - server_scripts
  - startup_scripts
section: Get started with KubeJS
related:
  - core.get-started.installation
  - core.get-started.reload
  - core.get-started.first-script
---

Choose the folder according to when the script needs to run.

| Folder | Typical task | Browse examples |
| --- | --- | --- |
| `kubejs/startup_scripts/` | Register items, blocks or fluids | [Startup scripts](../startup/index.md) |
| `kubejs/server_scripts/` | Change recipes or react to server events | [Server scripts](../server/index.md) |
| `kubejs/client_scripts/` | Change client behavior such as tooltips | [Client scripts](../client/index.md) |

An event determines the context in which the code runs. Moving an example to another folder does not make its event available there. Follow the location shown on each article.

[Try your first script](first-script.md) or [check when to reload](reload.md).
