---
title: "Read NBT from a network buffer"
topic_id: core.server.read-buffer-nbt
kind: reference
folders:
  - server_scripts
---

Choose the reader that matches the writer. If a menu callback receives a buffer written with `buffer.writeNbt(tag)`, use `buffer.readNbt()` to read that data.

## Syntax

`NBT.read(buffer)` reads a compound whose root tag includes a name field. The name can be empty. The buffer must already be positioned at the start of the tag.

## What it does

A named compound with an empty root name returned the stored integer `6` and consumed the whole compound. A single end tag returned `null`.

## Issues

> On this build, `NBT.read(buffer)` raised an `EOFException` when reading the sample written by `buffer.writeNbt(tag)`. That writer omits the root name field. Reading the same sample with `buffer.readNbt()` returned the expected integer.
