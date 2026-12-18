---
title: "Welcome!"
date: 2026-04-17
permalink: /reading-notes/dmar-note-01/
classes: wide
tags:
  - meta-analysis
  - R
  - reading notes
  - doing-meta-analysis-in-r
layout: default
description: "《使用 R 进行Meta分析：实操指南》在线版，非官方中文翻译。原著作者为 Mathias Harrer、Pim Cuijpers、Toshi A. Furukawa 和 David D. Ebert。"
---

<div id="main" role="main" markdown="0">
{% include sidebar.html %}
<link rel="stylesheet" href="/assets/reading-notes/dmar-note-01/welcome.css">
<article class="page dmar-page" itemscope="" itemtype="http://schema.org/CreativeWork" lang="zh-CN">
<div class="page__inner-wrap">
<div class="section level1 unnumbered dmar-text" id="welcome" itemprop="text">
<h1 data-section="welcome" id="欢迎" itemprop="headline">欢迎！<a aria-label="链接到欢迎！" class="anchor" href="#welcome"><i class="fas fa-link"></i></a></h1>
<p class="page__date"><strong><i aria-hidden="true" class="fa fa-fw fa-calendar"></i> Published:</strong> <time datetime="{{ page.date | date_to_xmlschema }}">{{ page.date | date: "%B %d, %Y" }}</time></p>
<hr/>
<p><a href="https://www.routledge.com/Doing-Meta-Analysis-with-R-A-Hands-On-Guide/Harrer-Cuijpers-Furukawa-Ebert/p/book/9780367610074" rel="noopener noreferrer" target="_blank"><img align="right" alt="Doing Meta-Analysis with R: A Hands-On Guide" class="cover" src="/assets/reading-notes/dmar-note-01/cover.png" width="250"/></a> 欢迎阅读<strong><span class="term">《使用 R 进行Meta分析：</span>实操指南》</strong><span class="term">在线版。</span></p>
<p>本书以通俗易懂的方式介绍了如何使用 <em>R</em> 开展<span class="term">Meta分析</span>。书中涵盖了<span class="term">Meta分析</span>的关键步骤，包括结局指标的合并、森林图的绘制、异质性诊断、亚组分析、<span class="term">Meta回归</span>、控制发表偏倚的方法、偏倚风险评估及绘图工具。</p>
<p>书中还介绍了与研究实践密切相关的进阶主题，如网状<span class="term">Meta分析</span>、多水平或三水平<span class="term">Meta分析</span>、贝叶斯<span class="term">Meta分析</span>方法和结构方程模型（SEM）<span class="term">Meta分析</span>。</p>
<p>书中有关编程和统计学背景知识的讲解面向<strong>非专业读者</strong>。本书的<strong>纸质版</strong>已由 <a href="https://www.routledge.com/Doing-Meta-Analysis-with-R-A-Hands-On-Guide/Harrer-Cuijpers-Furukawa-Ebert/p/book/9780367610074">Chapman &amp; Hall/CRC Press</a>（Taylor &amp; Francis）出版。</p>
<p><br/></p>
<div class="section level2 unnumbered" id="open-source-repository">
<h2 data-section="open-source-repository" id="开源仓库">开源仓库<a aria-label="链接到开源仓库" class="anchor" href="#open-source-repository"><i class="fas fa-link"></i></a></h2>
<hr/>
<p>本书使用 <a href="https://rmarkdown.rstudio.com/docs/"><strong>{rmarkdown}</strong></a> 和 <a href="https://bookdown.org/"><strong>{bookdown}</strong></a> 构建。公式由 <a href="http://docs.mathjax.org/en/latest/index.html">MathJax</a> 渲染。我们编译本指南所用的全部材料和源代码均可在 <strong>GitHub</strong> 上找到。您可以自由地复刻（fork）本仓库，分享和复用其中的内容。不过，本仓库以“只读”为主，我们通常不受理拉取请求（PR）。联系方式见下文和前言。</p>
<p><a aria-label="查看 GitHub 仓库" class="repo-link" href="https://github.com/MathiasHarrer/Doing-Meta-Analysis-in-R"><img alt="View Repository" src="/assets/reading-notes/dmar-note-01/repository.svg"/></a></p>
<p><br/></p>
</div>
<div class="section level2 unnumbered" id="how-to-use-the-guide">
<h2 data-section="how-to-use-the-guide" id="如何使用本指南">如何使用本指南<a aria-label="链接到如何使用本指南" class="anchor" href="#how-to-use-the-guide"><i class="fas fa-link"></i></a></h2>
<hr/>
<p>本教程简要介绍本指南，并说明如何将其用于您自己的<span class="term">Meta分析</span>项目。</p>
<a aria-label="在 YouTube 上观看本指南的使用教程" class="dmar-video" href="https://www.youtube.com/watch?v=i1b5c-dVfkU" rel="noopener noreferrer" target="_blank"><img alt="" loading="lazy" src="/assets/reading-notes/dmar-note-01/tutorial.jpeg"/><svg aria-hidden="true" viewbox="0 0 68 48"><rect fill="#ff0033" height="48" rx="11" width="68"></rect><path d="M28 14L46 24 28 34Z" fill="white"></path></svg></a>
<p><br/></p>
</div>
<div class="section level2 unnumbered" id="contributing">
<h2 data-section="contributing" id="参与贡献">参与编写<a aria-label="链接到参与编写" class="anchor" href="#contributing"><i class="fas fa-link"></i></a></h2>
<hr/>
<p>本指南是一个开源项目。我们特别感谢为本指南部分章节增补内容的专家。</p>
<ul>
<li>布里斯托大学的 <a href="https://twitter.com/mcguinlu"><strong>Luke A. McGuinness</strong></a> 为第 15 章《偏倚风险图》撰写了补充内容。</li>
</ul>
<p>您也想参与本指南的编写吗？欢迎给 <strong>Mathias</strong>（<a class="email" href="mailto:mathias.harrer@fau.de">mathias.harrer@fau.de</a>）发送电子邮件，说明您希望补充的内容。</p>
<p><br/></p>
</div>
<div class="section level2 unnumbered" id="citing-this-guide">
<h2 data-section="citing-this-guide" id="引用本指南">引用本指南<a aria-label="链接到引用本指南" class="anchor" href="#citing-this-guide"><i class="fas fa-link"></i></a></h2>
<hr/>
<p>我们建议按以下格式引用本指南。</p>
<div class="boxempty">
<p>
Harrer, M., Cuijpers, P., Furukawa, T.A., &amp; Ebert, D.D. (2021).
<em>Doing Meta-Analysis with R: A Hands-On Guide</em>. Boca Raton, FL
and London: Chapman &amp; Hall/CRC Press. ISBN 978-0-367-61007-4.
</p>
</div>
<p>您可以下载 <a href="https://www.protectlab.org/meta-analysis-in-r/data/citation.bib">BibTeX</a> 或 <a href="https://www.protectlab.org/meta-analysis-in-r/data/citation.ris">.ris</a> 格式的书目记录。</p>
<p><br/></p>
</div>
<div class="section level2 unnumbered" id="cite-the-packages">
<h2 data-section="cite-the-packages" id="请同时引用相关软件包">引用 R 包<a aria-label="链接到引用 R 包" class="anchor" href="#cite-the-packages"><i class="fas fa-link"></i></a></h2>
<hr/>
<p>本指南介绍并使用了多种 <em>R</em> 包。我们之所以能免费使用这些软件包，是因为世界各地的专家为开发它们投入了大量时间和精力，而他们往往并未获得报酬。如果您在自己的<span class="term">Meta分析</span>中使用了本书介绍的某些软件包，我们强烈建议您在研究报告中也引用这些软件包。</p>
<p>本指南在首次介绍每个软件包时，都会给出相应的参考文献。您也可以运行 <code>citation("package")</code> 获取推荐的引用条目。谢谢！</p>
<p><br/></p>
</div>
</div>
<nav aria-label="本页内容" data-toggle="toc" id="toc"><h2>本页内容</h2>
<ul class="nav navbar-nav" id="markdown-toc">
<li><a class="nav-link" href="#welcome" id="markdown-toc-welcome">欢迎！</a></li>
<li><a class="nav-link" href="#open-source-repository" id="markdown-toc-open-source-repository">开源仓库</a></li>
<li><a class="nav-link" href="#how-to-use-the-guide" id="markdown-toc-how-to-use-the-guide">如何使用本指南</a></li>
<li><a class="nav-link" href="#contributing" id="markdown-toc-contributing">参与编写</a></li>
<li><a class="nav-link" href="#citing-this-guide" id="markdown-toc-citing-this-guide">引用本指南</a></li>
<li><a class="nav-link" href="#cite-the-packages" id="markdown-toc-cite-the-packages">引用 R 包</a></li>
</ul>
<div class="book-extra">
<ul class="list-unstyled">
</ul>
</div>
</nav>
</div>
</article>
<script defer src="/assets/reading-notes/dmar-note-01/welcome.js"></script>
</div>
