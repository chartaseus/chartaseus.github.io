---
layout: base.html
---

# Notes

These notes are more of thinking notes for me than for an audience. They are by nature never finished, might be shorter, but always in progress.

This format made more sense when this website was an SPA built with [Quartz](https://quartz.jzhao.xyz), but I'm keeping these notes like this for now.

<ul>
{%- for post in collections.note reversed -%}
  <li>
    <p><a href="{{post.url}}">{{ post.data.title }}</a></p>
    <p>{{post.data.description}}</p>
  </li>
{%- endfor -%}
</ul>
