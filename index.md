---
layout: default
title: Home
---
<section class="hero">
  <h1>{{ site.title }}</h1>
  <p>{{ site.description }}</p>
</section>

{% include carousel.html %}

## About the lab

[Two or three short paragraphs: what the lab studies, why it matters, and the methods you use.]

## Latest news

<ul class="news-list">
{% for post in site.posts limit:3 %}
  <li><span class="meta">{{ post.date | date: "%b %-d, %Y" }}</span> &mdash; <a href="{{ post.url | relative_url }}">{{ post.title }}</a></li>
{% endfor %}
</ul>
<p><a href="{{ '/news/' | relative_url }}">All news &rarr;</a></p>
