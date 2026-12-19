---
title: "Create a notification builder from text"
topic_id: core.server.notification-from-text
kind: reference
folders:
  - server_scripts
---

The two-argument Notification.of call with a null context and the string Tools created a builder with that text. Passing an existing builder preserved it.

## Issues

A plain object containing a text field returned null in this overload.
