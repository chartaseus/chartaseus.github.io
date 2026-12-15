---
layout: base.html
---

# Posts

These posts are written in a manner that is meant to be understood by an audience. Each post, especially older ones imported from my now-inactive blog, may have different tone and target audience in mind.

<ul>
{%- for post in collections.post reversed -%}
  <li>
    <p><a href="{{post.url}}">{{ post.data.title }}</a></p>
    <p>{{post.data.description}}</p>
  </li>
{%- endfor -%}
</ul>
