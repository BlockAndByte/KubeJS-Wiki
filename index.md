---
layout: home
title: KubeJS Wiki
kind: home
topic_id: portal.home
---

# KubeJS Wiki

Find a working script for your Minecraft version and mod loader. Each wiki covers the core mod and its tested addons.

## Choose your Minecraft version

{% for entry in site.data.releases %}
- [**{{ entry[1].label }}** *KubeJS {{ entry[1].patches | default: entry[1].kubejs }}*]({{ entry[1].path | relative_url }})
{% endfor %}

For a bookmark that follows updates, use [Latest NeoForge]({{ '/latest/neoforge/' | relative_url }}). Bookmark an individual article to keep its Minecraft version.

[All current pages]({{ '/all-pages.txt' | relative_url }})

## How we check examples

We check scripts in the game environment shown on each page. A result for one version doesn't establish that the same script works on another. Look under **What it does** for the expected result and **Issues** for confirmed limitations.
