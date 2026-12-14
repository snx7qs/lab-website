---
layout: page
title: Publications
permalink: /publications/
---
{% assign by_year = site.data.publications | group_by: "year" | sort: "name" | reverse %}
{% for year in by_year %}
## {{ year.name }}
<ul class="pub-list">
  {% for pub in year.items %}
  <li>
    <span class="pub-title">{{ pub.title }}</span><br>
    {{ pub.authors }}<br>
    <em class="pub-venue">{{ pub.venue }}</em>, {{ pub.year }}
    <br><span class="pub-links">
      {% if pub.pdf != "" and pub.pdf %}<a href="{{ pub.pdf | relative_url }}">PDF</a>{% endif %}
      {% if pub.doi != "" and pub.doi %}<a href="https://doi.org/{{ pub.doi }}">DOI</a>{% endif %}
      {% if pub.code != "" and pub.code %}<a href="{{ pub.code }}">Code</a>{% endif %}
    </span>
  </li>
  {% endfor %}
</ul>
{% endfor %}
