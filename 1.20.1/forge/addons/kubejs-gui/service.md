---
title: "Start the local editor service"
topic_id: addon.kubejs-gui.service
kind: reference
addon_id: kubejs-gui
section: Addons
---

Requires [KubeJS GUI Overhauled 2.0.1](https://modrinth.com/mod/kubejs-gui/version/70CEdLOI).

## What it does

On the integrated server, `Java.loadClass('com.streetkube.kubejsgui.server.ScriptBuilderServer').ensureStarted()` started the service. Look for the HTTP server listening message in the log. The test recorded `127.0.0.1:7890` and confirmed that the service reported itself running. Browser access remains unverified.
