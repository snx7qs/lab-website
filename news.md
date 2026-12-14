---
layout: page
title: News
permalink: /news/
---
<ul class="news-list">
{% for post in site.posts %}
  <li><span class="meta">{{ post.date | date: "%B %-d, %Y" }}</span><br>
  <a href="{{ post.url | relative_url }}">{{ post.title }}</a></li>
{% endfor %}
</ul>

<p class="meta">To add news, create a file in <code>_posts/</code> named <code>YYYY-MM-DD-short-title.md</code>.</p>
