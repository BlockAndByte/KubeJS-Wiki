---
title: "Look up local Minecraft data"
topic_id: addon.webkit.requests
kind: reference
addon_id: webkit
section: Addons
---

Requires [WebKit 1.0](https://modrinth.com/mod/webkit/version/dYKqTPU4).

## What it does

With the client running, look for **HTTP server started on port** in the log. The test used `http://127.0.0.1:61423`. Append a path below to this address in your browser. Substitute the logged port if it differs.

| Path | Response |
| --- | --- |
| `/api/mods` | Installed mods including KubeJS |
| `/api/client/search/blocks` | Block data including stone |
| `/api/client/search/items` | Item data including the diamond hoe |
| `/api/client/assets/list/models` | Available model files |
| `/api/client/assets/get/minecraft/models/item/diamond_hoe.json` | The diamond hoe model JSON |
| `/img/64/item/minecraft/diamond_hoe` | A PNG preview of the diamond hoe |
