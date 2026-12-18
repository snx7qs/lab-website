---
layout: page
title: People
permalink: /people/
---
{% assign groups = "pi|Principal Investigator,grad_students|Graduate Students,undergrads|Undergraduate Students" | split: "," %}
{% for g in groups %}
  {% assign parts = g | split: "|" %}
  {% assign key = parts[0] %}
  {% assign list = site.data.people[key] %}
  {% if list %}
## {{ parts[1] }}
<div class="people-grid{% if key == 'pi' %} people-wide{% endif %}">
  {% for p in list %}
  <div class="person">
    {% if p.photo != "" and p.photo %}
      <img src="{{ '/assets/img/people/' | append: p.photo | relative_url }}" alt="Photo of {{ p.name }}">
    {% else %}
      <div class="photo-placeholder" role="img" aria-label="No photo"></div>
    {% endif %}
    <div class="person-info">
    <h3>{% if p.website != "" and p.website %}<a href="{{ p.website }}">{{ p.name }}</a>{% else %}{{ p.name }}{% endif %}</h3>
    <p class="role">{{ p.role }}</p>
    {% if p.bio %}<p>{{ p.bio }}</p>{% endif %}
    {% if p.email != "" and p.email %}<p class="email">{{ p.email }}</p>{% endif %}
    </div>
  </div>
  {% endfor %}
</div>
  {% endif %}
{% endfor %}

{% if site.data.people.alumni %}
## Alumni
<ul>
{% for a in site.data.people.alumni %}
  <li><strong>{{ a.name }}</strong> &mdash; {{ a.role }}</li>
{% endfor %}
</ul>
{% endif %}
