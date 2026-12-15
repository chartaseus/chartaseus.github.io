---
layout: page.md
---
_{{date | date: '%B %-e, %Y' }}_
{{ content }}
<ul class="tags">
{% for tag in tags %}
  {% if tag != "post" %}
  <li>#{{tag}}</li>
  {% endif %}
{% endfor %}
</ul>
