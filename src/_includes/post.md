---
layout: page.md
---
_{{date | date: '%B %-e, %Y' }}_
{{ content }}
<ul class="tags">
{% for tag in tags %}
  {% if tag != "post" and tag != "note" %}
  <li><a href="/tags/{{tag}}/">#{{tag}}</a></li>
  {% endif %}
{% endfor %}
</ul>
