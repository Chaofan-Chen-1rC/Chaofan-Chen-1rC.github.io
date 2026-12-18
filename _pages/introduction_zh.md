---
title: "引言"
date: 2026-04-17
permalink: /reading-notes/dmar-note-03/
tags:
  - meta-analysis
  - R
  - reading notes
  - doing-meta-analysis-in-r
layout: default
chapter: 1
description: "《使用 R 进行Meta分析：实操指南》第 1 章，非官方中文译文。介绍证据综合、Meta分析的历史与常见问题，以及文献检索、筛选与数据提取。"
---

<div id="main" class="dmar-intro" role="main" markdown="0" lang="zh-CN">
<link rel="stylesheet" href="/assets/reading-notes/dmar-note-03/introduction.css">
<div class="sidebar sticky">
{% include author-profile.html %}
<nav id="series" aria-label="本系列目录">
<details open>
<summary>本系列目录</summary>
<a class="series-title" href="/posts/2026/04/doing-meta-analysis-in-r-series/"><em>Doing Meta-Analysis in&nbsp;R</em>: A Hands-on Guide</a>
<label class="series-search" hidden><i class="fas fa-search" aria-hidden="true"></i><input type="search" aria-label="筛选本系列章节" placeholder="搜索章节"></label>
<a class="chapter" href="/reading-notes/dmar-note-01/">Welcome!</a>
<a class="chapter" href="/reading-notes/dmar-note-02/">入门</a>
<details open><summary>基本内容</summary>
<a class="chapter" href="/reading-notes/dmar-note-03/" aria-current="page">1&nbsp; 引言</a>
<a class="chapter" href="/reading-notes/dmar-note-04/">2&nbsp; 探索 R</a>
<a class="chapter" href="/reading-notes/dmar-note-05/">3&nbsp; 效应量</a>
<a class="chapter" href="/reading-notes/pooling-effect-sizes/">4&nbsp; 合并效应量</a>
<a class="chapter" href="/reading-notes/between-study-heterogeneity/">5&nbsp; 研究间异质性</a>
<a class="chapter" href="/reading-notes/forest-plots/">6&nbsp; 森林图</a>
<a class="chapter" href="/reading-notes/subgroup-analyses/">7&nbsp; 亚组分析</a>
<a class="chapter" href="/reading-notes/dmar-note-08/">8&nbsp; Meta回归</a>
<a class="chapter" href="/reading-notes/dmar-note-09/">9&nbsp; 发表偏倚</a>
</details>
<details open><summary>高级方法</summary>
<a class="chapter" href="/reading-notes/dmar-note-10/">10&nbsp; “多水平”Meta分析</a>
<a class="chapter" href="/reading-notes/dmar-note-11/">11&nbsp; 结构方程模型Meta分析</a>
<a class="chapter" href="/reading-notes/dmar-note-12/">12&nbsp; 网状Meta分析</a>
<a class="chapter" href="/notes/bayesian-meta-analysis/">13&nbsp; 贝叶斯Meta分析</a>
</details>
<details open><summary>实用工具</summary>
<a class="chapter" href="/reading-notes/dmar-note-14/">14&nbsp; 功效分析</a>
<a class="chapter" href="/reading-notes/dmar-note-15/">15&nbsp; 偏倚风险图</a>
<a class="chapter" href="/reading-notes/dmar-note-16/">16&nbsp; 报告与可重复性</a>
<a class="chapter" href="/reading-notes/dmar-note-17/">17&nbsp; 效应量计算与转换</a>
</details>
<p role="status" hidden>没有匹配的章节</p>
</details>
</nav>
</div>

<article class="dmar-page" id="intro" itemscope itemtype="https://schema.org/CreativeWork">
<div id="1-引言">
<nav class="trail" aria-label="当前位置"><a href="/posts/2026/04/doing-meta-analysis-in-r-series/#基本内容">基本内容</a> &gt; <a id="markdown-toc-1-引言" href="#intro" aria-current="page">1&nbsp; 引言</a></nav>
{% include dmar-header.html %}
</div>
<nav id="toc" aria-label="本章目录">
<details open>
<summary>本章目录</summary>
<ul id="markdown-toc">
<li><a class="nav-link" id="markdown-toc-11-什么是-meta-分析" href="#what-are-mas"><span>1.1</span> 什么是Meta分析？</a></li>
<li><a class="nav-link" id="markdown-toc-12-极度荒唐的练习一个历史轶事" href="#history"><span>1.2</span> “荒谬至极的练习”：<wbr>一则历史轶事</a></li>
<li><a class="nav-link" id="markdown-toc-13-苹果和橘子快速浏览-meta-分析的常见陷阱" href="#pitfalls"><span>1.3</span> 苹果与橙子：Meta分析的常见陷阱</a>
<ul>
<li><a class="nav-link" id="markdown-toc-131-苹果和橘子问题" href="#the-apples-and-oranges-problem"><span>1.3.1</span> “苹果与橙子”问题</a></li>
<li><a class="nav-link" id="markdown-toc-132-垃圾进垃圾出问题" href="#the-garbage-in-garbage-out-problem"><span>1.3.2</span> “垃圾进，垃圾出”问题</a></li>
<li><a class="nav-link" id="markdown-toc-133-文件抽屉问题" href="#the-file-drawer-problem"><span>1.3.3</span> “文件抽屉”问题</a></li>
<li><a class="nav-link" id="markdown-toc-134-研究者议程问题" href="#the-researcher-agenda-problem"><span>1.3.4</span> “研究者议程”问题</a></li>
</ul></li>
<li><a class="nav-link" id="markdown-toc-14-问题界定研究检索与编码" href="#spec-search-coding"><span>1.4</span> 问题界定、研究检索与编码</a>
<ul>
<li><a class="nav-link" id="markdown-toc-141-界定研究问题" href="#research-question"><span>1.4.1</span> 界定研究问题</a></li>
<li><a class="nav-link" id="markdown-toc-142-分析计划与预注册" href="#analysis-plan"><span>1.4.2</span> 分析计划与预注册</a></li>
<li><a class="nav-link" id="markdown-toc-143-研究检索" href="#study-search"><span>1.4.3</span> 研究检索</a></li>
<li><a class="nav-link" id="markdown-toc-144-研究筛选" href="#study-selection"><span>1.4.4</span> 研究筛选</a></li>
<li><a class="nav-link" id="markdown-toc-145-数据提取与编码" href="#data-extraction"><span>1.4.5</span> 数据提取与编码</a></li>
</ul></li>
<li><a class="nav-link" id="markdown-toc-15-问答" href="#questions-answers"><span>1.5</span> 问答</a></li>
<li><a class="nav-link" id="markdown-toc-16-小结" href="#summary"><span>1.6</span> 小结</a></li>
<li><a class="nav-link" href="#footnotes">脚注</a></li>
</ul>
<a class="source" href="https://github.com/chaofan-chen-1rc/chaofan-chen-1rc.github.io/blob/master/_pages/introduction_zh.md"><i class="fab fa-github" aria-hidden="true"></i> 查看本页源码</a>
</details>
</nav>

<div class="chapter-body" itemprop="text">
<figure><img src="/assets/reading-notes/dmar-note-03/balloon.jpg" width="3342" height="1338" alt="蓝天下的两只彩色热气球" fetchpriority="high"></figure>
<p>人们通常认为，科学是一个不断积累的过程。每一代研究者都在前人积累的证据基础上继续探索。用 Isaac Newton 的名言来说，想看得更远，可以站在“巨人的肩膀上”。科学之所以令许多人着迷，<strong>正是因为</strong>它不断进步，既加深了我们对世界的认识，也帮助我们作出更好的决策。</p>
<p>至少从数量上看，这种看法或许不无道理。纵观历史，我们从未像今天这样，能够通过已发表的研究论文接触到如此海量的证据。世界各地每天产出的研究成果，数据量达数拍字节（PB）。仅在生物医学领域，每年发表的同行评议论文就超过一百万篇（<a href="https://doing-meta.guide/references#ref-bjork2008global" role="doc-biblioref">Björk, Roos, and Lauri, 2008</a>）。</p>
<p>已发表研究成果的数量也几乎呈指数增长。<a href="https://pubmed.ncbi.nlm.nih.gov/"><strong>PubMed</strong></a> 是全球规模最大的文献数据库之一。按发表年份统计的论文收录量就很好地说明了这一趋势。直到 20 世纪中叶，每年被收录的论文仅有数百篇。此后几十年，这一数字大幅上升；自 21 世纪初以来，更是急剧攀升（见图 <a href="#fig-pubmed">1.1</a>）。</p>
<figure id="fig-pubmed"><a href="/assets/reading-notes/dmar-note-03/pubmed.png"><img src="/assets/reading-notes/dmar-note-03/pubmed.png" width="432" height="288" alt="按年份统计的 PubMed 收录量。20 世纪中叶后快速增长，到 2019 年约为 139 万篇。" loading="lazy"></a><figcaption>图 1.1　PubMed 每年收录的论文数（1781–2019 年）</figcaption></figure>
<p>原则上，这一发展应当让我们对科学的前景充满期待。如果科学具有累积性，那么发表的研究越多，证据也就越多。由此，我们理应能够建立更有力的理论，并破除过去的谬误。</p>
<p>然而，事情并没有这么简单。斯坦福大学的 John Ioannidis 在一篇极具影响力的论文中，对“科学会自动累积并不断改进”这一观念提出了批评。文章的标题很贴切，叫作《科学为何未必能够自我纠正》（<em>Why Science Is Not Necessarily Self-Correcting</em>，<a href="https://doing-meta.guide/references#ref-ioannidis2012science" role="doc-biblioref">Ioannidis, 2012</a>）。他指出，在某些研究领域，围绕特定主题或理论可能会产生海量成果，但其中的根本性谬误却始终无人质疑，反而不断延续。</p>
<p>早在 20 世纪 70 年代，杰出的心理学家 Paul Meehl 就观察到，在某些研究学科中，理论与时尚潮流颇为相似。Meehl 认为，许多理论既没有得到持续改进，也没有被证伪，只是随着人们逐渐失去兴趣而“淡出”（<a href="https://doing-meta.guide/references#ref-meehl1978theoretical" role="doc-biblioref">Meehl, 1978</a>）。</p>
<p>我们不得不承认，任由科学自行发展，并不能保证我们走向最理想的世界。如今每天产生的研究发现数量前所未有，因此，<strong>从整体上</strong>审视并批判性评价证据体系就显得愈发重要。只要我们承认Meta分析本身也有局限和偏倚，它就能为实现这一目标提供极大帮助。</p>

<h2 id="what-are-mas"><span id="11-什么是-meta-分析">1.1</span> 什么是Meta分析？<a class="anchor" href="#what-are-mas" aria-label="链接到 1.1" title="链接到本节"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>Meta分析的奠基者之一 Gene V. Glass 将其称为“对分析的分析”（<a href="https://doing-meta.guide/references#ref-glass1976primary" role="doc-biblioref">Glass, 1976</a>）。这个简短的定义已经点明了Meta分析的一个重要特征。常规研究可以把个人、标本、国家或物体作为分析单位。在Meta分析中，<strong>原始研究</strong>本身成为分析的基本单位。</p>
<p>Meta分析旨在合并、概括并解释与某个明确定义的研究领域或研究问题有关的全部可得证据（<a href="https://doing-meta.guide/references#ref-lipsey2001practical" role="doc-biblioref">Lipsey and Wilson, 2001，第 1 章</a>）。不过，这只是实现证据综合的一种方法。综合多项研究的证据至少有三种不同方式（<a href="https://doing-meta.guide/references#ref-cuijpers2016meta" role="doc-biblioref">Pim Cuijpers, 2016</a>）。</p>
<ul>
<li><strong>传统综述/叙述性综述</strong>。直到 20 世纪 80 年代，<strong>叙述性综述</strong>仍是概括一个研究领域最常见的方式。这类综述通常由该领域的专家和权威撰写。叙述性综述并没有严格规定应当如何选择研究、如何界定综述范围，也没有固定规则说明应当如何根据所评阅的证据得出结论。总体而言，这可能造成偏向作者观点的偏倚。尽管如此，如果叙述性综述能够保持平衡，它仍能帮助读者了解某一领域有哪些重要的研究问题，以及现有证据如何。</li>
<li><strong>系统综述</strong>。系统综述尝试按照明确定义且透明的规则来概括证据。在系统综述中，研究问题会预先确定，并采用明确、可重复的方法选择和评阅研究。系统综述力求涵盖<strong>全部</strong>可得证据，还会依据预先规定的标准评价证据的有效性，并以系统方式综合各项结果。</li>
<li><strong>Meta分析</strong>。大多数Meta分析可以视为一种更进一步的系统综述。Meta分析的范围会预先明确界定，原始研究也以系统且可重复的方式加以选择，并依据明确标准评价证据的有效性。因此，研究常被称为“系统综述<strong>与</strong>Meta分析”。不过，Meta分析有一个独特之处：它旨在以<strong>定量</strong>方式合并既往研究的结果。Meta分析的目标是用一个数值估计来概括所纳入研究报告的定量结果。例如，Meta分析可以<strong>综合所有研究的结果</strong>，估计某种药物的效应、某种疾病的患病率，或两种属性之间的相关性<sup><a id="fnref1" href="#fn1" role="doc-noteref" aria-label="脚注 1">1</a></sup>。因此，它只能用于报告定量结果的研究。与系统综述相比，Meta分析通常必须更严格地限定所综合的证据类型。开展Meta分析时，通常要求各项研究采用相同类型的设计和测量方法，或实施相同的干预。有时两方面都要一致（见第 <a href="#pitfalls">1.3</a> 节）。</li>
</ul>
<aside id="个体参与者数据ipdmeta-分析"><p><strong>个体参与者数据（IPD）Meta分析</strong></p>
<p>根据所采用的定义，证据综合还可以有第四种方法，即<strong>个体参与者数据（Individual Participant Data，IPD）Meta分析</strong>（<a href="https://doing-meta.guide/references#ref-riley2010meta" role="doc-biblioref">Richard D. Riley, Lambert, and Abo-Zaid, 2010</a>；<a href="https://doing-meta.guide/references#ref-riley2021individual" role="doc-biblioref">Richard D. Riley, Tierney, and Stewart, 2021</a>）。传统Meta分析以已发表文献中的研究<strong>汇总</strong>结果为基础（如均值与标准差或比例）；IPD Meta分析则收集所有研究的<strong>原始</strong>数据，并将其合并为一个大型数据集。</p>
<p>IPD Meta分析具有多项优势。例如，研究者可以对缺失数据进行插补，并对所有研究采用完全一致的统计方法。此外，它也更便于探索影响目标结局的变量。在传统Meta分析中，只有所谓的<strong>研究层面</strong>变量（如发表年份或研究所用人群）可用于此类探索。然而，可能对结果产生重要调节作用的往往是<strong>参与者层面</strong>的信息（如个体的年龄或性别）。这类变量只有通过 IPD Meta分析才能加以探索。</p>
<p>IPD Meta分析是一种相对较新的方法，目前开展的绝大多数Meta分析仍是“传统”Meta分析。这也是本指南不介绍 IPD Meta分析方法的原因之一。</p>
<p>其实，IPD Meta分析更具优势。遗憾的是，直到不久前，大多数学科仍很少有研究公开全部数据。从已发表的研究报告中提取汇总结果相对容易，但要取得所有相关研究的原始数据则困难得多。例如，生物医学领域的一项调查发现，即使同时纳入个体参与者数据和汇总数据，研究者也只能从约 64% 的合格研究中取得 IPD（<a href="https://doing-meta.guide/references#ref-riley2007evidence" role="doc-biblioref">Richard D. Riley, Simmonds, and Look, 2007</a>）。一项较新的综述发现，IPD Meta分析纳入的研究数中位数为 11 项，其中能取得个体参与者数据的研究数中位数仅为 7 项（<a href="https://doing-meta.guide/references#ref-wang2021methodological" role="doc-biblioref">Wang et al., 2021</a>）。</p>
</aside>

<h2 id="history"><span id="12-极度荒唐的练习一个历史轶事">1.2</span> “荒谬至极的练习”：一则历史轶事<a class="anchor" href="#history" aria-label="链接到 1.2" title="链接到本节"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>Meta分析并非由某一个人独自发明，而是众多奠基者共同推动的成果（<a href="https://doing-meta.guide/references#ref-o2007historical" role="doc-biblioref">O’Rourke, 2007</a>）。最早尝试以统计方法汇总彼此独立但相似的研究效应，可以追溯到约 100 年前，并与史上两位最重要的统计学家 Karl Pearson 和 Ronald A. Fisher 有关。</p>
<p>20 世纪初，Pearson 合并了大英帝国各地有关伤寒疫苗接种效果的研究发现，以计算合并估计（<a href="https://doing-meta.guide/references#ref-shannon2016statistical" role="doc-biblioref">Shannon, 2016</a>）。Fisher 在 1935 年出版的实验设计奠基性著作中，介绍了分析农业研究中多项研究数据的方法，并已认识到研究结果可能随地点和时间而异这一问题（<a href="https://doing-meta.guide/references#ref-fisher19351he" role="doc-biblioref">R. A. Fisher, 1935</a>；<a href="https://doing-meta.guide/references#ref-o2007historical" role="doc-biblioref">O’Rourke, 2007</a>）。</p>
<p>“Meta分析”这个名称的由来，以及这种方法最初如何受到广泛关注，都可以追溯到 20 世纪中叶的一场学术争论。1952 年，英国著名心理学家 Hans Jürgen Eysenck（图 <a href="#fig-eysenck">1.2</a>）发表文章，声称心理治疗（当时主要指弗洛伊德精神分析）无效。他认为，即使患者在治疗期间有所好转，也是因为与治疗无关的因素本来就会使其状况改善。Eysenck 甚至声称，心理治疗往往还会妨碍患者康复。</p>
<p>心理治疗的声誉因此遭受重创，直到 20 世纪 70 年代末才得以恢复。在此期间，Gene V. Glass 开发了一项称为“Meta分析”的技术，可以跨研究合并<strong>标准化均数差</strong><sup><a id="fnref2" href="#fn2" role="doc-noteref" aria-label="脚注 2">2</a></sup>。这一技术首次得到大规模应用，是在 Mary L. Smith 与 Glass 本人共同发表于 <strong>American Psychologist</strong> 的一篇论文中（<a href="https://doing-meta.guide/references#ref-smith1977meta" role="doc-biblioref">Smith and Glass, 1977</a>）。该项大型研究以Meta分析合并了 375 项研究、4000 余名参与者的结果。</p>
<p>该研究发现，心理治疗的合并效应为 0.68，可视为相当大的效应。Glass 的工作影响深远，因为它提供了定量证据，表明 Eysenck 的判定是错误的。然而，Eysenck 本人并未被说服，反而把这项Meta分析称为“对学术的背弃”和“一场荒谬至极的练习”（an exercise in mega-silliness，<a href="https://doing-meta.guide/references#ref-eysenck1978exercise" role="doc-biblioref">Eysenck, 1978</a>）。</p>
<figure id="fig-eysenck"><a href="/assets/reading-notes/dmar-note-03/eysenck.jpg"><img src="/assets/reading-notes/dmar-note-03/eysenck.jpg" width="744" height="991" alt="Hans Jürgen Eysenck 肖像" loading="lazy"></a><figcaption>图 1.2　Hans Jürgen Eysenck</figcaption></figure>
<p>如今我们知道，Smith 和 Glass 的研究没有控制纳入研究中的偏倚，因而可能高估了心理治疗的效应（<a href="https://doing-meta.guide/references#ref-cuijpers2019eysenck" role="doc-biblioref">P. Cuijpers, Karyotaki, et al., 2019</a>）。不过，其核心发现——某些心理治疗确实有效——在随后几十年中得到了无数其他Meta分析的证实。Eysenck 的尖锐回应并未阻止Meta分析迅速成为多个研究领域的常用方法。人们把这一时期形象地称为“Meta分析大爆炸”（<a href="https://doing-meta.guide/references#ref-shadish2015meta" role="doc-biblioref">Shadish and Lecy, 2015</a>）。</p>
<p>大约在 Glass 开发其Meta分析方法的同时，Hunter 和 Schmidt 也开始创建自己的Meta分析技术，重点校正测量伪差（<a href="https://doing-meta.guide/references#ref-schmidt1977development" role="doc-biblioref">Schmidt and Hunter, 1977</a>；<a href="https://doing-meta.guide/references#ref-hunter2004methods" role="doc-biblioref">Hunter and Schmidt, 2004</a>）。在 Peter Elwood、Archie Cochrane 等人的开创性工作推动下，Meta分析也进入了医学领域。他们通过Meta分析发现，阿司匹林对预防心肌梗死复发的效应虽小，却具有统计学和临床意义（<a href="https://doing-meta.guide/references#ref-peto1980aspirin" role="doc-biblioref">Peto and Parish, 1980</a>；<a href="https://doing-meta.guide/references#ref-elwood2006first" role="doc-biblioref">Elwood, 2006</a>；<a href="https://doing-meta.guide/references#ref-o2007historical" role="doc-biblioref">O’Rourke, 2007</a>）。</p>
<p>20 世纪 80 年代中期，Rebecca DerSimonian 和 Nan Laird 提出了一种计算随机效应Meta分析的方法（见第 <a href="/reading-notes/pooling-effect-sizes/#random-effects">4.1.2</a> 节），并沿用至今（<a href="https://doing-meta.guide/references#ref-dersimonian1986meta" role="doc-biblioref">DerSimonian and Laird, 1986</a>）。过去四十年间，无数其他创新进一步提升了Meta分析方法的适用性、稳健性与灵活性。</p>
<aside id="cochrane-与-campbell-collaboration"><p><strong>Cochrane 与 Campbell 协作组织</strong></p>
<p><a href="https://www.cochrane.org/"><strong>Cochrane 协作组织</strong></a>（简称 <strong>Cochrane</strong>）成立于 1993 年，以 Archie Cochrane 命名，在应用Meta分析的发展中发挥了关键作用。Cochrane 是由研究者、专业人员、患者和其他利益相关者组成的国际网络。成员们“共同努力，提供可信、易获取，且不受商业赞助及其他利益冲突影响的健康信息”。</p>
<p>Cochrane 采用严格标准综合生物医学领域的证据。该机构总部位于伦敦，并在世界多个国家设有分支机构。</p>
<p>Cochrane 协作组织发布并定期更新 <a href="https://training.cochrane.org/handbook"><strong>《干预措施系统综述手册》（Handbook for Systematic Reviews of Interventions）</strong></a>（<a href="https://doing-meta.guide/references#ref-higgins2019cochrane" role="doc-biblioref">Julian Higgins et al., 2019</a>）以及 <a href="https://methods.cochrane.org/bias/resources/rob-2-revised-cochrane-risk-bias-tool-randomized-trials"><strong>Cochrane 偏倚风险工具（Cochrane Risk of Bias Tool）</strong></a>（<a href="https://doing-meta.guide/references#ref-sterni2019rob" role="doc-biblioref">Sterne et al., 2019</a>）。两者都被广泛视为系统综述和Meta分析各项技术细节的标准参考资料（见第 <a href="#spec-search-coding">1.4</a> 节）。</p>
<p>与 Cochrane 类似的机构还有总部位于奥斯陆的 <a href="https://campbellcollaboration.org/"><strong>Campbell 协作组织</strong></a>，其重点主要是社会科学研究。</p>
</aside>

<h2 id="pitfalls"><span id="13-苹果和橘子快速浏览-meta-分析的常见陷阱">1.3</span> 苹果与橙子：Meta分析的常见陷阱<a class="anchor" href="#pitfalls" aria-label="链接到 1.3" title="链接到本节"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>过去几十年间，Meta分析已成为普遍认可的研究工具，但这也带来了相应代价。开展高质量原始研究往往成本高昂，而且可能需要多年才能最终分析结果。相比之下，Meta分析无需投入过多资源，也能在相对较短的时间内完成。尽管如此，Meta分析往往影响较大，也经常得到引用（<a href="https://doing-meta.guide/references#ref-patsopoulos2005relative" role="doc-biblioref">Patsopoulos, Analatos, and Ioannidis, 2005</a>）。</p>
<p>这意味着科学期刊往往很愿意发表Meta分析，即便其质量或科学价值可能有限。遗憾的是，这自然会激励研究者大量产出Meta分析，有时反而把科学层面的考量置于次要位置。</p>
<p>Ioannidis（<a href="https://doing-meta.guide/references#ref-ioannidis2016mass" role="doc-biblioref">2016</a>）批评指出，每年都会产生大量重复且具有误导性的Meta分析。对于某些“热门”主题，近期Meta分析甚至超过 20 项。有些Meta分析还可能严重受到企业利益的影响，药物治疗研究便是一个例子（<a href="https://doing-meta.guide/references#ref-ebrahim2016meta" role="doc-biblioref">Ebrahim et al., 2016</a>；<a href="https://doing-meta.guide/references#ref-kirsch2002emperor" role="doc-biblioref">Kirsch et al., 2002</a>）。如前所述，可重复性是良好科学研究的标志。然而在现实中，由于重要信息没有得到报告，许多Meta分析的可重复性往往十分有限（<a href="https://doing-meta.guide/references#ref-lakens2017examining" role="doc-biblioref">Lakens et al., 2017</a>）。</p>
<p>另一个常见问题是，针对相同或重叠主题的不同Meta分析会得出不同结论。例如，心理治疗研究一直在争论各种心理治疗能否取得相当的疗效；支持不同结论的综述都已发表了不计其数（<a href="https://doing-meta.guide/references#ref-wampold2013great" role="doc-biblioref">Wampold, 2013</a>；<a href="https://doing-meta.guide/references#ref-cuijpers2019role" role="doc-biblioref">Pim Cuijpers, Reijnders, and Huibers, 2019</a>）。</p>
<p>其中一些问题可能与科学进程的系统性缺陷有关，另一些则源于Meta分析本身的不足。因此，我们将带领读者快速了解Meta分析中常见的陷阱（<a href="https://doing-meta.guide/references#ref-borenstein2011introduction" role="doc-biblioref">Borenstein et al., 2011，第 40 章</a>；<a href="https://doing-meta.guide/references#ref-greco2013meta" role="doc-biblioref">Greco et al., 2013</a>；<a href="https://doing-meta.guide/references#ref-sharpe1997apples" role="doc-biblioref">Sharpe, 1997</a>）。</p>

<h3 id="the-apples-and-oranges-problem"><span id="131-苹果和橘子问题">1.3.1</span> “苹果与橙子”问题<a class="anchor" href="#the-apples-and-oranges-problem" aria-label="链接到 1.3.1" title="链接到本节"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>有人可能认为，Meta分析无异于把苹果和橙子合在一起。即便采用最严格的纳入标准，Meta分析中的研究也不可能完全相同。纳入的样本、干预实施方式、研究设计或研究所用测量类型之间，总会存在或大或小的差异。</p>
<p>这可能带来问题。Meta分析需要计算一个代表所有研究结果的数值估计。从统计学角度看，这样的估计总能计算出来；但如果各项研究并不具备回答特定研究问题所需的共同属性，这个估计就会失去意义。</p>
<p>设想这样一个确实荒谬的情形。一位研究者决定在同一项Meta分析中，既汇总工作满意度对工作绩效影响的研究，也汇总药物对糖尿病患者 HbA<sub>1c</sub> 值影响的全部可得证据。无论对组织心理学家还是糖尿病学家，这样的结果都毫无意义。</p>
<p>再设想，这位倒霉的Meta分析研究者试图汲取先前的教训，却矫枉过正：他开展的Meta分析只纳入 1990 年至 1999 年发表的研究，而且研究对象必须是 60 多岁、有中度抑郁症状的加拿大男性，每天服用 40 mg 氟西汀（fluoxetine），疗程恰好六周。他或许会自豪地向一位精神科医生报告研究的阳性结果，但医生可能只会问：“如果我的患者 45 岁，而且是法国人，我该怎么办？”</p>
<p>这两个例子说明，做Meta分析时需要判断哪些研究适合放在一起。Meta分析可用于回答超越单项研究具体特征、具有现实意义的研究问题（<a href="https://doing-meta.guide/references#ref-borenstein2011introduction" role="doc-biblioref">Borenstein et al., 2011，第 40 章</a>）。因此，Meta分析的范围和具体程度应当取决于它要回答的研究问题，而这个问题本身应具有实践意义（见第 <a href="#spec-search-coding">1.4</a> 节）。</p>
<p>例如，如果我们关心某类培训项目在不同年龄组、文化区域和环境中是否都有效，那么不限制研究人群及来源国完全合理。不过，此时或许应对研究所评价的培训项目作出更严格的限定，只纳入培训时长达到一定要求或内容主题相近的研究。</p>
<p>这类Meta分析不仅能估计培训的合并效应，还能判断该效应在研究之间是否有<strong>差异</strong>，并量化差异的大小。Meta分析能够容纳这类<strong>异质性</strong>，并对其作出有意义的解释。第 <a href="/reading-notes/between-study-heterogeneity/">5</a> 章将进一步讨论这一重要概念。</p>
<p>总之，把“苹果与橙子”放在一起是否合适，很大程度上取决于Meta分析试图回答什么问题。如果能够把研究间变异恰当地纳入Meta分析的目标与问题界定之中，这种变异往往并无不妥，甚至可能带来启发。</p>

<h3 id="the-garbage-in-garbage-out-problem"><span id="132-垃圾进垃圾出问题">1.3.2</span> “垃圾进，垃圾出”问题<a class="anchor" href="#the-garbage-in-garbage-out-problem" aria-label="链接到 1.3.2" title="链接到本节"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>Meta分析所产生证据的质量，在很大程度上取决于其所汇总研究的质量。如果纳入研究报告的结果存在偏倚，甚至完全错误，Meta分析的结果也会同样有缺陷。这就是所谓的“垃圾进，垃圾出”问题。通过评价纳入研究的质量或<strong>偏倚风险</strong>（见第 <a href="#spec-search-coding">1.4</a> 节和第 <a href="/reading-notes/dmar-note-15/">15</a> 章），可以在一定程度上减轻这一问题。</p>
<p>然而，如果许多乃至大多数结果质量欠佳且很可能存在偏倚，即使最严谨的Meta分析也无法弥补。此时通常只能得出一个结论：所综述的主题尚无可信证据，未来还需要开展更多高质量研究。尽管这一结果颇令人失望，却仍能提供信息，并为未来研究指明方向。</p>

<h3 id="the-file-drawer-problem"><span id="133-文件抽屉问题">1.3.3</span> “文件抽屉”问题<a class="anchor" href="#the-file-drawer-problem" aria-label="链接到 1.3.3" title="链接到本节"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>有些与研究问题相关的结果从未发表，因而也未能纳入Meta分析。这就是“文件抽屉”问题。无法在Meta分析中整合全部证据固然不理想；但如果我们能够有把握地认为，研究发现只是在已发表文献中随机缺失，那么这种情况至少尚可容忍。</p>
<p>遗憾的是，事实并非如此。阳性发现和“创新性”发现往往更受关注。未能重复出原有发现的研究，以及结果为阴性或尚无定论的研究，受到的关注则要少得多。与此一致，研究显示，过去几十年间，许多学科发表的阴性发现越来越少，社会科学和生物医学领域尤其如此（<a href="https://doing-meta.guide/references#ref-fanelli2012negative" role="doc-biblioref">Fanelli, 2012</a>）。</p>
<p>我们有充分理由相信，结果阴性或“令人失望”的研究在已发表文献中所占的比例系统性偏低，即存在所谓的<strong>发表偏倚</strong>。在Meta分析中，这种偏倚的确切性质和程度充其量只能算是“已知的未知”。</p>
<p>不过，有些方法可以尽量减小发表偏倚。其中一种涉及研究的检索与筛选方式（见第 <a href="#spec-search-coding">1.4</a> 节）；其他方法则尝试用统计技术评估Meta分析中是否存在发表偏倚，并估计其影响大小。第 <a href="/reading-notes/dmar-note-09/">9</a> 章将介绍其中几种方法。</p>

<h3 id="the-researcher-agenda-problem"><span id="134-研究者议程问题">1.3.4</span> “研究者议程”问题<a class="anchor" href="#the-researcher-agenda-problem" aria-label="链接到 1.3.4" title="链接到本节"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>在界定Meta分析范围、检索和筛选研究，并最终合并结局指标时，研究者必须作出无数选择。Meta分析存在许多“研究者自由度”（<a href="https://doing-meta.guide/references#ref-wicherts2016degrees" role="doc-biblioref">Wicherts et al., 2016</a>），为决策留下了很大空间；这些决策有时可能相当任意，有时则源于未披露的个人偏好。</p>
<p>当研究者有意或无意地受个人目标驱动时，Meta分析研究者在<strong>操作方式</strong>上的自由便会格外成问题。Meta分析通常由应用研究者开展，而对所综述主题拥有丰富的专业知识是一把双刃剑。一方面，这有助于提出并回答特定领域中有意义的研究问题。</p>
<p>另一方面，这些专家也深度投入于自己正在考察的研究领域。这意味着，许多Meta分析研究者可能对某些主题持有强烈看法，并可能有意或无意地使结果朝着符合其信念的方向偏移。</p>
<p>有证据表明，即使面对同一个数据集，经验丰富且出于善意的分析者也可能得出截然不同的结论（<a href="https://doing-meta.guide/references#ref-silberzahn2018many" role="doc-biblioref">Silberzahn et al., 2018</a>）。在干预研究中，这个问题可能更加严重：有些Meta分析研究者曾参与开发所研究的干预类型，因而具有很强的<strong>研究者忠诚度</strong>。这类研究者自然可能更倾向于对Meta分析结果作出比证据本身更积极的解释。</p>
<p>减少“研究者议程”问题的一种方法是进行预注册，并在开始收集Meta分析数据<strong>之前</strong>公开详细的分析计划（见第 <a href="#spec-search-coding">1.4</a> 节和第 <a href="/reading-notes/dmar-note-16/#pre-registration">16.3.5</a> 节）。</p>

<h2 id="spec-search-coding"><span id="14-问题界定研究检索与编码">1.4</span> 问题界定、研究检索与编码<a class="anchor" href="#spec-search-coding" aria-label="链接到 1.4" title="链接到本节"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>上一节讨论了Meta分析的常见问题与局限。其中许多问题，例如“苹果与橙子”问题、“文件抽屉”问题和“研究者议程”问题，每位Meta分析研究者都能够、也应当设法解决。</p>
<p>这些工作早在首次计算结果之前就已开始。没有数据就无法开展Meta分析，而数据必然要有来源。我们首先要明确计划开展的Meta分析所对应的<strong>研究问题</strong>和<strong>资格标准</strong>，检索研究并筛选出相关研究，提取计算所需的数据，再对日后要报告的重要信息进行编码。</p>
<p>上述每一步都有若干可以或应当遵循的规则、标准和建议，它们有助于我们开展高质量Meta分析。高质量Meta分析应全面纳入所有合适的证据，对所研究主题不偏不倚，并根据结果得出有效、有依据且具有实践意义的结论。</p>
<p>然而，即便“遵循所有规则”，在实践中也未必总能明确哪一项具体决策最有利于实现这些目标。其他人可能不赞同你的某些做法。这很正常，通常也无妨，只要你的方法学决策既<strong>透明</strong>又<strong>可重复</strong>即可（<a href="https://doing-meta.guide/references#ref-pigott2020methodological" role="doc-biblioref">Pigott and Polanin, 2020</a>）。</p>
<p>本节将按照时间顺序介绍首次计算之前需要完成的几项重要基础工作。本节虽然篇幅有限，实际收集数据却可能相当耗时。根据我们的经验，统计分析最多只占一项Meta分析总用时的 15%，远少于此前各项工作的用时。不过，明确研究问题、系统检索研究并可靠地编码提取数据至关重要；这些工作构成了每一项优秀Meta分析的基础。</p>

<h3 id="research-question"><span id="141-界定研究问题">1.4.1</span> 界定研究问题<a class="anchor" href="#research-question" aria-label="链接到 1.4.1" title="链接到本节"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>设计研究时，首先要明确研究问题，Meta分析也不例外。要提出一个好的研究问题，不妨先把它视为一种<strong>问题界定</strong>。要做到切题且具有影响力，Meta分析应当解决一个问题；而要识别这类问题，就必须具备一定的领域知识。</p>
<p>因此，要为Meta分析找到一个好的研究问题，可以选择自己具备一定背景知识的研究领域，并先问自己几个基本问题。当前这个领域中有哪些重要问题？对某些主题的现有认识是否存在空白？是否还有尚无定论的公开争议？思考预期的目标受众也会有所帮助：哪些问题与其他研究者有关？其他群体——例如医疗卫生专业人员、政府机构、学校或人力资源部门——可能面临哪些问题？</p>
<p>Meta分析依赖既往研究。因此，一旦大致确定研究问题的方向，就应查看现有文献。这个主题是否已有原始研究？它们如何处理该问题？采用了哪些方法和结局指标？论文的背景和讨论部分提到了哪些局限？既往综述和Meta分析是否考察过该主题，又留下了哪些未决问题？</p>
<p>Cummings 及其同事（<a href="https://doing-meta.guide/references#ref-cummings2013conceiving" role="doc-biblioref">2013</a>）提出了若干可用于界定Meta分析所要处理问题的标准，即 FINER 框架。该框架认为，研究问题应当<strong>可行（Feasible）</strong>、<strong>有趣（Interesting）</strong>、<strong>新颖（Novel）</strong>、<strong>合乎伦理（Ethical）</strong>且<strong>具有相关性（Relevant）</strong>。</p>
<p>逐一思考这些问题，应当有助于明确你希望通过Meta分析实现什么目标。你也可能由此发现，Meta分析<strong>并不</strong>适合自己的问题。例如，可能根本没有相关研究考察过该主题；也可能现有文献中已有近期发表的高质量Meta分析，已经充分处理了这一问题。</p>
<p>不过，如果你认为这个问题与一个或多个群体有关，既往研究已提供了与之相关的数据，而既有综述和Meta分析尚未充分或妥善处理它，那么就可以进一步将其转化为一个<strong>研究问题</strong>。</p>
<p>下面举例说明如何完成这一过程。有证据表明，医学研究中存在性别偏倚（<a href="https://doing-meta.guide/references#ref-hamberg2008gender" role="doc-biblioref">Hamberg, 2008</a>；<a href="https://doing-meta.guide/references#ref-nielsen2017one" role="doc-biblioref">Nielsen et al., 2017</a>）。尤其在早期几十年，许多临床试验只纳入或主要纳入男性参与者，却直接假定结果同样适用于女性。这很可能使女性在某些疾病（如心脏疾病）方面的健康结局更差（<a href="https://doing-meta.guide/references#ref-kim2009status" role="doc-biblioref">Kim and Menon, 2009</a>；<a href="https://doing-meta.guide/references#ref-mosca2013fifteen" role="doc-biblioref">Mosca et al., 2013</a>）<sup><a id="fnref3" href="#fn3" role="doc-noteref" aria-label="脚注 3">3</a></sup>。</p>
<p>假设你是一名医学研究者。你听说一种常用药物 <strong>Chauvicepine</strong> 可能会给女性带来严重不良反应，而这一点一直未得到充分认识。你判断，如果传闻属实，这将是一个高度重要的问题，因为它意味着许多女性正在使用一种对她们而言可能并不安全的药物。</p>
<p>查阅文献后发现，关于 Chauvicepine 的研究大多是随机安慰剂对照试验。早期此类试验的研究人群全部或主要由男性组成。不过，你也找到了一些较新的试验，其性别构成更为均衡。其中许多试验甚至按性别分别报告了试验期间发生不良反应的次数。你还在一本医学期刊上读到一篇新近发表的评论。撰文的医生提到，她所在诊所的许多女性在使用这种药物时出现了不良反应。</p>
<p>基于这些信息，你认为通过Meta分析处理这个问题可能很有意义。因此，你把刚刚发现的问题转化为一个研究问题：“随机安慰剂对照试验的证据是否表明，与安慰剂相比，Chauvicepine 会使女性发生不良反应的次数显著增加？”</p>
<p>初步表述研究问题只是第一步。接下来还要把它转化为具体的<strong>资格标准</strong>。这些标准将决定哪些研究可以纳入Meta分析、哪些不能纳入，因此极为重要，必须做到完全透明且可重复。</p>
<p>明确资格标准时，可以先采用 PICO 框架（<a href="https://doing-meta.guide/references#ref-mattos2015systematic" role="doc-biblioref">Mattos and Ruellas, 2015</a>）。该框架主要面向干预研究，但对其他类型的研究问题也有帮助。PICO 四个字母分别代表<strong>人群（Population）</strong>、<strong>干预（Intervention）</strong>、<strong>对照组或比较（Control group or comparison）</strong>和<strong>结局（Outcome）</strong>：</p>
<ul>
<li><strong>人群（Population）</strong>：研究必须纳入哪类人或研究对象才符合资格？同样，请记住，应尽可能精确地回答这个问题，并考虑每一种定义会带来什么影响。如果只想纳入以青年人为对象的研究，那么“青年人”具体指什么？是否意味着只纳入 18 至 30 岁的人？仅凭已发表论文是否容易确定这一点？还是说，只要参与者招募自青年人通常出入的场所即可，例如大学或 <strong>Cardi B</strong> 的演唱会？如果只想纳入某种特定疾病患者的研究，该疾病应如何诊断？必须由受过训练的医疗卫生专业人员诊断，还是自评问卷就足够？FINER 框架中的 F 和 R 可以帮助回答许多这类问题：对已发表研究施加这种限制是否可行？这种区分是否具有相关性？</li>
<li><strong>干预（Intervention）</strong>：研究必须考察哪类干预（或者<strong>暴露</strong>）？如果希望研究某项干预的效应，就必须非常明确地规定哪些治疗类型符合资格。干预时长应为多少？可以由谁实施？必须包含哪些内容？如果关注的并非干预，那么应当如何操作化<strong>自变量</strong>？是否必须使用特定工具进行测量？例如，研究工作满意度时，各项研究应当如何操作化这一构念？</li>
<li><strong>对照组（Control group）</strong>或<strong>比较（comparison）</strong>：研究结果与什么进行比较？是接受注意力安慰剂或药物安慰剂的对照组？等待名单？另一种治疗？还是什么都不接受？也有可能完全没有比较组或对照组，例如，你可能想了解各项研究对某种疾病患病率的估计，或某物种在不同栖息地的个体数量。</li>
<li><strong>结局（Outcome）</strong>：研究必须测量哪类结局或因变量？又必须<strong>如何</strong>测量该变量？是问卷得分的均值和标准差，还是死亡或患病的患者人数？应在何时测量结局？无论疗程多长，只需在治疗结束后测量，还是要在一至两年后测量？</li>
</ul>
<aside id="系统综述与-meta-分析指南"><p><strong>系统综述与Meta分析指南</strong></p>
<p>鉴于Meta分析的质量往往不够理想，人们已经制定了一些关于如何开展Meta分析的指南和标准。</p>
<p>如果要对生物医学研究证据或干预效应开展Meta分析，我们强烈建议遵循<strong>系统综述与Meta分析优先报告条目（Preferred Reporting Items for Systematic Reviews and Meta-Analyses，PRISMA）</strong>（<a href="https://doing-meta.guide/references#ref-moher2009preferred" role="doc-biblioref">Moher et al., 2009</a>）。PRISMA 声明就如何报告Meta分析过程的几乎各个方面提出了多项建议，也可在<a href="https://www.prisma-statement.org/">网上</a>查阅。<sup><a id="fnref4" href="#fn4" role="doc-noteref" aria-label="脚注 4">4</a></sup></p>
<p>对于心理学与行为研究的Meta分析，可以遵循<strong>美国心理学会（American Psychological Association）</strong>制定的<strong>Meta分析报告标准（Meta-Analysis Reporting Standards，MARS）</strong>（<a href="https://doing-meta.guide/references#ref-appelbaum2018journal" role="doc-biblioref">Appelbaum et al., 2018</a>）。</p>
<p>尽管这些标准主要说明应当如何<strong>报告</strong> Meta分析，但它们也会影响开展Meta分析时的最佳实践。PRISMA 与 MARS 具有许多共同的核心要素，本节介绍的许多内容也同时见于这两份指南。</p>
<p>更为详尽的资源是 <strong>Cochrane《干预措施系统综述手册》（Cochrane Handbook for Systematic Reviews of Interventions）</strong>（见第 <a href="#history">1.2</a> 节），其中几乎对系统综述和Meta分析的每一个方面都提出了具体建议。有关社会科学Meta分析方法学标准的概述，可参见 Pigott 和 Polanin（<a href="https://doing-meta.guide/references#ref-pigott2020methodological" role="doc-biblioref">2020</a>）。</p>
</aside>
<p>PICO 框架是明确Meta分析资格标准的极佳方法，但并未涵盖所有可能相关的信息，还需要考虑其他一些方面（<a href="https://doing-meta.guide/references#ref-lipsey2001practical" role="doc-biblioref">Lipsey and Wilson, 2001</a>）。</p>
<p>其中一项相关细节是符合资格的<strong>研究设计</strong>。在循证医学中，通常只纳入随机对照试验的证据（即参与者被随机分配至干预组或对照组的研究），但这并非始终必要（<a href="https://doing-meta.guide/references#ref-borenstein2011introduction" role="doc-biblioref">Borenstein et al., 2011，第 40 章</a>）。</p>
<p>明确合格研究的<strong>文化</strong>与<strong>语言范围</strong>也可能有所帮助。大多数研究以 WEIRD 人群为基础，即西方（western）、受过教育（educated）、工业化（industrialized）、富裕（rich）和民主（democratic）社会中的人群（<a href="https://doing-meta.guide/references#ref-henrich2010most" role="doc-biblioref">Henrich, Heine, and Norenzayan, 2010</a>）。尤其在社会科学中，某些效应或现象很可能难以推广到社会规范不同的国家。然而，为避免翻译其他语言的论文，许多研究者在Meta分析中只考虑英文文献。</p>
<p>这意味着，来自其他语言地区的部分证据不会得到考虑。尽管英语是多数领域中最常用的科学出版语言，但至少应在资格标准中透明说明这一局限。如果Meta分析的目标之一是考察跨文化差异，那么只要满足其他所有标准，通常建议将资格标准扩展至其他语言。</p>
<p>另一个重要方面是Meta分析允许纳入的<strong>出版物类型</strong>。Meta分析研究者有时只纳入发表于同行评议科学期刊的研究论文，理由是这类研究经过领域专家的严格审查，因而符合更高标准。不过，这一理由并非没有缺陷。第 <a href="#pitfalls">1.3</a> 节已经讨论过，由于阳性发现更有可能发表，“文件抽屉”问题会严重限制Meta分析结果的有效性。</p>
<p>因此，减轻发表偏倚风险的一种方法，是同时纳入<strong>灰色文献</strong>。灰色文献可定义为未通过常规出版形式公开的各类研究材料，包括研究报告、预印本、工作论文或会议论文。学位论文通常也被视为灰色文献，尽管如今许多学位论文已被电子文献数据库收录（<a href="https://doing-meta.guide/references#ref-schopfel2018electronic" role="doc-biblioref">Schöpfel and Rasuli, 2018</a>）。</p>
<p>Meta分析至少可以考虑同时纳入学位论文。与其他类型的未发表材料相比，学位论文所提供的信息不太可能存在严重偏倚或公然造假。此外，无论研究是否发表于科学期刊，仍可通过设定其他资格标准，确保只纳入符合特定方法学要求的研究。</p>
<p>明确资格标准的最后一步，是把准备采用的标准写成<strong>纳入标准</strong>和<strong>排除标准</strong>清单。下面摘录一项针对大学生失眠干预的Meta分析，说明具体可以如何表述（<a href="https://doing-meta.guide/references#ref-saruhanjan2020psychological" role="doc-biblioref">Saruhanjan et al., 2020</a>）：</p>
<blockquote>
<p>“我们纳入符合下列条件的试验。(a) 研究为随机对照试验（RCT，原作者注）。(b) 参与者在随机分组时就读于高等教育机构（大学、学院或同等的中学后高等教育机构）。(c) 参与者接受以睡眠为重点的心理干预。(d) 研究将该干预与被动对照条件进行比较。被动对照是指研究者未对对照组施加任何主动干预，例如等待名单或常规治疗。</p>
<p>在本分析中，‘以睡眠为重点’是指研究评估了 (e) 干预对睡眠障碍症状的影响（包括睡眠障碍的总体指标、入睡潜伏期 […]、疲劳与日间功能、睡前行为与体验），并将其列为 (f) 目标结局（明确把睡眠结局列为主要结局，或说明干预主要针对该结局），采用 (g) 标准化的症状测量方法（客观睡眠测量、标准化睡眠或疲劳问卷、睡眠日记，以及记录睡眠时长、睡眠质量或睡眠卫生的条目）。</p>
<p>此外，(h) 只有以英语或德语发表的研究才在考虑之列。”</p>
</blockquote>

<h3 id="analysis-plan"><span id="142-分析计划与预注册">1.4.2</span> 分析计划与预注册<a class="anchor" href="#analysis-plan" aria-label="链接到 1.4.2" title="链接到本节"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>确定研究问题和资格标准后，还应撰写一份<strong>分析计划</strong>（<a href="https://doing-meta.guide/references#ref-pigott2020methodological" role="doc-biblioref">Pigott and Polanin, 2020</a>；<a href="https://doing-meta.guide/references#ref-tipton2019history" role="doc-biblioref">Tipton, Pustejovsky, and Ahmadi, 2019</a>）。统计学中，有必要区分<strong>事先计划的分析（a priori）</strong>和<strong>事后分析（post hoc）</strong>。前者在<strong>查看数据之前</strong>就已确定。后者也称为<strong>探索性分析</strong>，是在<strong>查看数据之后</strong>开展的，或根据数据呈现的结果而决定开展的。</p>
<p>与事后分析相比，事先计划的分析结果通常更具效度，也更值得信赖。事后分析更容易让研究者不断调整分析细节或数据本身，直至结果支持其目标。因此，这类分析更容易出现第 <a href="#pitfalls">1.3</a> 节所讨论的“研究者议程”问题。</p>
<p>在分析计划中，我们预先规定Meta分析准备进行的所有重要计算。这有两个目的。第一，它让其他人能够核实，我们所做的分析确实经过事先规划，而不是反复摆弄数据直至得到理想结果。第二，详细的分析计划还能使Meta分析具有可重复性，即其他人可以理解我们在Meta分析的每一步做了什么，并尝试复现这些步骤。</p>
<p>使用 <em>R</em> 时，可以通过编写允许他人重新运行每一个分析步骤的文档，把分析的可重复性提升到全新水平（见“实用工具”部分的第 <a href="/reading-notes/dmar-note-16/">16</a> 章）。但这是完成分析<strong>之后</strong>才涉及的事项；分析计划规定的，则是在收集任何数据<strong>之前</strong>准备做什么。</p>
<p>分析计划中有几项内容必须始终明确。我们应说明将提取哪些信息，以及为每项纳入研究计算哪一种效应量指标（见第 <a href="/reading-notes/dmar-note-05/">3</a> 章）。还建议根据预期的研究间变异程度，预先决定采用<strong>固定效应模型</strong>还是<strong>随机效应模型</strong>合并各项研究的结果（见第 <a href="/reading-notes/pooling-effect-sizes/">4</a> 章）。事前<strong>功效分析</strong>也有助于确定Meta分析需要多少项研究，才能检出具有统计学意义的效应（见“实用工具”部分的第 <a href="/reading-notes/dmar-note-14/">14</a> 章）。</p>
<p>此外，还必须明确是否要使用亚组分析（第 <a href="/reading-notes/subgroup-analyses/">7</a> 章）或Meta回归（第 <a href="/reading-notes/dmar-note-08/">8</a> 章），评价某些变量能否解释纳入研究之间的结局差异。例如，如果假设认为发表年份可能与研究结局相关，并计划在Meta分析中进一步考察这种关联，就应在分析计划中加以说明。如果准备把研究划分为不同亚组并分别考察，还应报告用于判定某项研究归入特定亚组的确切标准（见第 <a href="#study-selection">1.4.4</a> 节）。</p>
<p>本书第二部分（“在 <em>R</em> 中开展Meta分析”）将介绍可用于Meta分析的各种统计技术。凡是我们将在该部分学习、并计划用于自身Meta分析的技术，都应写入分析计划。</p>
<p>分析计划写完后，不要把它束之高阁——应将其公开。研究者有若干很好的选择，可以公开提供研究文档。例如，可以在<a href="https://osf.io/"><strong>开放科学框架（Open Science Framework，OSF）</strong></a>网站创建新项目（见“实用工具”部分的第 <a href="/reading-notes/dmar-note-16/#osf">16.3</a> 节），并上传分析计划。也可以根据研究问题的性质，把分析计划上传至 <strong>medrxiv.org</strong>、<strong>biorxiv.org</strong> 或 <strong>psyarxiv.com</strong> 等预印本服务器。</p>
<p>研究问题、资格标准、分析计划和检索策略（见下一节）确定后，还应当对Meta分析进行<strong>注册</strong>。如果Meta分析的结局广义上与健康相关，最好使用 <a href="https://www.crd.york.ac.uk/prospero/">PROSPERO</a>；它是规模最大的前瞻性系统综述和Meta分析注册平台之一。<a href="https://osf.io/prereg/">OSF的预注册服务</a>也是不错的选择。</p>
<p>如果还想更进一步，也可以为Meta分析撰写完整的<strong>方案</strong>（<a href="https://doing-meta.guide/references#ref-quintana2015pre" role="doc-biblioref">Quintana, 2015</a>）。Meta分析方案不仅包含分析计划，还包括研究科学背景的说明、更详尽的方法学信息，以及对研究潜在影响的讨论。</p>
<p>此类方案也有相应的撰写指南，例如 PRISMA-P 声明（<a href="https://doing-meta.guide/references#ref-moher2015preferred" role="doc-biblioref">Moher et al., 2015</a>）。许多同行评议期刊都接受Meta分析方案投稿。Büscher、Torok 和 Sander（<a href="https://doing-meta.guide/references#ref-buscher2019effectiveness" role="doc-biblioref">2019</a>），以及 Valstad 等人（<a href="https://doing-meta.guide/references#ref-valstad2016relationship" role="doc-biblioref">2016</a>）的论文都是很好的范例。</p>
<p>一项设计良好、值得信赖的Meta分析离不开事先制订的分析计划和预注册。不过，你不必为此焦虑。一开始就为每一项方法学决策作出完美选择，即使并非不可能，也极其困难。随着研究推进，调整最初的计划很正常。可以肯定的是，只要诚实、清楚地说明对原定方法所作的变更，大多数研究者不会把它视为失败的标志，反而会认为这体现了专业性和可信度。</p>

<h3 id="study-search"><span id="143-研究检索">1.4.3</span> 研究检索<a class="anchor" href="#study-search" aria-label="链接到 1.4.3" title="链接到本节"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>确定资格标准和分析计划后，下一步就是检索研究。第 <a href="#what-are-mas">1.1</a> 节指出，大多数Meta分析都属于高级的系统综述。我们的目标是找到研究问题的<strong>全部</strong>可得证据，从而不偏不倚、全面地认识事实。因此，研究检索也应尽可能全面，不能只使用一个来源，而应从多个来源检索。下面概述一些重要且常用的来源。</p>
<ul>
<li><strong>综述论文</strong>。筛查相同或相似主题的既往综述，从中查找相关文献，可能非常有用。叙述性综述和系统综述通常会列出其纳入的所有研究，其中许多研究也可能符合你的目的。</li>
<li><strong>研究中的参考文献</strong>。如果找到一项与Meta分析相关的研究，也应筛查该研究引用的论文。它很可能在导论或讨论部分引用了相同主题的既往文献，其中一些研究也可能与你的Meta分析有关。</li>
<li><strong>前向检索</strong>。前向检索可以视为筛查既往原始研究和综述参考文献的反向过程：以一项与Meta分析相关的研究为起点，查找该研究发表后引用它的其他论文。通过互联网可以相当容易地完成这项工作。只需找到该研究的在线条目，通常位于论文发表期刊的网站上。如今大多数期刊网站都能显示引用某项研究的论文。也可以在 <a href="https://scholar.google.com/"><strong>Google Scholar</strong></a> 上检索该研究（见表 <a href="#tab-bibdatabases">1.1</a>）；Google Scholar 能够为每个条目显示引用它的研究。</li>
<li><strong>相关期刊</strong>。通常会有一些科学期刊专门刊载你所关注的研究问题，因此，专门在这些期刊中检索研究可能会有帮助。如今几乎所有期刊都有带检索功能的网站，可以据此筛查可能符合资格的研究。也可以使用电子文献数据库，并设置筛选条件，只显示一个或多个期刊的结果。</li>
</ul>
<p>上述方法可以视为相当精细的策略，即在很可能收录相关论文的地方进行检索。其缺点是难以发现现实中存在的全部证据。因此，检索时还应使用<strong>电子文献数据库</strong>。重要数据库概览见表 <a href="#tab-bibdatabases">1.1</a>。</p>
<p>应始终检索多个数据库，而不是只检索一个。许多文献数据库包含海量条目，但不同数据库检索结果之间的重叠程度往往低于预期。可以根据各数据库的学科重点来选择检索对象。例如，如果Meta分析关注健康相关结局，至少应检索 PubMed 和 CENTRAL。</p>
<p>检索文献数据库时，制定<strong>检索式</strong>十分重要。检索式由不同的词语或术语组成，并通过 AND、OR 等运算符连接。制定检索式需要一定时间和反复尝试。一个合适的起点，是以 PICO 或资格标准（第 <a href="#research-question">1.4.1</a> 节）为基础，再用 AND 将各部分连接起来。例如，可以把检索式简化为 <code>"college student" AND "psychotherapy" AND "randomized controlled trial" AND "depression"</code>。</p>
<p>大多数文献数据库还支持<strong>截词检索</strong>和<strong>通配符</strong>。截词检索是指用符号替代词尾，使检索时词尾可以变化，通常使用星号实现。例如，以 <code>sociolog*</code> 作为检索词，意味着数据库会同时检索“sociology”“sociological”和“sociologist”。</p>
<p>通配符表示单词中的某个字母可以变化。当同一单词存在不同拼写时（例如美式英语与英式英语的差异），这一功能很有用。以检索词 <code>randomized</code> 为例，它只能找到采用美式英语拼写的研究。如果使用通常以问号表示的通配符，写成 <code>randomi?ed</code>，则采用英式英语拼写 <code>randomised</code> 的结果也会被检出。</p>
<p>制定检索式时，还应查看命中结果的数量。检索式不宜过于具体，以免漏掉相关论文。例如，检索式得到约 3000 条结果，后续处理仍在可控范围内，也更可能让所有重要文献都出现在结果中。要判断检索式总体上是否有效，有时可以查看前几百条结果，确认其中至少有一部分文献确实与研究问题相关。</p>
<p>为选定数据库制定好最终版检索式后，应妥善保存。最佳实践是在预注册中直接纳入检索式。如果希望发表Meta分析方案（见第 <a href="#research-question">1.4.1</a> 节）或Meta分析的最终结果，就必须报告检索式，例如将其列入补充材料。</p>
<p>最后需要强调的是，检索文献数据库本身就是一门艺术，本段只能算浅尝辄止。Cuijpers（<a href="https://doing-meta.guide/references#ref-cuijpers2016meta" role="doc-biblioref">2016</a>）以及 Bramer 等人（<a href="https://doing-meta.guide/references#ref-bramer2018systematic" role="doc-biblioref">2018</a>）对这一主题作了更为详细的讨论。</p>
<table id="tab-bibdatabases">
<caption>表 1.1　部分常用文献数据库</caption>
<thead><tr><th scope="col">数据库</th><th scope="col">说明</th></tr></thead>
<tbody><tr><th scope="rowgroup" colspan="2">核心数据库</th></tr>
<tr><th scope="row"><a href="https://pubmed.ncbi.nlm.nih.gov/">PubMed</a></th><td>美国国家医学图书馆开放获取数据库，主要收录生物医学研究。</td></tr>
<tr><th scope="row"><a href="https://www.apa.org/pubs/databases/psycinfo">PsycInfo</a></th><td>美国心理学会数据库，主要覆盖社会与行为科学研究，提供 30 天免费试用。</td></tr>
<tr><th scope="row"><a href="https://www.cochranelibrary.com/central">Cochrane Central Register of Controlled Trials (CENTRAL)</a></th><td>Cochrane 协作组织的开放数据库，主要覆盖健康相关主题。</td></tr>
<tr><th scope="row"><a href="https://www.elsevier.com/products/embase">Embase</a></th><td>大型学术出版商 Elsevier 维护的生物医学研究数据库，需要许可。</td></tr>
<tr><th scope="row"><a href="https://about.proquest.com/en/products-services/proquest-one-social-sciences/">ProQuest International Bibliography of the Social Sciences (IBSS)</a></th><td>社会科学研究数据库，需要许可。</td></tr>
<tr><th scope="row"><a href="https://eric.ed.gov/">Education Resources Information Center (ERIC)</a></th><td>教育研究开放数据库。</td></tr>
</tbody>
<tbody><tr><th scope="rowgroup" colspan="2">引文数据库</th></tr>
<tr><th scope="row"><a href="https://www.webofscience.com/">Web of Science</a></th><td>Clarivate Analytics 维护的跨学科引文数据库，需要许可。</td></tr>
<tr><th scope="row"><a href="https://www.scopus.com/">Scopus</a></th><td>Elsevier 维护的跨学科引文数据库，需要许可。</td></tr>
<tr><th scope="row"><a href="https://scholar.google.com/">Google Scholar</a></th><td>Google 维护的开放引文数据库，但检索和参考文献提取功能较有限。</td></tr>
</tbody>
<tbody><tr><th scope="rowgroup" colspan="2">学位论文</th></tr>
<tr><th scope="row"><a href="https://about.proquest.com/en/dissertations/">ProQuest Dissertations</a></th><td>学位论文数据库，需要许可。</td></tr>
</tbody>
<tbody><tr><th scope="rowgroup" colspan="2">研究注册平台</th></tr>
<tr><th scope="row"><a href="https://www.who.int/tools/clinical-trials-registry-platform">WHO International Clinical Trials Registry Platform (ICTRP)</a></th><td>全球临床试验注册开放数据库，可用于识别尚未发表的研究。</td></tr>
<tr><th scope="row"><a href="https://osf.io/registries">OSF Registries</a></th><td>跨学科研究注册开放数据库，可用于识别尚未发表的研究。</td></tr>
</tbody>
</table>

<h3 id="study-selection"><span id="144-研究筛选">1.4.4</span> 研究筛选<a class="anchor" href="#study-selection" aria-label="链接到 1.4.4" title="链接到本节"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>完成研究检索后，你应当已经从不同来源收集了数千条文献记录。下一步是从中筛选出符合资格标准的记录，建议分三个步骤完成。</p>
<p>第一步是删除重复记录。尤其在检索多个电子文献数据库时，同一条记录很可能出现多次。一种简便做法是，先把所有文献记录导入<strong>文献管理软件</strong>，集中到一处。优秀的文献管理工具有很多，其中 <a href="https://www.zotero.org/"><strong>Zotero</strong></a> 和 <a href="https://www.mendeley.com/"><strong>Mendeley</strong></a> 等可以免费下载；<a href="https://endnote.com/"><strong>EndNote</strong></a> 等其他软件功能更多，但通常需要许可证。</p>
<p>这类文献管理软件几乎都具备自动删除重复论文的功能。务必记录研究检索最初找到的文献数量，以及去重后剩余的数量。日后公开Meta分析时，应当报告这些细节。</p>
<p>去重后，就要根据文献的<strong>标题和摘要</strong>排除不符合研究目的的记录。研究检索很可能得到数百条与研究问题毫无关联的结果<sup><a id="fnref5" href="#fn5" role="doc-noteref" aria-label="脚注 5">5</a></sup>。只看标题和摘要，就可以放心排除这类记录。文献管理软件在这一步同样很有帮助：逐条查看记录，确定论文与研究无关后即可删除<sup><a id="fnref6" href="#fn6" role="doc-noteref" aria-label="脚注 6">6</a></sup>。</p>
<p>如果根据标题和摘要判断某项研究<strong>可能</strong>包含有价值的信息，就<strong>不要</strong>删除——即使它看起来不太可能重要。若投入大量时间和精力完成全面检索，却在下一步误删了相关文献，实在得不偿失。根据标题和摘要筛选文献时，无需说明排除研究的具体理由；最终只需记录有多少项研究进入下一步。</p>
<p>经过标题和摘要筛选，初始文献记录中可能有超过 90% 会被排除。下一步应取得每条记录对应的<strong>全文</strong>，再根据论文报告的全部内容，最终判断研究是否符合资格标准。这里必须格外仔细，因为这是决定一项研究能否纳入Meta分析的最后一步。此外，不能只说某项研究因不符合目的而被排除，还必须给出<strong>理由</strong>。对于每项决定排除的研究，都应记录它究竟为何不符合既定标准。除资格标准外，还有一种情况可能导致研究无法纳入。</p>
<p>阅读全文时，可能会发现论文提供的信息不足以判断研究是否符合资格。例如，研究可能没有充分说明研究设计；另一种常见情况是，研究结果的报告形式无法用于计算Meta分析所需的效应量指标。遇到这种情况，应至少尝试联系研究的通讯作者两次，索取所需信息。只有在作者未作回复，且已发表论文所缺信息确实必不可少时，才可排除该研究。</p>
<p>最终确定纳入哪些研究后，应在<strong>流程图</strong>中记录纳入过程的所有细节。<a href="https://www.prisma-statement.org/prisma-2020-flow-diagram">PRISMA指南</a>提供的模板是此类流程图的常用形式<sup><a id="fnref7" href="#fn7" role="doc-noteref" aria-label="脚注 7">7</a></sup>。流程图记录上文介绍的全部必要信息：</p>
<ol>
<li>通过检索<strong>电子数据库</strong>识别出多少条文献记录；</li>
<li>通过<strong>其他来源</strong>额外找到多少条文献记录；</li>
<li><strong>去重</strong>后剩余的文献记录数；</li>
<li>根据<strong>标题和摘要</strong>排除的文献记录数；</li>
<li>根据<strong>全文</strong>排除的<strong>论文</strong>数量，包括因各项<strong>具体理由</strong>而排除的论文数；</li>
<li>纳入<strong>定性综合</strong>（即系统综述）和<strong>定量综合</strong>（即Meta分析）的<strong>研究</strong>数量。</li>
</ol>
<p>请注意，第 5 步保留下来的论文数通常与第 6 步纳入的研究数相同，但也有例外。例如，一篇论文可能报告两项或更多彼此独立、且均适合Meta分析的研究。此时，<strong>研究</strong>数量就会多于纳入的<strong>论文</strong>数量。</p>
<aside id="双人筛选"><p><strong>双人筛选</strong></p>
<p>几乎所有相关指南和共识声明都强调，研究筛选过程应采用<strong>双人筛选</strong>（<a href="https://doing-meta.guide/references#ref-dissemination2009systematic" role="doc-biblioref">Tacconelli, 2009</a>；<a href="https://doing-meta.guide/references#ref-higgins2019cochrane" role="doc-biblioref">Julian Higgins et al., 2019</a>；<a href="https://doing-meta.guide/references#ref-methods2016methodological" role="doc-biblioref">Campbell Collaboration, 2016</a>）。</p>
<p>为避免出错，研究筛选的每一步都应至少由两人独立完成。以标题和摘要筛选为例，两名或更多研究者各自筛查后，再将各人保留的记录合并。只要有一人保留，该记录就进入下一步。</p>
<p>在最后的全文筛选阶段，安排两名或更多评价者尤为重要。每个人都应独立判断研究是否符合资格；如果不符合，还应说明理由。</p>
<p>随后，评价者应共同核对结果。评价者对某些研究是否符合资格存在分歧十分常见，通常可以通过讨论解决。如果评价者仍无法达成一致，最好事先指定一名资深研究者，在这种情况下作出最终决定。</p>
<p>采用两名或更多评价者，不仅适用于研究筛选，在提取和编码数据时也同样有益（见第 <a href="#data-extraction">1.4.5</a> 节）。</p>
</aside>

<h3 id="data-extraction"><span id="145-数据提取与编码">1.4.5</span> 数据提取与编码<a class="anchor" href="#data-extraction" aria-label="链接到 1.4.5" title="链接到本节"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>最终确定Meta分析纳入的研究后，即可提取数据。应从所选论文中提取三类主要信息（<a href="https://doing-meta.guide/references#ref-cuijpers2016meta" role="doc-biblioref">Pim Cuijpers, 2016</a>）：</p>
<ol>
<li>研究特征。</li>
<li>计算效应量所需的数据。</li>
<li>研究质量或偏倚风险特征。</li>
</ol>
<p>高质量Meta分析通常会用表格报告纳入研究的特征。表中报告的具体细节可随研究领域和研究问题而异，但始终应提取并报告研究的第一作者和发表时间，也应报告每项研究的样本量。</p>
<p>此外，还可以纳入Meta分析 PICO 中规定的特征信息，例如来源国、年龄均值或中位数、女性和男性参与者的比例、干预或暴露类型、对照组或比较类型（如适用），以及每项研究所评价的结局。如果某项研究没有评估某一特征，应在表中相应位置标明“未说明”。</p>
<p>还必须提取并收集计算待合并效应量或结局指标所需的数据。第 <a href="/reading-notes/dmar-note-04/">2</a> 章将更详细地讨论如何在电子表格中组织效应量数据，以便在 <em>R</em> 中轻松用于计算。如果分析计划（见第 <a href="#analysis-plan">1.4.2</a> 节）还包括预定的亚组分析和Meta回归，也应从论文中提取这些分析所需的数据。</p>
<p>Meta分析通常还要评价并报告原始研究的质量。为此需要从每项研究中提取哪些信息，取决于所采用的评价体系。过去几十年间，人们已经开发了大量评价原始研究质量的工具（<a href="https://doing-meta.guide/references#ref-sanderson2007tools" role="doc-biblioref">Sanderson, Tatt, and Higgins, 2007</a>）。</p>
<p>如果Meta分析只纳入随机对照试验，编码研究质量的最佳方法之一，是使用 Cochrane 开发的<a href="https://methods.cochrane.org/bias/resources/rob-2-revised-cochrane-risk-bias-tool-randomized-trials"><strong>偏倚风险工具（Risk of Bias Tool）</strong></a>（<a href="https://doing-meta.guide/references#ref-higgins2011cochrane" role="doc-biblioref">Julian Higgins et al., 2011</a>；<a href="https://doing-meta.guide/references#ref-sterni2019rob" role="doc-biblioref">Sterne et al., 2019</a>）。顾名思义，该工具并不评价研究质量<strong>本身</strong>，而是评价其偏倚风险。</p>
<p>研究质量与偏倚风险彼此相关，却并非相同概念。“偏倚”是指研究结果或其解释中的系统误差；偏倚风险则是研究实施方式或结果中可能增加此类系统误差发生概率的方面。即使一项研究只采用被视为“当前前沿水平”的方法，仍然可能存在偏倚。研究可以满足特定研究领域认为重要的所有质量标准，但有时，即便遵循这些最佳实践，也不足以使研究免受扭曲。因此，与研究质量评价相比，“偏倚风险”概念的关注点略有不同。它主要关心干预研究的结果是否<strong>可信</strong>，并聚焦于有助于实现这一目标的标准（<a href="https://doing-meta.guide/references#ref-higgins2019cochrane" role="doc-biblioref">Julian Higgins et al., 2019</a>）。</p>
<p>偏倚风险工具可在若干领域中将一项研究的偏倚风险归为“高”或“低”，也可以判定为“有一些担忧”。偏倚风险的可视化汇总也有相应规范（第 <a href="/reading-notes/dmar-note-15/">15</a> 章将说明如何在 <em>R</em> 中完成）。用于评价非随机研究偏倚风险的类似资源，是<a href="https://www.riskofbias.info/welcome/home"><strong>非随机干预研究偏倚风险工具（Risk of Bias in Non-randomized Studies of Interventions，ROBINS-I）</strong></a>（<a href="https://doing-meta.guide/references#ref-sterne2016robins" role="doc-biblioref">Sterne et al., 2016</a>）。</p>
<p>Cochrane 偏倚风险工具已成为评价随机和非随机临床试验偏倚风险的标准方法（<a href="https://doing-meta.guide/references#ref-jorgensen2016evaluation" role="doc-biblioref">Jørgensen et al., 2016</a>）。遗憾的是，在其他领域，当前实践仍颇像缺乏规则的“西部荒野”。例如，在心理学研究中，研究质量评价常常不一致、不透明，甚至完全没有开展（<a href="https://doing-meta.guide/references#ref-hohn2019primary" role="doc-biblioref">Hohn, Slaney, and Tafreshi, 2019</a>）。</p>
<p>如果计划对临床试验以外的研究开展Meta分析，可以采取两种做法。首先，可以判断偏倚风险工具或 ROBINS-I 是否仍然适用，例如研究关注的是另一类并非以健康为重点的干预。另一种——诚然不够理想——的方法，是查找相似主题的既往高质量Meta分析，查看这些研究如何判定原始研究的质量。</p>
<p>到这里，我们回顾了Meta分析的历史和常见问题，也讨论了如何在收集和编码数据时避免其中一些问题。下一章进入实操部分，我们将一起迈出使用 <em>R</em> 的第一步。</p>
<div class="end" aria-hidden="true">■</div>

<h2 id="questions-answers"><span id="15-问答">1.5</span> 问答<a class="anchor" href="#questions-answers" aria-label="链接到 1.5" title="链接到本节"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<aside id="test-yourself"><p><strong>检验所学知识！</strong></p>
<ol>
<li>如何定义Meta分析？Meta分析与其他类型的文献综述有何区别？</li>
<li>请说出一位Meta分析的奠基者，并说明其主要贡献。</li>
<li>请列举Meta分析的三个常见问题，并分别用一两句话加以说明。</li>
<li>一个良好的Meta分析研究问题应具备哪些特征？</li>
<li>请查看大学生睡眠干预Meta分析的资格标准（第 <a href="#research-question">1.4.1</a> 节末尾）。你能从该研究的纳入标准和排除标准中提取出 PICO 吗？</li>
<li>请列举几个可用于检索研究的重要来源。</li>
<li>请用一两句话说明“研究质量”与“偏倚风险”的区别。</li>
</ol>
<p><strong>这些问题的答案见<a href="https://doing-meta.guide/qanda#qanda1">附录 A</a>。</strong></p>
</aside>

<h2 id="summary"><span id="16-小结">1.6</span> 小结<a class="anchor" href="#summary" aria-label="链接到 1.6" title="链接到本节"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<ul>
<li>每年发表的科学研究越来越多，使人们更难全面掌握可得证据。然而，研究产出增加并不会自动带来科学进步。</li>
<li>Meta分析旨在以定量方式合并既往研究的结果。它综合与研究问题相关的全部可得证据，并可用于支持决策。</li>
<li>Meta分析方法可以追溯到 20 世纪初，但现代Meta分析方法是在 20 世纪后半叶发展起来的；此后，Meta分析逐渐成为常用的研究工具。</li>
<li>每项Meta分析都需要关注若干问题，包括“苹果与橙子”问题、“垃圾进，垃圾出”问题、“文件抽屉”问题和“研究者议程”问题。</li>
<li>通过明确研究问题和资格标准、撰写分析计划、预注册Meta分析，并以系统且可重复的方式开展研究检索和数据提取，可以减轻其中许多问题。</li>
</ul>

<section role="doc-endnotes" aria-labelledby="footnotes">
<h2 id="footnotes">脚注</h2>
<ol>
<li id="fn1">当然，只有在正确应用Meta分析技术，并且Meta分析结果允许作出这种概括时，这一说法才成立。 <a href="#fnref1" role="doc-backlink" aria-label="返回脚注 1 的引用处">↩</a></li>
<li id="fn2">即两组（例如干预组与对照组）的均值之差，以两组的合并标准差为单位表示（见第 <a href="https://doing-meta.guide/effects#s-md">3.3.1</a> 节）。 <a href="#fnref2" role="doc-backlink" aria-label="返回脚注 2 的引用处">↩</a></li>
<li id="fn3">值得注意的是，性别偏倚不仅会对女性产生不利影响，也会影响男性；骨质疏松症等疾病就是一例（<a href="https://doing-meta.guide/references#ref-adler2014osteoporosis" role="doc-biblioref">Adler, 2014</a>）。 <a href="#fnref3" role="doc-backlink" aria-label="返回脚注 3 的引用处">↩</a></li>
<li id="fn4">更新后的 <strong>PRISMA 2020</strong> 声明（<a href="https://doing-meta.guide/references#ref-page2021prisma" role="doc-biblioref">Page et al., 2021</a>）已取代 2009 年的旧版。新增内容包括摘要报告核对表、同时纳入检索更新信息的修订版流程图，以及对利益冲突声明和数据共享的进一步强调。 <a href="#fnref4" role="doc-backlink" aria-label="返回脚注 4 的引用处">↩</a></li>
<li id="fn5">Lipsey 和 Wilson（<a href="https://doing-meta.guide/references#ref-lipsey2001practical" role="doc-biblioref">2001</a>）讲过一则有趣的轶事：他们为一项探讨饮酒与攻击性关系的Meta分析检索文献时，竟排除了大量给鱼喂酒精以观察其争夺领地行为的研究。 <a href="#fnref5" role="doc-backlink" aria-label="返回脚注 5 的引用处">↩</a></li>
<li id="fn6">从电子数据库导出文献记录时，摘要通常会一并加入文献文件，并可在文献管理工具中显示。如果记录中没有摘要，通常只需用 Google 快速检索研究标题即可找到。 <a href="#fnref6" role="doc-backlink" aria-label="返回脚注 6 的引用处">↩</a></li>
<li id="fn7">Haddaway 和 McGuinness（<a href="https://doing-meta.guide/references#ref-prisma2020package" role="doc-biblioref">2020</a>）开发了名为 <strong>{PRISMA2020}</strong> 的 R 包，可直接在 <em>R</em> 中生成符合 PRISMA 2020 的流程图。该 R 包的功能也可以通过交互式<a href="https://estech.shinyapps.io/prisma_flowdiagram/">网络应用</a>使用。 <a href="#fnref7" role="doc-backlink" aria-label="返回脚注 7 的引用处">↩</a></li>
</ol>
</section>
<footer class="credits">本文为 Mathias Harrer、Pim Cuijpers、Toshi A. Furukawa 和 David D. Ebert 所著 <a href="https://doing-meta.guide/intro"><em>Doing Meta-Analysis in R: A Hands-on Guide</em> 第 1 章</a>的非官方中文译文。<br>图 1.2 由 Sirswindon 拍摄，来自 <a href="https://commons.wikimedia.org/wiki/File:Hans_Eysenck_(cropped).jpg">Wikimedia Commons</a>，采用 <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a> 许可。</footer>
<nav class="next-prev" aria-label="相邻章节">
<a rel="prev" href="/reading-notes/dmar-note-02/">← 入门</a>
<a rel="next" href="/reading-notes/dmar-note-04/">2&nbsp; 探索 R →</a>
</nav>
</div>
</article>
<script defer src="/assets/reading-notes/dmar-note-03/introduction.js"></script>
</div>
