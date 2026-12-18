---
title: "发表偏倚"
chapter: 9
date: 2026-04-17
permalink: /reading-notes/dmar-note-09/
tags:
  - meta-analysis
  - R
  - reading notes
  - doing-meta-analysis-in-r
layout: dmar-chapter
---

<nav id="toc" aria-label="本页内容" markdown="0">
<link rel="stylesheet" href="/assets/reading-notes/dmar-08-09.css">
<details open>
<summary>本页内容</summary>
<ul id="markdown-toc">
<li><a class="nav-link" href="#types-of-pub-biases"><span>9.1</span>什么是发表偏倚？</a></li>
<li><a class="nav-link" href="#addressing-pubbias"><span>9.2</span>在Meta分析中处理发表偏倚</a>
<ul>
<li><a class="nav-link" href="#small-study-effects"><span>9.2.1</span>基于小样本研究效应的方法</a>
<ul>
<li><a class="nav-link" href="#funnel-plot"><span>9.2.1.1</span>漏斗图</a></li>
<li><a class="nav-link" href="#eggers-test"><span>9.2.1.2</span>Egger 回归检验</a></li>
<li><a class="nav-link" href="#peters-test"><span>9.2.1.3</span>Peters 回归检验</a></li>
<li><a class="nav-link" href="#duval-and-tweedie"><span>9.2.1.4</span>Duval 与 Tweedie 的剪补法（trim-and-fill）</a></li>
<li><a class="nav-link" href="#pet-peese"><span>9.2.1.5</span>PET-PEESE</a></li>
<li><a class="nav-link" href="#rucker-ma"><span>9.2.1.6</span>Rücker 的极限Meta分析方法</a></li>
</ul>
</li>
<li><a class="nav-link" href="#p-curve"><span>9.2.2</span>P-curve</a>
<ul>
<li><a class="nav-link" href="#testing-for-evidential-value"><span>9.2.2.1</span>证据价值检验</a>
<ul>
<li><a class="nav-link" href="#test-for-right-skewness"><span>9.2.2.1.1</span>右偏检验</a></li>
<li><a class="nav-link" href="#test-for-flatness"><span>9.2.2.1.2</span>平坦性检验</a></li>
<li><a class="nav-link" href="#interpretation-p-curve-results"><span>9.2.2.1.3</span>P-curve 结果的解释</a></li>
<li><a class="nav-link" href="#p-curve-analysis-in-r"><span>9.2.2.1.4</span>在 R 中进行 P-curve 分析</a></li>
</ul>
</li>
<li><a class="nav-link" href="#p-curve-es"><span>9.2.2.2</span>P-curve 的效应量估计</a></li>
</ul>
</li>
<li><a class="nav-link" href="#selection-models"><span>9.2.3</span>选择模型</a>
<ul>
<li><a class="nav-link" href="#step-function-selmodels"><span>9.2.3.1</span>阶梯函数选择模型</a>
<ul>
<li><a class="nav-link" href="#three-param-selmodel"><span>9.2.3.1.1</span>三参数选择模型</a></li>
<li><a class="nav-link" href="#fixed-weights-selmodel"><span>9.2.3.1.2</span>固定权重选择模型</a></li>
</ul>
</li>
</ul>
</li>
</ul>
</li>
<li><a class="nav-link" href="#pub-bias-which-method"><span>9.3</span>我应该使用哪种方法？</a></li>
<li><a class="nav-link" href="#questions-answers-8"><span>9.4</span>问题与答案</a></li>
<li><a class="nav-link" href="#summary-8"><span>9.5</span>小结</a></li>
<li><a class="nav-link" href="#notes">脚注与原书引用</a></li>
</ul>
</details>
</nav>

<div class="dmar-text" itemprop="text" markdown="0">
<blockquote id="sec-9"><p id="9-发表偏倚">本页为 Mathias Harrer、Pim Cuijpers、Toshi A. Furukawa 和 David D. Ebert 所著 <em>Doing Meta-Analysis with R</em> 第 9 章 <a href="https://doing-meta.guide/pub-bias" lang="en">Publication Bias</a> 的非官方中文翻译。</p></blockquote>
<figure><a href="/assets/reading-notes/dmar-note-09/pub_bias.jpg"><img src="/assets/reading-notes/dmar-note-09/pub_bias.jpg" width="3342" height="1338" style="width:min(100%,749px)" alt="第 9 章题图，水面上下的冰山"></a></figure>
<p>前几章已经介绍了多种Meta分析方法。我们学会了如何合并效应量，也知道如何评估结果的稳健性、考察异质性的分布模式，以及检验有关效应差异成因的假设。</p>
<p>这些方法都能帮助我们从Meta分析中得出有效的结论。不过，能否做到这一点，取决于一个我们此前一直没有质疑过的隐含假设。开展Meta分析时，我们通常默认，收集到的数据是<strong>全面的</strong>，至少也对所考察的研究领域<strong>具有代表性</strong>。</p>
<p>我们在第 <a href="https://doing-meta.guide/intro#study-search">1.4.3</a> 节提到，Meta分析通常力求纳入<strong>所有</strong>可获得的证据，以便用一个效应量恰当地概括整个研究领域。从统计学角度看，分析中遗漏少数研究或许可以接受，但前提是这些研究的遗漏纯属偶然。</p>
<p>遗憾的是，Meta分析往往无法纳入所有现有证据。更糟的是，我们还有充分理由认为，有些研究的缺失并非“完全随机”。现实世界并不完美，支配科学实践的激励机制和“规则”也同样如此。这意味着，某些系统性偏倚可能决定一项研究最终能否纳入我们的Meta分析。</p>
<p>药物治疗研究领域多年前的一件往事很好地说明了这个问题。早在20世纪90年代，人们就普遍认为，抗抑郁药物（如<strong>选择性5-羟色胺再摄取抑制剂</strong>，简称 SSRIs）能有效治疗抑郁症。支持这一结论的证据主要来自对已发表药物治疗试验的Meta分析。这些试验比较了抗抑郁药与安慰剂药片的疗效。考虑到抗抑郁药市场规模已达数十亿美元，而且还在稳步增长，弄清抗抑郁药的疗效就显得尤为重要。</p>
<p>这或许有助于我们理解，为什么 Irving Kirsch 及其同事<span class="citation">（<a href="https://doing-meta.guide/references#ref-kirsch2002emperor">2002</a>）</span> 发表的 <strong>The Emperor’s New Drugs</strong> 一文会引起如此大的震动。文章指出，情况或许并不像人们想象的那样乐观。</p>
<p>Kirsch 及其同事依据《信息自由法》，获得了此前未发表的抗抑郁药试验数据。这些数据原先由制药公司提交给美国食品药品监督管理局。他们发现，如果把这些未发表的数据也纳入分析，与安慰剂相比，抗抑郁药带来的获益充其量也很小，在临床上几乎可以忽略。Kirsch 及其同事认为，原因在于制药公司只发表结果有利的研究，却将结果“令人失望”的研究搁置不发<span class="citation">（<a href="https://doing-meta.guide/references#ref-kirschemperorbook">Kirsch 2010</a>）</span>。</p>
<p>这篇文章随即引发了激烈的争论。时至今日，Kirsch 的主张仍有争议。我们举这个例子无意评判孰是孰非，只想说明研究缺失可能对Meta分析推断的有效性构成威胁。在Meta分析文献中，这类问题通常统称为<strong>发表偏倚</strong>（publication bias）。</p>
<p>发表偏倚问题提醒我们，Meta分析结果的质量不会高于它所依据的数据的质量。Meta分析方法只能处理手头已有的数据。如果收集到的数据本身已经失真，再好的统计模型也只会重现数据中固有的偏倚。你或许还记得，我们在本书开头讨论“文件抽屉”问题时就提到过这一根本局限（见第 <a href="https://doing-meta.guide/intro#pitfalls">1.3</a> 节）。事实上，人们常把“文件抽屉”问题和“发表偏倚”当作同义词使用。</p>
<p>发表偏倚及相关问题可能对Meta分析结果产生巨大影响。它们可能使我们高估治疗效果、忽视不良反应，或更加确信那些实际上并不成立的理论。</p>
<p>因此，本章将讨论发表偏倚会以哪些方式扭曲研究结果。我们还将介绍几种开展Meta分析时可以用来评估数据中发表偏倚风险的方法，并讨论如何从一开始就减轻发表偏倚的影响。</p>

<h2 id="types-of-pub-biases"><span id="91-什么是发表偏倚"></span><span id="sec-91"></span><span class="section-number">9.1</span> 什么是发表偏倚？<a class="anchor" href="#types-of-pub-biases" aria-label="链接到 9.1 什么是发表偏倚？"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>如果一项研究发表的概率受到其结果的影响，就存在发表偏倚<span class="citation">（<a href="https://doing-meta.guide/references#ref-duval2005publication">Rothstein, Sutton, and Borenstein 2005，第 2 章</a>和第 5 章）</span>。大量证据表明，如果研究结果具有统计学显著性，或支持最初的假设，就更有可能公之于众<span class="citation">（<a href="https://doing-meta.guide/references#ref-schmucker2014extent">Schmucker et al. 2014</a>，<a href="https://doing-meta.guide/references#ref-scherer2018full">Scherer et al. 2018</a>，<a href="https://doing-meta.guide/references#ref-chan2014increasing">Chan et al. 2014</a>，<a href="https://doing-meta.guide/references#ref-dechartres2018association">Dechartres et al. 2018</a>）</span>。</p>
<p>检索符合条件的研究时，我们通常只能找到以某种形式公开的证据，例如经同行评议的论文、预印本、书籍或其他可获取的报告。如果存在发表偏倚，我们的数据集就会遗漏一些研究，而且遗漏的很可能恰恰是那些结果不利的研究。</p>
<p>借助Meta分析方法，我们可以得到总体平均效应量的无偏估计。但如果样本本身就有偏倚，即便效应估计在统计学意义上是“正确”的，也无法反映真实情况。这就像只测量冰山一角来估计整座冰山的大小。即使我们能分毫不差地量出冰山露出水面的高度，最终的结论也必然有误。</p>
<p>实际上，发表偏倚只是多种<strong>因未报告而产生的偏倚</strong>之一。以下几种因素也可能使我们在Meta分析中获得的证据失真<span class="citation">（<a href="https://doing-meta.guide/references#ref-page2020investigating">Page et al. 2020</a>）</span>。</p>
<ul>
  <li><strong>引用偏倚</strong>（citation bias）　即使研究已经发表，结果为阴性或结论不明确的研究也较少被相关文献引用。因此，通过追溯参考文献等方式就更难找到这些研究。</li>
  <li><strong>时间滞后偏倚</strong>（time-lag bias）　结果为阳性的研究往往比结果不利的研究更早发表。这意味着，在近期完成的研究中，阳性结果通常已经可以查到，而未达到统计学显著性的结果可能尚未公开。</li>
  <li><strong>多重发表偏倚</strong>（multiple publication bias）　一项“成功”研究的结果更有可能见于多篇期刊论文，因此我们也更容易找到其中至少一篇。把同一项研究的结果拆分到多篇论文中报告的做法也称为“切香肠式发表”（salami slicing）。</li>
  <li><strong>语言偏倚</strong>（language bias）　在大多数学科中，研究结果主要以英语发表。用其他语言发表的文献更难被检索到，尤其是当研究者不借助翻译就无法读懂这些文献时。如果以英语发表的研究与以其他语言发表的研究存在系统性差异，就可能引入偏倚。</li>
  <li><strong>结局报告偏倚</strong>（outcome reporting bias）　许多研究，尤其是临床试验，会测量多个感兴趣的结局。有些研究者利用这一点，只报告结果为阳性的结局，舍弃那些不支持假设的结局。这也可能导致偏倚。严格说来，研究已经发表了，但由于作者没有报告不利的结果，我们的Meta分析仍会遗漏这些结果。</li>
</ul>
<p>我们可以把上述因未报告而产生的偏倚看作系统性因素，它们使我们更难找到已有的证据。然而，即使能纳入所有相关研究结果，我们的分析结果仍可能存在问题。研究者在分析和报告研究结果时采用的<strong>可疑研究实践</strong>（questionable research practices，QRPs）也可能导致偏倚<span class="citation">（<a href="https://doing-meta.guide/references#ref-simonsohn2020specification">Simonsohn, Simmons, and Nelson 2020</a>）</span>。</p>
<p>我们在第 <a href="https://doing-meta.guide/intro#pitfalls">1.3</a> 节已经介绍过“研究者自由度”的概念。所谓可疑研究实践，是指研究者滥用这些自由度，把结果“扭转”到自己期望的方向。遗憾的是，哪些做法算作可疑研究实践，目前尚无明确共识。不过，有几个例子经常被人们提及。</p>
<p>最为人熟知的可疑研究实践之一是 <strong>p-hacking</strong>，即不断调整分析方法，直到结果达到通常采用的显著性阈值 \(p&lt;\) 0.05。研究者可能调整剔除离群值的方式、亚组分析的做法或缺失数据的处理方法。</p>
<p>另一种可疑研究实践是 <strong>HARKing</strong><span class="citation">（<a href="https://doing-meta.guide/references#ref-kerr1998harking">Kerr 1998</a>）</span>，即<strong>在得知结果后才提出假设</strong>（hypothesizing after the results are known）。一种做法是把探索性分析中的发现说成研究开始时就已提出的假设。例如，研究者可能对同一个数据集进行多种检验，然后围绕所有达到统计学显著性的结果“编造”假设。这种做法有严重缺陷。例如，它会提高研究的错误发现率，从而增加得出虚假结论的风险。另一种做法是舍弃所有未获数据支持的假设，最终可能导致结局报告偏倚。</p>

<h2 id="addressing-pubbias"><span id="92-在-meta-分析中处理发表偏倚"></span><span id="sec-92"></span><span class="section-number">9.2</span> 在Meta分析中处理发表偏倚<a class="anchor" href="#addressing-pubbias" aria-label="链接到 9.2 在Meta分析中处理发表偏倚"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>显然，发表偏倚、其他报告偏倚和可疑研究实践都可能严重损害Meta分析的有效性。它们给我们带来了很大的挑战，因为在实际研究中，我们几乎不可能准确判断偏倚有多大，甚至连偏倚是否存在都很难确定。</p>
<p>开展Meta分析时，我们可以采用一些方法，在一定程度上降低结果因发表偏倚、报告偏倚和可疑研究实践而失真的风险。其中一些方法用于研究检索，另一些则是统计方法。</p>
<ul>
  <li><strong>研究检索</strong>　我们在第 <a href="https://doing-meta.guide/intro#study-search">1.4.3</a> 节讨论过如何检索符合条件的研究。如果存在发表偏倚，这一步尤其重要，因为仅检索已发表文献所获得的数据，可能无法充分代表全部证据。我们还可以检索<strong>灰色文献</strong>来缓解这一问题，包括学位论文、预印本、政府报告和会议论文集等。值得庆幸的是，预注册在许多学科中也日益普及。我们因此可以在 ICTRP 或 <strong>OSF Registries</strong> 等研究注册平台（见表 <a href="https://doing-meta.guide/intro#tab:bibdatabases">1.1</a>，第 <a href="https://doing-meta.guide/intro#study-search">1.4.3</a> 节）检索有未发表数据的研究，并询问作者能否提供尚未公开的数据<sup id="fnref37"><a href="#fn37" role="doc-noteref" aria-label="脚注 37">37</a></sup>。检索灰色文献有时既繁琐又令人沮丧，但值得付出这份努力。一项大型研究发现，纳入灰色文献和未发表文献有助于避免高估真实效应<span class="citation">（<a href="https://doing-meta.guide/references#ref-mcauley2000does">McAuley et al. 2000</a>）</span>。</li>
  <li><strong>统计方法</strong>　我们也可以用统计方法考察是否存在发表偏倚。这些方法都无法直接识别发表偏倚，但可以检验数据中某些可能提示发表偏倚的特征。有些方法还可以在校正发表偏倚后估计总体真实效应。</li>
</ul>
<p>本章将介绍几种评估和控制发表偏倚的常用<strong>统计</strong>方法。我们先从关注<strong>小样本研究效应</strong>（small-study effects）的方法谈起<span class="citation">（<a href="https://doing-meta.guide/references#ref-sterne2000publication">Sterne, Gavaghan, and Egger 2000</a>，<a href="https://doing-meta.guide/references#ref-schwarzer2015meta">Schwarzer, Carpenter, and Rücker 2015，第 5 章</a>，<a href="https://doing-meta.guide/references#ref-duval2005publication">Rothstein, Sutton, and Borenstein 2005，第 5 章</a>）</span>。这些方法都通过考察各项研究的精确度与观测效应量之间的关系来寻找发表偏倚的线索。</p>

<h3 id="small-study-effects"><span id="921-小样本研究效应方法"></span><span id="sec-921"></span><span class="section-number">9.2.1</span> 基于小样本研究效应的方法<a class="anchor" href="#small-study-effects" aria-label="链接到 9.2.1 基于小样本研究效应的方法"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>在Meta分析中，我们可以用多种基于小样本研究效应的方法来评估和校正发表偏倚。其中不少方法已沿用多年。顾名思义，这些方法尤其关注<strong>小样本研究</strong>。从统计学角度看，这指的是标准误较大的研究。这些方法假定，小样本研究更容易受到发表偏倚的影响。</p>
<p>这一假设基于以下三点考虑<span class="citation">（见 <a href="https://doing-meta.guide/references#ref-borenstein2011introduction">Borenstein et al. 2011，第 30 章</a>）</span>。</p>
<ol>
  <li>大样本研究需要投入大量资源和时间，因此无论结果是否具有统计学显著性，都很可能发表。</li>
  <li>样本量中等的研究未能发表的风险更高。不过，即使统计功效只有中等水平，往往也足以得到具有统计学显著性的结果。因此，只有部分此类研究会因为结果“不理想”（即未达到统计学显著性）而未能发表。</li>
  <li>小样本研究得出非显著结果的可能性最大，因此也最容易被搁置在“文件抽屉”里。在小样本研究中，只有非常大的效应才能达到统计学显著性。这意味着，在小样本研究中，只有效应量非常大的研究才会发表。</li>
</ol>
<p>由此可见，这些假设所描述的机制相当简单。按照这一解释，之所以存在发表偏倚，是因为只有达到统计学显著性的效应才会被发表。获得显著结果的概率随样本量增大而上升，因此小样本研究受发表偏倚的影响格外大。</p>

<h4 id="funnel-plot"><span id="9211-漏斗图"></span><span id="sec-9211"></span><span class="section-number">9.2.1.1</span> 漏斗图<a class="anchor" href="#funnel-plot" aria-label="链接到 9.2.1.1 漏斗图"><i class="fas fa-link" aria-hidden="true"></i></a></h4>
<p>我们在第 <a href="https://doing-meta.guide/effects#what-is-es">3.1</a> 节学过，一项研究的样本量与标准误密切相关。效应量的标准误越大，置信区间就越宽，效应也就越难达到统计学显著性。因此，我们有理由认为，小样本研究效应主要影响标准误较大的研究。</p>
<p>假设我们收集到的数据受到发表偏倚的影响。在这种情况下，我们可以预期，标准误较大的研究比标准误较小的研究有更大的效应量。这是因为那些效应较小的小样本研究没有得到统计学显著的结果，因而从未进入发表流程。我们自然也就没能将它们纳入Meta分析。</p>
<p>人们通常用<strong>漏斗图</strong>（funnel plot）考察小样本研究效应。漏斗图是一种散点图，横轴表示各项研究的观测效应量，纵轴表示反映标准误大小的指标。纵轴通常倒置，也就是说，图中位置越高，标准误就<strong>越小</strong>。</p>
<p>如果不存在发表偏倚，图中的数据点应该形成一个大致对称的倒漏斗，漏斗图也因此得名。图上部的研究（即标准误较小的研究）应当彼此靠近，离合并效应量也不远。到了图的下部，随着标准误增大，漏斗逐渐“张开”，效应量在合并效应左右两侧的分布也会更加分散。</p>
<p>回想一下我们在第 <a href="https://doing-meta.guide/effects#what-is-es">3.1</a> 节介绍的效应量的性质，以及在第 <a href="https://doing-meta.guide/pooling-es#fem">4.1.1</a> 节讨论固定效应模型时学到的内容（图 <a href="https://doing-meta.guide/pooling-es#fig:funnel1">4.1</a>），就更容易理解为什么各项研究对应的点会形成漏斗。标准误反映了一项研究的<strong>精确度</strong>。随着标准误减小，我们预期观测效应量能越来越好地估计真实效应量。标准误较大时，效应量估计的精确度较低，因而更容易大幅偏离总体中的真实效应。</p>
<p>下面我们亲手绘制一幅漏斗图，具体看看它是什么样子。<strong>{meta}</strong> 包中的 <code>meta::funnel</code><sup id="fnref38"><a href="#fn38" role="doc-noteref" aria-label="脚注 38">38</a></sup> 函数可以根据Meta分析对象绘制漏斗图。这里我们用Meta分析对象 <code>m.gen</code> 来绘图，并另外指定两个参数。<code>xlim</code> 控制横轴范围，<code>studlab</code> 则让函数在图中显示研究标签。<code>title</code> 函数用于给图形添加标题，放在 <code>meta::funnel</code> 之后调用。</p>
<p>我们用下面的代码绘图。</p>
<div class="r-example">
{% highlight r %}
# Load 'meta' package
library(meta)

# Produce funnel plot
meta::funnel(m.gen,
             xlim = c(-0.5, 2),
             studlab = TRUE)

# Add title
title("Funnel Plot (Third Wave Psychotherapies)")
{% endhighlight %}
</div>
<figure><a href="/assets/reading-notes/dmar-note-09/unnamed-chunk-212-1.png"><img src="/assets/reading-notes/dmar-note-09/unnamed-chunk-212-1.png" width="1536" height="1152" style="width:min(100%,637px)" alt="第三波心理治疗研究的漏斗图" loading="lazy"></a></figure>
<p>如前所述，漏斗图的横轴表示各项研究的效应量（这里用标准化均数差表示），纵轴表示标准误（由下到上从大到小）。为便于解读，图中还画出了理想的漏斗轮廓，表示我们预期各项研究会呈现的分布形态。漏斗中央的垂直线表示平均效应量。由于我们在生成 <code>m.gen</code> 时采用了随机效应模型，漏斗图也采用了随机效应模型的估计值。</p>
<p>如果不存在小样本研究效应，各项研究对应的点应该大致按图中的漏斗轮廓分布。我们的例子符合这一预期吗？不太符合。虽然标准误较小的研究确实更集中地分布在真实效应估计值附近，但整体来看，分布并不对称。这是因为图的右下角有三项效应量很大的小样本研究，分别来自 Shapiro、Kang 和 Danitz-Orsillo。</p>
<p>图的左下角却没有与之对应的研究。换句话说，图中缺少效应量很小甚至为负的小样本研究来“平衡”那些效应量很大的研究。另一个令人担忧的细节是，样本中精确度最高的那项研究，即 de Vibe 的研究，似乎也不太符合预期的漏斗形态。它的效应量比预期小得多。</p>
<p>总的来看，这组数据在漏斗图中呈现出的不对称分布<strong>可能</strong>提示存在发表偏倚。也许那三项小样本研究恰好得到了足够大的效应，因而达到了统计学显著性。还有一些标准误相近的研究，可能因为效应较小、未达到统计学显著性而没能发表。</p>
<p>要考察漏斗图的不对称分布与统计学显著性之间的关系，一个好办法是绘制<strong>轮廓增强漏斗图</strong>（contour-enhanced funnel plot）<span class="citation">（<a href="https://doing-meta.guide/references#ref-peters2008contour">Peters et al. 2008</a>）</span>。这类图有助于区分发表偏倚引起的不对称和其他原因引起的不对称。轮廓增强漏斗图用不同颜色标示各项研究的显著性水平。在 <code>meta::funnel</code> 函数中，将所需的显著性阈值传给 <code>contour</code> 参数，就能添加相应的轮廓。通常取 <code>0.9</code>、<code>0.95</code> 和 <code>0.99</code>，分别对应 \(p\) &lt; 0.1、0.05 和 0.01。我们还可以用 <code>col.contour</code> 参数指定各轮廓区域的颜色。最后，调用 <code>legend</code> 函数添加图例，说明不同颜色的含义。用 <code>x</code> 和 <code>y</code> 参数可以指定图例的位置，用 <code>legend</code> 参数设置标签，用 <code>fill</code> 参数指定填充颜色。</p>
<p>下面的代码实现了这些步骤。</p>
<div class="r-example">
{% highlight r %}
# Define fill colors for contour
col.contour = c("gray75", "gray85", "gray95")

# Generate funnel plot (we do not include study labels here)
meta::funnel(m.gen, xlim = c(-0.5, 2),
             contour = c(0.9, 0.95, 0.99),
             col.contour = col.contour)

# Add a legend
legend(x = 1.6, y = 0.01,
       legend = c("p < 0.1", "p < 0.05", "p < 0.01"),
       fill = col.contour)

# Add a title
title("Contour-Enhanced Funnel Plot (Third Wave Psychotherapies)")
{% endhighlight %}
</div>
<figure><a href="/assets/reading-notes/dmar-note-09/unnamed-chunk-214-1.png"><img src="/assets/reading-notes/dmar-note-09/unnamed-chunk-214-1.png" width="1536" height="1152" style="width:min(100%,562px)" alt="标出显著性区域的轮廓增强漏斗图" loading="lazy"></a></figure>
<p>现在，漏斗图中有三个着色区域。我们尤其关注 \(p&lt;\) 0.05 和 \(p&lt;\) 0.01 的区域，因为按惯例，落在这些区域内的效应量具有统计学显著性。</p>
<p>加上轮廓后，我们可以清楚地看到，那三项小样本研究虽然标准误很大，但效应都达到了统计学显著性。在标准误相近的研究中，只有一项的效应未达到统计学显著性。如果为了让漏斗图更对称而在左下角“填补”缺失的研究，这些研究要么落在图中的非显著区域，要么呈现出具有统计学显著性的负效应。</p>
<p>样本量较大的研究呈现出略有不同的分布。有几项研究的 \(p&gt;\) 0.05，效应的分布也没那么偏向一侧。值得注意的是，这几项研究虽然严格说来未达到统计学显著性，但除一项外，其余都很接近显著性阈值，即位于 0.1 \(&gt; p &gt;\) 0.05 的区域。也许这些研究在原论文中采用了不同的效应量计算方法，因而得到了具有统计学显著性的结果。另一种可能是，效应只要接近显著，就足以让研究发表。</p>
<p>总之，轮廓增强漏斗图支持了我们最初的推测。漏斗图的确不对称，这可能与发表偏倚有关。不过，解读漏斗图时务必谨慎，切忌草率下结论。我们要记住，发表偏倚只是漏斗图不对称的众多可能原因之一。</p>
<aside class="boxinfo">
<p><strong>漏斗图不对称的其他解释</strong></p>
<p>发表偏倚可能导致漏斗图不对称，以下几种相对“无害”的原因也可能产生类似的分布<span class="citation"><span class="citation">（<a href="https://doing-meta.guide/references#ref-page2020investigating">Page et al. 2020</a>）</span></span>。</p>
<ul>
  <li>研究间异质性也可能导致漏斗图不对称。漏斗图假定效应量的离散源于各项研究的抽样误差，却没有考虑到各项研究所估计的真实效应可能不同。</li>

  <li>小样本研究与大样本研究的实施过程可能有所不同，从而产生更大的效应。例如，在临床研究中，样本量较小时，更容易确保每位参与者都按原定方案接受治疗。在大样本研究中，这一点可能较难做到，导致<strong>治疗忠实度</strong>（treatment fidelity）降低，进而使效应减小。我们可以考察纳入研究的特征，判断这种解释是否合理。</li>

  <li>人们常常发现，质量较低的研究由于偏倚风险较高，往往得到更大的效应量。大样本研究需要投入更多资源，因而在方法上也可能更加严谨。即使不存在发表偏倚，这种差异也可能导致漏斗图不对称。</li>

  <li>最后，漏斗图不对称也完全可能只是偶然现象。</li>
</ul>
</aside>
<p>由此可见，目测漏斗图（包括轮廓增强漏斗图）就能发现一些警示信号，提示我们的结果可能受到发表偏倚的影响。</p>
<p>不过，仅凭目测解读漏斗图显然也有局限。不对称到什么程度才算“过于不对称”，并没有明确的判断标准，因此根据漏斗图作出的推断总带有一定的主观性。为此，我们可以用定量方法评估漏斗图是否存在不对称。接下来要介绍的 <strong>Egger 回归检验</strong>就是常用的方法。</p>

<h4 id="eggers-test"><span id="9212-egger-回归检验"></span><span id="sec-9212"></span><span class="section-number">9.2.1.2</span> Egger 回归检验<a class="anchor" href="#eggers-test" aria-label="链接到 9.2.1.2 Egger 回归检验"><i class="fas fa-link" aria-hidden="true"></i></a></h4>
<p>Egger 回归检验<span class="citation">（<a href="https://doing-meta.guide/references#ref-egger1997bias">Egger et al. 1997</a>）</span> 是一种常用的定量方法，用于检验漏斗图是否不对称。与目测漏斗图一样，它只能识别小样本研究效应，无法直接判断是否存在发表偏倚。这项检验基于以下简单线性回归模型。</p>
<div class="formula" id="eq:pub1">\[
\frac{\hat\theta_k}{SE_{\hat\theta_k}} = \beta_0 + \beta_1 \frac{1}{SE_{\hat\theta_k}}
\tag{9.1}
\]</div>
<p>式中的响应变量 \(y\) 是将Meta分析中各项研究的观测效应量 \(\hat\theta_k\) 分别除以各自的标准误得到的，所得数值就是 \(z\) 分数。根据这些分数，可以直接判断效应量是否具有统计学显著性。当 \(z \geq\) 1.96 或 \(\leq\) -1.96 时，效应具有统计学显著性（\(p&lt;\) 0.05）。我们以各项研究标准误的倒数（即研究的精确度）为预测变量，对这一响应变量进行回归分析。</p>
<p>进行 Egger 检验时，我们主要关注<strong>截距</strong> \(\beta_0\)，无须考察回归权重 \(\beta_1\) 的大小及其统计学显著性。为了评估漏斗图是否不对称，我们需要考察 \(\hat\beta_0\) 的大小，并检验它是否显著偏离零。如果截距显著偏离零，Egger 检验就提示漏斗图不对称。</p>
<p>为什么回归截距的大小能反映漏斗图是否不对称？在线性回归模型中，截距表示所有预测变量均为零时 \(y\) 的取值。本例的预测变量是研究的精确度，因此截距表示精确度为零时（即研究的标准误无限大时）预期的 \(z\) 分数。</p>
<p>如果不存在发表偏倚，我们预期 \(z\) 分数会在零附近波动。标准误极大的研究，其置信区间也极宽，因而几乎不可能达到 \(|z| \geq\) 1.96。然而，如果漏斗图因发表偏倚等原因而不对称，我们就会预期，效应量很大的小样本研究在数据中所占的比例会明显偏高。这样一来，精确度很低但 \(z\) 值大于或等于 1.96 的研究便会多得出乎意料。这种偏差会使精确度为零时 \(y\) 的预测值远大于零，从而使截距显著偏离零。</p>
<p>下面几幅图展示了漏斗图不对称如何影响 Egger 检验所用回归模型的斜率和截距。</p>
<div class="egger-panels">
<figure><a href="/assets/reading-notes/dmar-note-09/eggers-1_sep.png"><img src="/assets/reading-notes/dmar-note-09/eggers-1_sep.png" width="1152" height="960" style="width:min(100%,374px)" alt="对称漏斗图" loading="lazy"></a></figure>
<figure><a href="/assets/reading-notes/dmar-note-09/eggers-2_sep.png"><img src="/assets/reading-notes/dmar-note-09/eggers-2_sep.png" width="1152" height="960" style="width:min(100%,374px)" alt="漏斗图对称时的回归线，截距接近零" loading="lazy"></a></figure>
<figure><a href="/assets/reading-notes/dmar-note-09/eggers-3_sep.png"><img src="/assets/reading-notes/dmar-note-09/eggers-3_sep.png" width="1152" height="960" style="width:min(100%,374px)" alt="不对称漏斗图" loading="lazy"></a></figure>
<figure><a href="/assets/reading-notes/dmar-note-09/eggers-4_sep.png"><img src="/assets/reading-notes/dmar-note-09/eggers-4_sep.png" width="1152" height="960" style="width:min(100%,374px)" alt="漏斗图不对称时的回归线，截距高于零" loading="lazy"></a></figure>
</div>
<p>接下来，我们用 <code>m.gen</code> 中的数据拟合这个回归模型，看看会得到什么结果。在 <em>R</em> 中，可以从 <code>m.gen</code> 中提取原始数据，计算响应变量 <code>y</code> 和预测变量 <code>x</code>。下面的代码用管道（第 <a href="https://doing-meta.guide/discovering-r#data-transform">2.5.3</a> 节）和 <code>mutate</code> 函数完成这一步。这个函数来自 <strong>{tidyverse}</strong>。随后，我们用线性模型（<strong>l</strong>inear <strong>m</strong>odel）函数 <code>lm</code>，以 \(z\) 分数 <code>y</code> 为响应变量、精确度 <code>x</code> 为预测变量，拟合回归模型。最后，在管道末尾调用 <code>summary</code> 查看结果摘要。</p>
<div class="r-example">
{% highlight r %}
# Load required package
library(tidyverse)

m.gen$data %>%
  mutate(y = TE/seTE, x = 1/seTE) %>%
  lm(y ~ x, data = .) %>%
  summary()
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [...]
##
## Coefficients:
##             Estimate Std. Error t value Pr(&gt;|t|)
## (Intercept)   4.1111     0.8790   4.677 0.000252 ***
## x            -0.3407     0.1837  -1.855 0.082140 .
## ---
## Signif. codes:  0 ‘***’ 0.001 ‘**’ 0.01 ‘*’ 0.05 ‘.’ 0.1 ‘ ’ 1
##
## [...]</samp></pre>
</div>
<p>结果显示，回归模型的截距为 \(\hat\beta_0\) = 4.11，显著大于零（\(t\) = 4.677，\(p&lt;\) 0.001），提示漏斗图中的数据确实呈不对称分布。这一结果进一步支持了我们关于存在小样本研究效应的初步判断。不过，仍然无法确定这种分布模式是否由发表偏倚造成。</p>
<p>要进行 Egger 截距检验，更方便的做法是使用 <code>metabias</code> 函数。这个函数来自 <strong>{meta}</strong> 包。只需传入Meta分析对象，并将 <code>method.bias</code> 参数设为 <code>"linreg"</code> 即可。对 <code>m.gen</code> 调用这个函数，会得到与前面相同的结果。</p>
<div class="r-example">
{% highlight r %}
metabias(m.gen, method.bias = "linreg")
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## Review:     Third Wave Psychotherapies
##
## Linear regression test of funnel plot asymmetry
##
## Test result: t = 4.68, df = 16, p-value = 0.0003
## Bias estimate: 4.1111 (SE = 0.8790)
##
## Details:
## - multiplicative residual heterogeneity variance (tau^2 = 1.2014)
## - predictor: standard error
## - weight:    inverse variance
## - reference: Egger et al. (1997), BMJ</samp></pre>
</div>
<aside class="boxreport">
<p><strong>如何报告 Egger 检验结果</strong></p>
<p>报告 Egger 检验结果时，通常只需给出截距估计值及其 95% 置信区间，以及 \(t\) 值和 \(p\) 值。我们在 <strong>{dmetar}</strong> 包中提供了一个便于报告结果的函数 <code>eggers.test</code>。这个函数封装了 <code>metabias</code>，能以适合报告的格式返回 Egger 检验的结果。如果尚未安装 <strong>{dmetar}</strong>，可以<a href="https://raw.githubusercontent.com/MathiasHarrer/dmetar/master/R/eggers.test.R">在线查看该函数的源代码</a>。下面是一个例子。</p>
<div class="r-example">
{% highlight r %}
eggers.test(m.gen)
{% endhighlight %}
</div>
<div class="table-wrap" tabindex="0"><table class="data-table">
<thead>
<tr><th>\(~\)</th><th><code>Intercept</code></th><th><code>ConfidenceInterval</code></th><th><code>t</code></th><th><code>p</code></th></tr>
</thead>
<tbody>
<tr><td><code>Egger's test</code></td><td><code>4.111</code></td><td><code>2.347-5.875</code></td><td><code>4.677</code></td><td><code>0.00025</code></td></tr>
</tbody>
</table></div>
</aside>
<p><code>m.gen</code> 使用的效应量指标是经小样本偏倚校正的标准化均数差（SMD），即 Hedges’ \(g\)。有研究指出，对 SMD 进行 Egger 检验可能会提高假阳性率<span class="citation">（<a href="https://doing-meta.guide/references#ref-pustejovsky2019testing">J. E. Pustejovsky and Rodgers 2019</a>）</span>。这是因为同一项研究的标准化均数差与其标准误并不相互独立。</p>
<p>从组间 SMD 的标准误计算公式（公式 3.18，见第 <a href="https://doing-meta.guide/effects#b-group-smd">3.3.1.2</a> 节）中，很容易看出这一点。公式中包含 SMD 本身，因此研究的标准误会随观测效应量的大小而变化。换言之，SMD 与其标准误之间存在由计算公式本身造成的相关性。</p>
<p>Pustejovsky 和 Rodgers<span class="citation">（<a href="https://doing-meta.guide/references#ref-pustejovsky2019testing">2019</a>）</span> 建议，检验标准化均数差的漏斗图是否不对称时，可以使用修正后的标准误。具体做法是只保留原标准误公式的第一部分，这样公式中就不再含有观测效应量。修正后的计算公式如下。</p>
<div class="formula" id="eq:pub2">\[
SE^*_{\text{SMD}_{\text{between}}}= \sqrt{\frac{n_1+n_2}{n_1n_2}}
\tag{9.2}
\]</div>
<p>其中，\(SE^*_{\text{SMD}_{\text{between}}}\) 表示修正后的标准误。我们不妨检验一下，采用修正后的标准误进行 Egger 检验，是否仍会得到相同的结果。在下面的代码中，我们将每项研究各组的样本量加入原始数据集，计算修正后的标准误，再据此重新分析。</p>
<div class="r-example">
{% highlight r %}
# Add experimental (n1) and control group (n2) sample size
n1 <- c(62, 72, 44, 135, 103, 71, 69, 68, 95,
        43, 79, 61, 62, 60, 43, 42, 64, 63)

n2 <- c(51, 78, 41, 115, 100, 79, 62, 72, 80,
        44, 72, 67, 59, 54, 41, 51, 66, 55)

# Calculate modified SE
ThirdWave$seTE_c <- sqrt((n1+n2)/(n1*n2))

# Re-run 'metagen' with modified SE to get meta-analysis object
m.gen.c <- metagen(TE = TE, seTE = seTE_c,
                   studlab = Author, data = ThirdWave, sm = "SMD",
                   fixed = FALSE, random = TRUE,
                   method.tau = "REML", hakn = TRUE,
                   title = "Third Wave Psychotherapies")
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## Warning: Use argument 'common' instead of 'fixed' (deprecated).</samp></pre>
<pre class="output" aria-label="R 输出"><samp>## Warning: Use argument 'method.random.ci' instead of 'hakn' (deprecated).</samp></pre>
</div>
<div class="r-example">
{% highlight r %}
# Egger's test
metabias(m.gen.c, method = "linreg")
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## Review:     Third Wave Psychotherapies
##
## Linear regression test of funnel plot asymmetry
##
## Test result: t = 4.36, df = 16, p-value = 0.0005
## Bias estimate: 11.1903 (SE = 2.5667)
##
## Details:
## - multiplicative residual heterogeneity variance (tau^2 = 2.5334)
## - predictor: standard error
## - weight:    inverse variance
## - reference: Egger et al. (1997), BMJ</samp></pre>
</div>
<p>可以看到，虽然具体数值有所不同，但对结果的解释并未改变。这表明先前的发现具有一定的稳健性。</p>
<aside class="boxinfo">
<p><strong>在 <code>metabias</code> 中直接使用 Pustejovsky-Rodgers 方法</strong></p>
<p>在最新版 <strong>{meta}</strong> 中，<code>metabias</code> 函数也提供了一个选项，可用 Pustejovsky 和 Rodgers 提出的修正标准误公式进行 Egger 检验。将 <code>method.bias</code> 设为 <code>"Pustejovsky"</code> 即可启用这个选项。</p>
<p>使用这个选项的前提是，<strong>{meta}</strong> 生成的Meta分析对象已在 <code>n.e</code> 和 <code>n.c</code> 两个元素中分别保存了实验组和对照组的样本量。像上例中的 <code>metagen</code> 对象通常不含这些数据，因此需要手动添加。下面仍以Meta分析对象 <code>m.gen</code> 为例。</p>
<div class="r-example">
{% highlight r %}
m.gen$n.e = n1; m.gen$n.c = n2
metabias(m.gen, method.bias = "Pustejovsky")
{% endhighlight %}
</div>
<p>请注意，采用这一设置时，<code>metabias</code> 使用公式 <a href="#eq:pub5">(9.5)</a> 进行 Egger 检验，该公式与前面的公式 <a href="#eq:pub1">(9.1)</a> 等价。主要区别在于，<code>metabias</code> 将修正后的标准误用作模型的预测变量，以各纳入效应量的方差倒数为权重。</p>
<p>而在上面的例子中，我们在公式 <a href="#eq:pub1">(9.1)</a> 的两侧都使用了修正后的标准误。因此，按上面的方法得到的结果，与将 <code>method.bias</code> 设为 <code>"Pustejovsky"</code> 得到的结果不会完全一致。</p>
</aside>

<h4 id="peters-test"><span id="9213-peters-回归检验"></span><span id="sec-9213"></span><span class="section-number">9.2.1.3</span> Peters 回归检验<a class="anchor" href="#peters-test" aria-label="链接到 9.2.1.3 Peters 回归检验"><i class="fas fa-link" aria-hidden="true"></i></a></h4>
<p>标准化均数差与其标准误之间存在依赖关系。基于二分类结局数据的效应量与其标准误之间也存在这种数学关联，例如（对数）比值比（第 <a href="https://doing-meta.guide/effects#or">3.3.2.2</a> 节）、风险比（第 <a href="https://doing-meta.guide/effects#rr">3.3.2.1</a> 节）和比例（第 <a href="https://doing-meta.guide/effects#props">3.2.2</a> 节）。</p>
<p>为避免使用二分类结局的效应量数据时假阳性风险升高，可以采用 Peters 及其同事<span class="citation">（<a href="https://doing-meta.guide/references#ref-peters2006comparison">Peters et al. 2006</a>）</span> 提出的另一种回归检验。进行 Peters 检验时，我们以样本量的倒数为预测变量，对经过对数转换的效应量进行回归分析。</p>
<div class="formula" id="eq:pub3">\[
\log\psi_k =  \beta_0 + \beta_1\frac{1}{n_k}
\tag{9.3}
\]</div>
<p>式中，\(\log\psi_k\) 可以表示基于二分类结局数据的任一效应量（如比值比）经对数转换后的值，\(n_k\) 是第 \(k\) 项研究的总样本量。</p>
<p>需要注意的是，拟合这个回归模型时，我们根据每项研究 \(k\) 的样本量和事件数，分别赋予相应的权重 \(w_k\)。这样得到的<strong>加权</strong>线性回归与Meta回归模型相似，但并不完全相同（见第 <a href="/reading-notes/dmar-note-08/#metareg-model-fit">8.1.3</a> 节）。权重 \(w_k\) 的计算公式如下。</p>
<div class="formula" id="eq:pub4">\[
w_k = \frac{1}{\left(\dfrac{1}{a_k+c_k}+\dfrac{1}{b_k+d_k}\right)}
\tag{9.4}
\]</div>
<p>式中，\(a_k\) 为干预组的事件数，\(c_k\) 为对照组的事件数，\(b_k\) 和 \(d_k\) 分别为干预组和对照组的非事件数（见第 <a href="https://doing-meta.guide/effects#rr">3.3.2.1</a> 节）。Egger 回归检验通过截距检验漏斗图是否不对称，Peters 检验则使用 \(\beta_1\)。如果统计检验表明 \(\beta_1 \neq 0\)，我们就可以认为数据呈不对称分布。</p>
<p>如果已经使用 <code>metabin</code>（第 <a href="https://doing-meta.guide/pooling-es#pooling-or-rr">4.2.3.1</a> 节）或 <code>metaprop</code>（第 <a href="https://doing-meta.guide/pooling-es#pooling-props">4.2.6</a> 节）函数对二分类结局数据进行了Meta分析，就可以用 <code>metabias</code> 函数进行 Peters 检验。只需传入相应的Meta分析对象，并将 <code>"peters"</code> 作为 <code>method.bias</code> 参数的取值。下面，我们用 <code>m.bin</code> 对象来检验漏斗图是否不对称。这个对象是在第 <a href="https://doing-meta.guide/pooling-es#pooling-or-rr">4.2.3.1</a> 节创建的。</p>
<p>你可能还记得，这项Meta分析使用风险比作为汇总指标。</p>
<div class="r-example">
{% highlight r %}
metabias(m.bin, method.bias = "peters")
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## Review:     Depression and Mortality
##
## Linear regression test of funnel plot asymmetry
##
## Test result: t = -0.08, df = 16, p-value = 0.9368
## Bias estimate: -11.1728 (SE = 138.6121)
##
## Details:
## - multiplicative residual heterogeneity variance (tau^2 = 40.2747)
## - predictor: inverse of total sample size
## - weight:    inverse variance of average event probability
## - reference: Peters et al. (2006), JAMA</samp></pre>
</div>
<p>输出结果的结构与 Egger 检验相同。其中的 <code>based on sample size</code> 表明这项回归检验基于样本量，也就是说，使用的是 Peters 方法。检验结果无统计学显著性（\(t\) = -0.08，\(p\) = 0.94），未发现漏斗图不对称的证据。</p>
<aside class="boximportant">
<p><strong>漏斗图不对称检验的统计功效</strong></p>
<p>建议只在Meta分析纳入的研究数量充足时检验漏斗图是否不对称。如果研究数量较少，Egger 检验或 Peters 检验的统计功效可能不足以检出真实存在的不对称。通常建议仅在 \(K \geq 10\) 时进行这类检验<span class="citation"><span class="citation">（<a href="https://doing-meta.guide/references#ref-sterne2011recommendations">Sterne et al. 2011</a>）</span></span>。</p>
<p>默认情况下，如果Meta分析纳入的研究数量低于这一阈值，<code>metabias</code> 就会报错。调低函数中 <code>k.min</code> 参数的取值可以避免报错，但不建议这样做。</p>
</aside>

<h4 id="duval-and-tweedie"><span id="9214-duval-与-tweedie-的-trim-and-fill-方法"></span><span id="sec-9214"></span><span class="section-number">9.2.1.4</span> Duval 与 Tweedie 的剪补法（trim-and-fill）<a class="anchor" href="#duval-and-tweedie" aria-label="链接到 9.2.1.4 Duval 与 Tweedie 的剪补法（trim-and-fill）"><i class="fas fa-link" aria-hidden="true"></i></a></h4>
<p>到这里，我们已经学会了几种考察和检验Meta分析中小样本研究效应的方法。知道数据中可能存在发表偏倚固然重要，但我们更关心这种偏倚的<strong>大小</strong>。发表偏倚只让估计值略有偏差，还是已经大到足以改变我们对研究结果的解释？</p>
<p>简言之，我们需要一种方法来获得真实效应量的<strong>偏倚校正</strong>估计。不过，正如前面所说，我们无法直接测量发表偏倚，只能借助小样本研究效应这一替代指标。它可能<strong>提示</strong>存在发表偏倚。</p>
<p>因此，要获得校正后的效应估计，我们只能校正小样本研究效应，无法直接校正发表偏倚<strong>本身</strong>。如果效应量分布不对称确实是由发表偏倚造成的，那么校正这种不对称之后，所得估计值就能更好地反映考虑<strong>全部</strong>证据时的真实效应。</p>
<p>校正漏斗图不对称最常用的方法之一是 <strong>Duval 与 Tweedie 的剪补法（trim-and-fill）</strong><span class="citation">（<a href="https://doing-meta.guide/references#ref-duval2000trim">Duval and Tweedie 2000</a>）</span>。这种方法的思路很简单，即不断填补“缺失”的效应量，直到漏斗图恢复对称。用扩充后的数据集计算的合并效应量，就是校正小样本研究效应后的合并效应估计。这个简单的算法包括“修剪”和“填补”两个步骤<span class="citation">（<a href="https://doing-meta.guide/references#ref-schwarzer2015meta">Schwarzer, Carpenter, and Rücker 2015，第 5.3.1 节</a>）</span>。</p>
<ul>
  <li><strong>修剪</strong>。首先，识别漏斗图中的所有离群研究。在前面的例子中，这些研究就是散布在漏斗图右侧的所有小样本研究。接着，对这些研究进行<strong>修剪</strong>，即将它们暂时从分析中剔除，再用其余研究重新计算合并效应。这一步通常使用固定效应模型。</li>
  <li><strong>填补</strong>。接下来，将重新计算的合并效应视为所有效应量的中心。对每项被修剪的研究，都在漏斗图的另一侧填补一个与其结果呈镜像对称的效应量。例如，如果重新计算的平均效应为 0.5，某项被修剪研究的效应量为 0.8，那么对应的镜像研究的效应量就是 0.2。对所有被修剪的研究完成这一步后，漏斗图将大致恢复对称。然后，把被修剪的研究放回，加入填补的效应量，再用全部数据重新计算平均效应（通常采用随机效应模型）。所得结果就是校正后的合并效应量估计值。</li>
</ul>
<p>使用剪补法时要特别注意，研究间异质性很大时，这种方法无法给出可靠的结果<span class="citation">（<a href="https://doing-meta.guide/references#ref-peters2007performance">Peters et al. 2007</a>，<a href="https://doing-meta.guide/references#ref-terrin2003adjusting">Terrin et al. 2003</a>，<a href="https://doing-meta.guide/references#ref-simonsohn2014p">Simonsohn, Nelson, and Simmons 2014b</a>）</span>。如果各项研究的真实效应不同，即使是大样本研究也可能明显偏离平均效应。这些研究虽然不太可能受到发表偏倚的影响，也会被纳入修剪和填补的过程。很容易看出，这可能导致结果失效。</p>
<p>我们可以用 <code>trimfill</code> 函数对数据应用剪补法。这个函数来自 <strong>{meta}</strong> 包，默认设置很合理，因此只需传入Meta分析对象即可。这里仍然使用 <code>m.gen</code> 对象。不过在开始之前，我们先看看这项Meta分析中衡量异质性的 \(I^2\) 有多大。</p>
<div class="r-example">
{% highlight r %}
m.gen$I2
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [1] 0.6263947</samp></pre>
</div>
<p>结果显示，\(I^2\) = 63%，说明这项Meta分析存在相当大的异质性。考虑到剪补法在异质性较大的数据集中的局限，这一点可能会影响分析结果的可靠性。</p>
<p>因此，我们将进行两次剪补法分析。第一次纳入全部研究，第二次作为敏感性分析，剔除第 <a href="https://doing-meta.guide/heterogeneity#outliers">5.4</a> 节识别出的两项离群研究（第 3 项和第 16 项研究）。两次分析的结果分别保存为 <code>tf</code> 和 <code>tf.no.out</code>。</p>
<div class="r-example">
{% highlight r %}
# Using all studies
tf <- trimfill(m.gen)

# Analyze with outliers removed
tf.no.out <- trimfill(update(m.gen,
                             subset = -c(3, 16)))
{% endhighlight %}
</div>
<p>先来看看纳入全部研究时的分析结果。</p>
<div class="r-example">
{% highlight r %}
summary(tf)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## Review:     Third Wave Psychotherapies
##                              SMD             95%-CI %W(random)
## [...]
## Filled: Warnecke et al.   0.0520 [-0.4360;  0.5401]        3.8
## Filled: Song &amp; Lindquist  0.0395 [-0.4048;  0.4837]        4.0
## Filled: Frogeli et al.    0.0220 [-0.3621;  0.4062]        4.2
## Filled: Call et al.      -0.0571 [-0.5683;  0.4541]        3.8
## Filled: Gallego et al.   -0.0729 [-0.5132;  0.3675]        4.0
## Filled: Kang et al.      -0.6230 [-1.2839;  0.0379]        3.3
## Filled: Shapiro et al.   -0.8277 [-1.4456; -0.2098]        3.4
## Filled: DanitzOrsillo    -1.1391 [-1.8164; -0.4618]        3.3
##
## Number of studies combined: k = 26 (with 8 added studies)
##
##                         SMD           95%-CI    t p-value
## Random effects model 0.3428 [0.1015; 0.5841] 2.93  0.0072
##
## Quantifying heterogeneity:
##  tau^2 = 0.2557 [0.1456; 0.6642]; tau = 0.5056 [0.3816; 0.8150];
##  I^2 = 76.2% [65.4%; 83.7%]; H = 2.05 [1.70; 2.47]
##
## [...]
##
## Details on meta-analytical method:
## - Inverse variance method
## - Restricted maximum-likelihood estimator for tau^2
## - Q-profile method for confidence interval of tau^2 and tau
## - Hartung-Knapp adjustment for random effects model
## - Trim-and-fill method to adjust for funnel plot asymmetry</samp></pre>
</div>
<p>剪补法一共填补了八项研究。算法修剪并相应填补的研究中，既有先前识别出的离群研究，也有其他几项效应量相对较大的小样本研究。填补的效应量都很低，有些甚至是绝对值很大的负数。输出还给出了校正后的合并效应估计值 \(g=\) 0.34。这一效应仍具有统计学显著性，但比最初的估计值 \(g=\) 0.58（来自 <code>m.gen</code>）小得多。</p>
<p>现在，我们来比较一下剔除离群研究后的分析结果。</p>
<div class="r-example">
{% highlight r %}
summary(tf.no.out)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## Review:     Third Wave Psychotherapies
## [...]
##
## Number of studies combined: k = 22 (with 6 added studies)
##
##                         SMD           95%-CI    t p-value
## Random effects model 0.3391 [0.1904; 0.4878] 4.74  0.0001
##
## Quantifying heterogeneity:
##  tau^2 = 0.0421 [0.0116; 0.2181]; tau = 0.2053 [0.1079; 0.4671];
##  I^2 = 50.5% [19.1%; 69.7%]; H = 1.42 [1.11; 1.82]
## [...]</samp></pre>
</div>
<p>剔除离群研究后，\(g=\) 0.34，与之前的结果几乎完全相同。总体而言，剪补法提示，受小样本研究效应影响，这项Meta分析高估了合并效应（\(g=\) 0.58）。实际效应可能要小得多。这种高估很可能源于发表偏倚，但目前还无法确定。其他解释也有可能成立。如果是这样，剪补法得到的估计值就可能无效。</p>
<p>最后，我们还可以绘制包含填补研究的漏斗图。只需调用 <code>meta::funnel</code> 函数，将 <code>trimfill</code> 的输出传给它即可。下面的代码为两次剪补法分析（保留和剔除离群研究）分别绘制轮廓增强漏斗图，并用 <code>par</code> 函数将两幅图并排显示。</p>
<div class="r-example">
{% highlight r %}
# Define fill colors for contour
contour <- c(0.9, 0.95, 0.99)
col.contour <- c("gray75", "gray85", "gray95")
ld <- c("p < 0.1", "p < 0.05", "p < 0.01")

# Use 'par' to create two plots in one row (row, columns)
par(mfrow=c(1,2))

# Contour-enhanced funnel plot (full data)
meta::funnel(tf,
             xlim = c(-1.5, 2), contour = contour,
             col.contour = col.contour)
legend(x = 1.1, y = 0.01,
       legend = ld, fill = col.contour)
title("Funnel Plot (Trim & Fill Method)")

# Contour-enhanced funnel plot (outliers removed)
meta::funnel(tf.no.out,
            xlim = c(-1.5, 2), contour = contour,
            col.contour = col.contour)
legend(x = 1.1, y = 0.01,
       legend = ld, fill = col.contour)
title("Funnel Plot (Trim & Fill Method) - Outliers Removed")
{% endhighlight %}
</div>
<figure><a href="/assets/reading-notes/dmar-note-09/unnamed-chunk-228-1.png"><img src="/assets/reading-notes/dmar-note-09/unnamed-chunk-228-1.png" width="2304" height="960" style="width:min(100%,749px)" alt="保留和剔除离群值时剪补法所得的漏斗图" loading="lazy"></a></figure>
<p>在这两幅漏斗图中，空心圆代表填补的研究。</p>

<h4 id="pet-peese"><span id="9215-pet-peese"></span><span id="sec-9215"></span><span class="section-number">9.2.1.5</span> PET-PEESE<a class="anchor" href="#pet-peese" aria-label="链接到 9.2.1.5 PET-PEESE"><i class="fas fa-link" aria-hidden="true"></i></a></h4>
<p>Duval 与 Tweedie 的剪补法（trim-and-fill）提出得较早，可以说是校正小样本研究效应最常用的方法之一。不过，正如前面所说，剪补法仍有不少局限。要估计偏倚校正后的合并效应，还有其他方法可供选择。近年来，<strong>PET-PEESE</strong><span class="citation">（<a href="https://doing-meta.guide/references#ref-stanley2014meta">T. D. Stanley and Doucouliagos 2014</a>，<a href="https://doing-meta.guide/references#ref-stanley2008meta">T. D. Stanley 2008</a>）</span> 得到越来越广泛的应用，尤其是在心理学和教育学等常用标准化均数差（SMD）作为结局指标的研究领域。与前面介绍的方法一样，PET-PEESE 针对的是小样本研究效应，因为这种效应可能提示存在发表偏倚。</p>
<p>PET-PEESE 结合了两种方法，即<strong>精确度效应检验</strong>（precision-effect test，PET）和<strong>基于标准误的精确度效应估计</strong>（precision-effect estimate with standard error，PEESE）。先来看 PET。它采用一个简单的回归模型，以各项研究的效应量为因变量，以相应的标准误为预测变量。</p>
<div class="formula" id="eq:pub5">\[
\theta_k =  \beta_0 + \beta_1SE_{\theta_k}
\tag{9.5}
\]</div>
<p>这里也采用加权回归，与 Peters 检验相同。每项研究的权重 \(w_k\) 按常规固定效应Meta分析的方式计算，即取效应量方差的倒数。</p>
<div class="formula" id="eq:pub6">\[
w_k = \frac{1}{s_k^2}
\tag{9.6}
\]</div>
<p>值得注意的是，PET 所用的回归模型与 Egger 检验的回归模型等价。两者的主要区别在于，PET 公式用回归系数 \(\beta_1\) 衡量漏斗图的不对称程度，Egger 检验则用截距来衡量。</p>
<p>不过，在 PET 中，尽管 \(\beta_1\) 反映了漏斗图的不对称程度，我们关注的却是截距 \(\beta_0\)。这是因为上式中的截距代表所谓的<strong>极限效应</strong>（limit effect），即一项研究的<strong>标准误为零</strong>时的预期效应量。这相当于在没有抽样误差的情况下得到的观测效应量。我们知道，在其他条件相同的情况下，没有抽样误差 \(\epsilon_k\) 时测得的效应量就是真实总体效应。</p>
<p>PET 的思路是将标准误作为预测变量纳入模型，以<strong>控制</strong>小样本研究对结果的影响。理论上，这样得到的截距 \(\beta_0\) 就代表校正所有小样本研究效应后，Meta分析中的真实效应。</p>
<div class="formula" id="eq:pub7">\[
\hat\theta_{\text{PET}} = \hat\beta_{0_{\mathrm{PET}}}
\tag{9.7}
\]</div>
<p>PEESE 的公式与此非常相似，唯一的区别是使用标准误的<strong>平方</strong>（即效应量方差 \(s_k^2\)）作为预测变量。</p>
<div class="formula" id="eq:pub8">\[
\theta_k =  \beta_0 + \beta_1SE_{\theta_k}^2
\tag{9.8}
\]</div>
<p>研究权重 \(w_k\) 的计算公式保持不变。之所以对标准误取平方，是因为小样本研究报告的效应尤其容易被<strong>严重</strong>高估。一般认为，在统计功效较高的研究中，这个问题要轻得多。</p>
<p>当 \(\beta_0\) 所代表的真实效应为<strong>零</strong>时，PET 的表现最好。当真实效应<strong>不为零</strong>时，PEESE 的表现更好。因此，Stanley 和 Doucouliagos<span class="citation">（<a href="https://doing-meta.guide/references#ref-stanley2014meta">2014</a>）</span> 提议结合这两种方法，发挥各自的优势。由此得到的 PET-PEESE 方法选用 PET 或 PEESE 的截距 \(\beta_0\) 作为偏倚校正后的真实效应估计值。</p>
<p>选用 PET 还是 PEESE，取决于 PET 得到的截距大小。如果 PET 的截距 \(\beta_{0_{\text{PET}}}\) 在单侧检验（\(\alpha\) = 0.05）中显著大于零，就采用 PEESE 的截距作为真实效应量的估计值。如果 PET 的截距未显著大于零，就保留 PET 的估计值。</p>
<p>在 <em>R</em> 中，大多数回归模型采用双侧检验来判断回归系数是否具有统计学显著性，也就是不论方向如何，都检验回归系数 \(\beta\) 是否显著偏离零。要按 \(\alpha\) = 0.05 的单侧检验作判断，只要双侧检验的 \(p\) &lt; 0.1 且截距 \(\beta_0\) 的估计值大于零，就可以认定截距显著大于零<sup id="fnref39"><a href="#fn39" role="doc-noteref" aria-label="脚注 39">39</a></sup>。</p>
<p>因此，用 PET-PEESE 估计真实效应量的规则可以写成下式。</p>
<div class="formula" id="eq:pub9">\[
  \hat\theta_{\text{PET-PEESE}}=\begin{cases}
    \mathrm{P}(\beta_{0_{\text{PET}}} = 0) &lt;0.1~\mathrm{and}~\hat\beta_{0_{\text{PET}}} &gt; 0: &amp; \hat\beta_{0_{\text{PEESE}}}\\
    \text{else}: &amp; \hat\beta_{0_{\text{PET}}}.
  \end{cases}
  \tag{9.9}
\]</div>
<p>这条 if-else 规则初看可能有些难懂。我们用一个实例来说明，看看对Meta分析对象 <code>m.gen</code> 应用 PET-PEESE 后，得到的真实效应量估计值是多少。</p>
<p>目前 <strong>{meta}</strong> 尚未提供直接实现 PET-PEESE 的简便方法，因此我们用线性模型函数 <code>lm</code> 自己编写代码。拟合 PET 和 PEESE 模型之前，先把所需的变量放入一个数据框，命名为 <code>dat.petpeese</code>。其中最重要的变量当然是标准化均数差。无论最初用 <code>metacont</code> 还是 <code>metagen</code> 进行Meta分析，计算得到的各项研究的 SMD 都保存在Meta分析对象的 <code>TE</code> 中。</p>
<div class="r-example">
{% highlight r %}
# Build data set, starting with the effect size
dat.petpeese <- data.frame(TE = m.gen$TE)
{% endhighlight %}
</div>
<p>接下来需要效应量的标准误。对于 PET-PEESE，也建议使用 Pustejovsky 和 Rodgers<span class="citation">（<a href="https://doing-meta.guide/references#ref-pustejovsky2019testing">2019</a>，见第 <a href="#eggers-test">9.2.1.2</a> 节）</span> 提出的修正标准误<sup id="fnref40"><a href="#fn40" role="doc-noteref" aria-label="脚注 40">40</a></sup>。</p>
<p>因此，我们用修正后的公式计算标准误 <code>seTE_c</code>，使其与效应量本身不相关。我们也将这个变量存入 <code>dat.petpeese</code>，再添加一个变量 <code>seTE_c2</code>，用来保存修正标准误的<strong>平方</strong>，作为 PEESE 的预测变量。</p>
<div class="r-example">
{% highlight r %}
# Experimental (n1) and control group (n2) sample size
n1 <- c(62, 72, 44, 135, 103, 71, 69, 68, 95,
        43, 79, 61, 62, 60, 43, 42, 64, 63)

n2 <- c(51, 78, 41, 115, 100, 79, 62, 72, 80,
        44, 72, 67, 59, 54, 41, 51, 66, 55)

# Calculate modified SE
dat.petpeese$seTE_c <- sqrt((n1+n2)/(n1*n2))

# Add squared modified SE (= variance)
dat.petpeese$seTE_c2 <- dat.petpeese$seTE_c^2
{% endhighlight %}
</div>
<p>最后，还要计算每项研究的逆方差权重 <code>w_k</code>。这里同样用修正标准误的平方来估计方差。</p>
<div class="r-example">
{% highlight r %}
dat.petpeese$w_k <- 1/dat.petpeese$seTE_c^2
{% endhighlight %}
</div>
<p>现在，<code>dat.petpeese</code> 已包含为 PET 和 PEESE 拟合加权线性回归模型所需的全部变量。下面的代码分别拟合这两个模型，再用 <code>summary</code> 函数直接输出回归系数的估计值。结果如下。</p>
<div class="r-example">
{% highlight r %}
# PET
pet <- lm(TE ~ seTE_c, weights = w_k, data = dat.petpeese)
summary(pet)$coefficients
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>##              Estimate Std. Error   t value     Pr(&gt;|t|)
## (Intercept) -1.353476   0.443164 -3.054119 0.0075732464
## seTE_c      11.190288   2.566719  4.359764 0.0004862409</samp></pre>
</div>
<div class="r-example">
{% highlight r %}
# PEESE
peese <- lm(TE ~ seTE_c2, weights = w_k, data = dat.petpeese)
summary(peese)$coefficients
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>##               Estimate Std. Error   t value     Pr(&gt;|t|)
## (Intercept) -0.4366495  0.2229352 -1.958639 0.0678222117
## seTE_c2     33.3609862  7.1784369  4.647389 0.0002683009</samp></pre>
</div>
<p>要决定使用 PET 还是 PEESE，先看 PET 的结果。极限效应的估计值为 \(g\) = -1.35。虽然这一效应具有统计学显著性（\(p\) &lt; 0.10），但估计值远小于零，因此按规则应采用 PET 的估计值。</p>
<p>然而，PET 给出的偏倚校正后效应估计值 \(g\) = -1.35 并不太可信。这个数值意味着，所研究的这类干预实际上对我们关注的结局有很强的负面影响，甚至会造成严重危害。这种情况似乎不太可能。以治疗为目的的干预可能没有效果，但真正会造成严重危害的干预极为少见。</p>
<p>事实上，我们的结果反映了 PET-PEESE 的一个常见局限。它有时会<strong>过度校正</strong>数据中的偏倚，而且程度相当严重<span class="citation">（<a href="https://doing-meta.guide/references#ref-carter2019correcting">Carter et al. 2019</a>）</span>。本例似乎就是如此，尽管所有观测效应量都为正，校正后的效应量却远小于零。从输出的第二部分可以看出，PEESE 的估计值也为负，只是更接近零一些（\(g=\) -0.44）。</p>
<p>遇到这种情况时，最好不要把截距解释为真实效应量的点估计。我们只需说明，PET-PEESE 的结果提示，校正小样本研究效应后，所研究的这类干预<strong>没有效应</strong>。这实际上就是把 \(\hat\theta_{\mathrm{PET-PEESE}}\) 设为零，不再解释模型实际估计出的负效应量。</p>
<aside class="boximportant">
<p><strong>PET-PEESE 的局限</strong></p>
<p>PET-PEESE 可能会对合并效应量作系统性的过度校正。有时，即使完全不存在发表偏倚，它也会<strong>高估</strong>真实效应。总体来看，研究发现，当纳入的研究较少（\(K\) &lt; 20）且研究间异质性很高（\(I^2\) &gt; 80%）时，PET-PEESE 表现较差<span class="citation"><span class="citation">（<a href="https://doing-meta.guide/references#ref-stanley2017limitations">T. D. Stanley 2017</a>）</span></span>。</p>
<p>遗憾的是，纳入研究较少且异质性较高的Meta分析并不少见。这限制了 PET-PEESE 的适用范围，因此我们不建议将它作为校正小样本研究效应的<strong>唯一</strong>方法。不过，随着 PET-PEESE 在一些研究领域的应用日益广泛，了解这一方法及其用法仍然很有价值。</p>
</aside>
<aside class="boxinfo">
<p><strong>用 <code>rma.uni</code> 代替 <code>lm</code> 实现 PET-PEESE</strong></p>
<p>在前面的实例中，我们用 <code>lm</code> 函数结合各项研究的权重实现了 PET-PEESE。这种做法虽然常见，但仍有争议。</p>
<p>用 <code>lm</code> 拟合的加权回归模型与用 <code>rma.uni</code> 等函数拟合的Meta回归模型之间，有一个细微却关键的区别。<code>lm</code> 采用<strong>乘性误差模型</strong>，而Meta分析函数通常采用<strong>加性误差模型</strong>。这里不展开讨论技术细节。关于两者的区别，Wolfgang Viechtbauer 写了一篇很好的<a href="https://www.metafor-project.org/doku.php/tips:rma_vs_lm_lme_lmer">说明文档</a>，有兴趣的读者可以参阅。</p>
<p>需要记住的是，<code>lm</code> 模型假定各项研究的抽样方差共用一个比例常数，因此并不完全适合Meta分析数据。建议用 <code>rma.uni</code> 等函数代替 <code>lm</code> 来实现 PET-PEESE，至少可以用这种方法做敏感性分析。具体做法是运行 <code>rma.uni</code> 时，在 <code>mods</code> 参数中加入调节变量 \(SE_{\theta_k}^{(2)}\)。以 PET 为例，代码如下。</p>
<div class="r-example">
{% highlight r %}
rma.uni(TE, seTE^2, mods = ~seTE, data = dat, method = "FE")
{% endhighlight %}
</div>
</aside>

<h4 id="rucker-ma"><span id="9216-rücker-的极限-meta-分析方法"></span><span id="sec-9216"></span><span class="section-number">9.2.1.6</span> Rücker 的极限Meta分析方法<a class="anchor" href="#rucker-ma" aria-label="链接到 9.2.1.6 Rücker 的极限Meta分析方法"><i class="fas fa-link" aria-hidden="true"></i></a></h4>
<p>要估计校正后的效应量，还可以采用 Rücker 等人<span class="citation">（<a href="https://doing-meta.guide/references#ref-rucker2011treatment">2011</a>）</span> 提出的<strong>极限Meta分析</strong>（limit meta-analysis）。与 PET-PEESE 相比，这种方法更为精细，计算也更复杂。因此，这里我们着重了解它的基本思路，把繁重的计算交给 <em>R</em> 完成。</p>
<p>Rücker 的思路是建立一个Meta分析模型，明确将小样本研究效应造成的偏倚纳入其中。先来回顾一下随机效应Meta分析的公式。</p>
<div class="formula" id="eq:pub10">\[
\hat\theta_k = \mu + \epsilon_k+\zeta_k
\tag{9.10}
\]</div>
<p>其中，\(\hat\theta_k\) 是第 \(k\) 项研究的观测效应量，\(\mu\) 是真实总体效应量，\(\epsilon_k\) 是抽样误差，\(\zeta_k\) 则表示研究间异质性造成的偏离程度。</p>
<p>极限Meta分析在此基础上扩展了模型。当存在小样本研究效应时，各项研究的效应量与标准误并不相互独立，模型需要考虑这一点。之所以作此假设，是因为发表偏倚对小样本研究的影响尤其大，因而小样本研究的效应量会大于大样本研究的效应量。Rücker 的方法在模型中引入一个新项 \(\theta_{\text{Bias}}\) 来表示这种偏倚。模型假设 \(\theta_{\text{Bias}}\) 与 \(\epsilon_k\) 和 \(\zeta_k\) 存在交互作用，且偏倚随 \(\epsilon_k\) 的增大而增大。调整后的公式如下。</p>
<div class="formula" id="eq:pub11">\[
\hat\theta_k = \mu_* + \theta_{\text{Bias}}(\epsilon_k+\zeta_k)
\tag{9.11}
\]</div>
<p>需要注意的是，上式中的 \(\mu_*\) 已不再代表真实总体效应量。它是一个全局均值，除非 \(\theta_{\text{Bias}}=\) 0，否则在“标准”的随机效应Meta分析中找不到与之直接对应的量。</p>
<p>下一步的思路与上一节介绍的 PET-PEESE 类似。我们在上式中假设各项研究的效应量估计越来越精确，也就是各自的抽样误差 \(\epsilon_k\) 趋近于零。这样一来，\(\epsilon_k\) 最终就会从方程中消失。</p>
<div class="formula" id="eq:pub12">\[
\mathrm{E}(\hat\theta_k) \rightarrow \mu_{*} + \theta_{\text{Bias}}\zeta_k ~ ~ ~ ~ \text{as} ~ ~ ~ ~ \epsilon_k \rightarrow 0.
\tag{9.12}
\]</div>
<p>式中，\(\mathrm{E}(\hat\theta_k)\) 表示 \(\hat\theta_k\) 在 \(\epsilon_k\) 趋近于零时的<strong>期望值</strong>。刚刚推导出的就是“极限Meta分析”的公式。它排除了标准误较大的研究对结果的扭曲，从而给出校正后的效应估计值。由于 \(\zeta_k\) 通常用研究间异质性方差 \(\tau^2\) 或其平方根（即异质性标准差 \(\tau\)）来表示，我们可以在式中用后者替换 \(\zeta_k\)，得到下式。</p>
<div class="formula" id="eq:pub13">\[
\hat\theta_{*} =  \mu_* + \theta_{\mathrm{Bias}}\tau
\tag{9.13}
\]</div>
<p>其中，\(\hat\theta_*\) 表示校正小样本研究效应后的<strong>合并</strong>效应量估计值。Rücker 的方法采用最大似然法估计式中的参数，包括真实效应量的“收缩”估计值 \(\hat\theta_*\)。此外，我们还可以计算研究层面的效应量收缩估计值 \(\hat\theta_{&#123;*}_k}\)。对每项研究 \(k\)，计算公式如下。</p>
<div class="formula">\[
\hat\theta_{&#123;*}_k} =  \mu_* + \sqrt{\dfrac{\tau^2}{SE^2_k + \tau^2}}(\hat\theta_k - \mu_*)
\]</div>
<p>式中，\(SE^2_k\) 表示第 \(k\) 项研究标准误的平方（即观测方差），\(\hat\theta_k\) 是原始观测效应量<sup id="fnref41"><a href="#fn41" role="doc-noteref" aria-label="脚注 41">41</a></sup>。</p>
<p>与 PET-PEESE 相比，Rücker 的极限Meta分析有一个优势，即模型中明确纳入了异质性方差 \(\tau^2\)。另一个更实际的优点是，可以在 <em>R</em> 中直接调用 <code>limitmeta</code> 函数进行极限Meta分析。该函数包含在 <strong>{metasens}</strong> 包中<span class="citation">（<a href="https://doing-meta.guide/references#ref-metasens">Schwarzer, Carpenter, and Rücker 2020</a>）</span>。</p>
<p>由于 <strong>{metasens}</strong> 和 <strong>{meta}</strong> 由同一研究团队开发，两者通常可以很好地配合使用。例如，要对Meta分析对象 <code>m.gen</code> 进行极限Meta分析，只需在调用 <code>limitmeta</code> 时将它作为第一个参数传入。</p>
<div class="r-example">
{% highlight r %}
# Install 'metasens', then load from library
library(metasens)

# Run limit meta-analysis
limitmeta(m.gen)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## Results for individual studies
## (left: original data; right: shrunken estimates)
##
##                           SMD        95%-CI      SMD        95%-CI
## Call et al.              0.70 [ 0.19; 1.22]    -0.05 [-0.56; 0.45]
## Cavanagh et al.          0.35 [-0.03; 0.73]    -0.09 [-0.48; 0.28]
## DanitzOrsillo            1.79 [ 1.11; 2.46]     0.34 [-0.33; 1.01]
## de Vibe et al.           0.18 [-0.04; 0.41]     0.00 [-0.22; 0.23]
## Frazier et al.           0.42 [ 0.13; 0.70]     0.13 [-0.14; 0.42]
## Frogeli et al.           0.63 [ 0.24; 1.01]     0.13 [-0.25; 0.51]
## Gallego et al.           0.72 [ 0.28; 1.16]     0.09 [-0.34; 0.53]
## Hazlett-Stevens &amp; Oren   0.52 [ 0.11; 0.94]    -0.00 [-0.41; 0.40]
## Hintz et al.             0.28 [-0.04; 0.61]    -0.05 [-0.38; 0.26]
## Kang et al.              1.27 [ 0.61; 1.93]     0.04 [-0.61; 0.70]
## Kuhlmann et al.          0.10 [-0.27; 0.48]    -0.29 [-0.67; 0.08]
## Lever Taylor et al.      0.38 [-0.06; 0.84]    -0.18 [-0.64; 0.26]
## Phang et al.             0.54 [ 0.06; 1.01]    -0.11 [-0.59; 0.36]
## Rasanen et al.           0.42 [-0.07; 0.93]    -0.25 [-0.75; 0.25]
## Ratanasiripong           0.51 [-0.17; 1.20]    -0.48 [-1.17; 0.19]
## Shapiro et al.           1.47 [ 0.86; 2.09]     0.26 [-0.34; 0.88]
## Song &amp; Lindquist         0.61 [ 0.16; 1.05]     0.00 [-0.44; 0.44]
## Warnecke et al.          0.60 [ 0.11; 1.08]    -0.09 [-0.57; 0.39]
##
## Result of limit meta-analysis:
##
##  Random effects model     SMD            95%-CI     z     pval
##     Adjusted estimate -0.0345 [-0.3630; 0.2940] -0.21   0.8367
##   Unadjusted estimate  0.5771 [ 0.3782; 0.7760] -0.21 &lt; 0.0001
## [...]</samp></pre>
</div>
<p>输出首先列出每项研究的原始估计值（左侧）和收缩估计值（右侧）。可以看到，校正后的效应量明显小于观测效应量，有些甚至变成了负值。输出的第二部分给出了校正后的合并效应估计值 \(g=\) -0.03，表明校正小样本研究效应后，总体效应接近零。</p>
<p>如果这些小样本研究效应确实由发表偏倚引起，这个结果就会令人沮丧。它意味着我们最初的发现完全是个假象，选择性发表掩盖了这种治疗实际无效的事实。不过，我们仍很难证明，数据中的小样本研究效应完全由发表偏倚造成。</p>
<p>我们也可以为极限Meta分析绘制漏斗图，只需将 <code>limitmeta</code> 的结果传给 <code>funnel.limitmeta</code> 函数。生成的漏斗图与 <code>meta::funnel</code> 绘制的漏斗图相比，只多了一条<strong>灰色曲线</strong>。纵轴上的标准误为零时，曲线对应的横坐标表示校正后的平均效应量。随着标准误增大，这条曲线也显示出小样本研究效应造成的偏倚如何逐渐增大。</p>
<p>为 <code>limitmeta</code> 对象绘制漏斗图时，将 <code>shrunken</code> 参数设为 <code>TRUE</code>，还可以在图中显示各项研究的效应量收缩估计值。绘制这两幅图的代码如下。</p>
<div class="r-example">
{% highlight r %}
# Create limitmeta object
lmeta <- limitmeta(m.gen)

# Funnel with curve
funnel.limitmeta(lmeta, xlim = c(-0.5, 2))

# Funnel with curve and shrunken study estimates
funnel.limitmeta(lmeta, xlim = c(-0.5, 2), shrunken = TRUE)
{% endhighlight %}
</div>
<figure><a href="/assets/reading-notes/dmar-note-09/unnamed-chunk-238-1.png"><img src="/assets/reading-notes/dmar-note-09/unnamed-chunk-238-1.png" width="2496" height="960" style="width:min(100%,749px)" alt="极限Meta分析的拟合曲线和各项研究收缩后的效应" loading="lazy"></a></figure>
<p>需要注意的是，除了使用标准化均数差的Meta分析，<code>limitmeta</code> 也适用于 <strong>{meta}</strong> 包生成的其他各类Meta分析对象。例如，<code>m.bin</code> 以风险比为汇总指标。我们来看看它校正后的效应量是多少。</p>
<div class="r-example">
{% highlight r %}
limitmeta(m.bin)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## Result of limit meta-analysis:
##
##  Random effects model     RR           95%-CI    z     pval
##     Adjusted estimate 2.2604 [1.8066; 2.8282] 7.13 &lt; 0.0001
##   Unadjusted estimate 2.0217 [1.5786; 2.5892] 7.13 &lt; 0.0001</samp></pre>
</div>
<p>在这项分析中，原始估计值与校正后的估计值基本一致。这并不令人意外，因为 Peters 检验（第 <a href="#peters-test">9.2.1.3</a> 节）已经提示，小样本研究效应在这项Meta分析中的作用似乎很小。</p>

<h3 id="p-curve"><span id="922-p-curve"></span><span id="sec-922"></span><span class="section-number">9.2.2</span> P-curve<a class="anchor" href="#p-curve" aria-label="链接到 9.2.2 P-curve"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>前面我们介绍了多种通过考察小样本研究效应来评估发表偏倚风险的方法。尽管具体做法不同，这些方法都基于同一观点，即选择性报告会使研究的效应量取决于其样本量。我们假定，标准误较大、精确度较低的研究，其平均效应量高于大样本研究。这是因为在小样本研究中，只有效应量非常大的研究才会发表，其余的则留在了文件抽屉里。</p>
<p>这种“理论”听起来很直观，但也有人认为，它没有完全抓住问题的关键。小样本研究效应方法假定，发表偏倚是由<strong>效应量</strong>驱动的。更符合实际的看法可能是，发表偏倚通过 \(p\) <strong>值</strong>起作用。在实践中，通常只有当 \(p&lt;\) 0.05 时，人们才认为研究结果值得发表。</p>
<p>正如前面提到的，科研是由<strong>人</strong>来做的，因此和生活中的许多其他活动一样，也会受到金钱和声望的影响。那句臭名昭著的“\(p\) 值不显著，博士学位就没着落”很能说明这一点。研究者往往承受着巨大的外部压力，要“做出”小于 0.05 的 \(p\) 值。他们知道，能否达到这一显著性阈值，可能决定研究能否发表，以及人们是否认为这项研究取得了“成功”。这些激励因素或许可以解释，为什么已发表文献中的阴性结果和未达到统计学显著性的结果越来越少<span class="citation">（<a href="https://doing-meta.guide/references#ref-fanelli2012negative">Fanelli 2012</a>）</span>。</p>
<p>可以说，小样本研究效应方法<strong>间接</strong>反映了发表偏倚的形成机制。选择性报告的确可能使样本量较小的研究呈现出更大的效应。之所以如此，只是因为效应很大时，更有可能得到对应于 \(p&lt;\) 0.05 的检验统计量。对于小样本研究效应方法而言，一项 \(p=\) 0.049 的研究和一项 \(p\) 值为 0.051 的研究几乎没有区别。然而在实践中，这一点微小的差别对研究者来说却可能有天壤之别。</p>
<p>接下来，我们将介绍一种称为 <strong>p-curve</strong> 的方法。这种方法把 \(p\) 值视为驱动发表偏倚的主要因素<span class="citation">（<a href="https://doing-meta.guide/references#ref-simonsohn2014p">Simonsohn, Nelson, and Simmons 2014b</a>, <a href="https://doing-meta.guide/references#ref-simonsohn2014es">2014a</a>，<a href="https://doing-meta.guide/references#ref-simonsohn2015better">Simonsohn, Simmons, and Nelson 2015</a>）</span>。它的独特之处在于，只考察达到<strong>统计学显著性</strong>的效应量及其 \(p\) 值的分布。借助这种方法，我们既可以评估Meta分析数据背后是否存在真实效应，也可以估计这一效应有多大。重要的是，它还明确控制了 \(p\)-hacking 等可疑研究实践的影响，而小样本研究效应方法并未对此加以控制。</p>
<p>p-curve 是一种相对较新的方法，最初是为了应对近年来社会科学领域的“可重复性危机”而提出的<span class="citation">（<a href="https://doing-meta.guide/references#ref-ioannidis2005most">Ioannidis 2005</a>，<a href="https://doing-meta.guide/references#ref-open2015estimating">Open Science Collaboration et al. 2015</a>，<a href="https://doing-meta.guide/references#ref-mcnutt2014reproducibility">McNutt 2014</a>）</span>。这场危机源于人们发现，许多看似已有充分依据的研究结论其实并不成立，研究者无法在一系列重复研究中重现这些结果。由于发表偏倚可能是重复研究失败的一个合理解释，人们重新开始关注检测发表偏倚的方法。若未能充分控制选择性报告的影响，Meta分析可能只是重现了已发表文献中原本就存在的偏倚。</p>
<p>提出 p-curve 的另一个原因是，常规的发表偏倚分析方法存在一些不足，尤其是 Duval 与 Tweedie 的剪补法（trim-and-fill）。Simonsohn 及其同事<span class="citation">（<a href="https://doing-meta.guide/references#ref-simonsohn2014es">2014a</a>）</span> 发现，剪补法通常只能将效应估计值<strong>小幅</strong>下调，而且即使所分析的数据背后根本不存在真实效应，该方法也常常无法识别这一点。</p>
<p>顾名思义，p-curve 以 \(p\) 值曲线为基础。\(p\)-curve 类似于直方图，显示一项Meta分析中分别有多少项研究的 \(p&lt;\) 0.05、\(p&lt;\) 0.04、\(p&lt;\) 0.03，依此类推。p-curve 方法认为，这幅 \(p\) 值直方图的形状取决于各项研究的样本量，更重要的是，还取决于数据背后的<strong>真实</strong>效应量。</p>
<p>为了说明这一点，我们模拟了 9 项Meta分析的结果。为了让分布特征清晰可见，我们让每项模拟的Meta分析都包含多达 \(K=\) 10\(^{\text{5}}\) 项研究。在这 9 次模拟中，我们为单项研究设定了不同的样本量（从 \(n=\) 20 到 \(n=\) 100）和不同的真实效应量（从 \(\theta=\) 0 到 0.5）。我们假定，同一项Meta分析中的所有研究都共享一个真实效应量，即效应服从固定效应模型。随后，我们提取模拟中所有达到统计学显著性的效应量所对应的 \(p\) 值，绘制成直方图，结果见下图。</p>
<figure id="fig:pcurve"><a href="/assets/reading-notes/dmar-note-09/pcurve-1.png"><img src="/assets/reading-notes/dmar-note-09/pcurve-1.png" width="2304" height="1728" style="width:min(100%,599px)" alt="研究样本量和真实效应量不同时的 p-curve" loading="lazy"></a><figcaption>图 9.1　不同研究样本量和真实效应下的 p-curve。</figcaption></figure>
<p>第一行展示了不存在真实效应时，达到统计学显著性的 \(p\) 值如何分布。可以看到，无论单项研究的样本量有多大，三次模拟呈现的分布特征都相同。在这三个例子中，\(p\) 值看起来都分布得很均匀，刚刚达到显著性水平的 \(p=\) 0.04 与 \(p=\) 0.01 似乎同样常见。这样平坦的 \(p\)-curve 出现在数据背后不存在真实效应时，即 \(\theta = 0\) 这一<strong>零假设</strong>成立时。</p>
<p>在这种情况下，我们假定 \(p\) 值服从<strong>均匀分布</strong>，即每个 \(p\) 值出现的可能性都相同。即使零假设（\(\theta = 0\)）成立，我们仍可能偶然得到具有统计学显著性的效应量。这就产生了<strong>假阳性</strong>，也称为 \(\alpha\) 错误。这种情况不太可能发生，而且我们确切地知道它的<strong>发生概率有多低</strong>。由于效应量为零时 \(p\) 值服从均匀分布，我们预计其中有 5% 会小于 0.05。这恰好对应于假设检验中常用来拒绝零假设的显著性水平 \(\alpha=\) 0.05。</p>
<p>第二行和第三行的 \(p\)-curve 看起来则完全不同。在这些例子中，零假设不成立，数据背后存在真实效应，因此 \(p\) 值呈<strong>右偏</strong>分布。当数据反映了真实效应时，高度显著的效应量（如 \(p=\) 0.01）比勉强达到显著性水平的效应量（如 \(p=\) 0.049）更常见。随着真实效应量和研究样本量增大，右偏也越来越明显。</p>
<p>不过，即便Meta分析中各项研究的统计功效严重不足，\(p\)-curve 仍会呈现右偏。例如，每项研究只有 \(n=\) 20 名参与者，却要检出 \(\theta=\) 0.2 的小效应。这说明 \(p\)-curve 对真实效应量的变化非常敏感。存在真实效应时，我们往往只需查看达到统计学显著性的 \(p\) 值的分布，就能发现这一效应。</p>
<p>现在，设想一下，如果研究者对结果进行了 \(p\)-hacking，\(p\)-curve 会是什么样子。通常，当结果尚未达到显著性水平却已<strong>接近</strong>这一阈值时，分析者就会开始进行 \(p\)-hacking。他们会调整分析细节，直至得到小于 0.05 的 \(p\) 值。既然这已经足以让结果发表，接下来也就不会再进行 \(p\)-hacking。不难想象，若 \(p\)-hacking 十分普遍，就会出现<strong>左偏</strong>的 \(p\)-curve，略低于 0.05 的 \(p\) 值所占比例过高，而高度显著的结果所占比例偏低。</p>
<p>总之，我们可以把 \(p\)-curve 作为诊断工具，用来评估是否存在发表偏倚和 \(p\)-hacking。接下来要讨论的 p-curve <strong>分析</strong>，是一组基于经验 \(p\)-curve 的统计检验。值得注意的是，这些检验都不直接检验发表偏倚本身。该方法试图回答的是，数据是否具有<strong>证据价值</strong>。这或许正是我们在Meta分析中最关心的问题。我们想确认，估计出的效应并非选择性报告造成的假象。p-curve 恰好可以帮助我们判断，研究发现反映的是真实存在的效应，还是用一句略显夸张的话来说，只是“一个充满喧哗与骚动、却毫无意义的故事”。</p>

<h4 id="testing-for-evidential-value"><span id="9221-证据价值检验"></span><span id="sec-9221"></span><span class="section-number">9.2.2.1</span> 证据价值检验<a class="anchor" href="#testing-for-evidential-value" aria-label="链接到 9.2.2.1 证据价值检验"><i class="fas fa-link" aria-hidden="true"></i></a></h4>
<p>为了评估数据是否具有证据价值，p-curve 采用两类检验，即<strong>右偏检验</strong>和 <strong>33% 功效检验</strong>（后者可视为对 \(p\)-curve 平坦性的检验）。我们先来看右偏检验。前面已经提到，\(p\)-curve 的右偏程度取决于各项研究的样本量和真实效应。因此，如果能通过检验确认Meta分析的 \(p\)-curve 是否显著右偏，就会很有帮助。如果达到统计学显著性的 \(p\) 值的分布显著右偏，就提示研究结果确实反映了真实效应。</p>

<h5 id="test-for-right-skewness"><span id="92211-右偏检验"></span><span id="sec-92211"></span><span class="section-number">9.2.2.1.1</span> 右偏检验<a class="anchor" href="#test-for-right-skewness" aria-label="链接到 9.2.2.1.1 右偏检验"><i class="fas fa-link" aria-hidden="true"></i></a></h5>
<p>为了检验右偏，p-curve 方法首先使用<strong>二项检验</strong>。这类检验适用于服从二项分布的数据。如果结果可以分为两类（如成功或失败、正面或反面、是或否），我们就可以假定其中一类结果出现的次数服从二项分布。其中，\(p\) 表示一类结果出现的概率，\(q = 1-p\) 表示另一类结果出现的概率。</p>
<p>要进行二项检验，我们需要将 \(p\)-curve 分成两部分。先统计小于 0.025 的 \(p\) 值有多少个，再统计大于 0.025 但仍达到统计学显著性的 \(p\) 值有多少个。由于 \(p\)-curve 中的取值范围为 0 到 0.05，这实际上是以 <strong>x</strong> 轴的中点为分界。如果 \(p\)-curve 确实右偏，我们预期这两组 \(p\) 值的个数会有所不同。因为得到小于 0.025 的结果的概率 \(p\)，要明显高于得到大于 0.025 的结果的概率 \(q\)。</p>
<p>假设我们的 \(p\)-curve 包含 8 个值，其中 7 个小于 0.025。我们可以使用 <code>binom.test</code> 函数在 <em>R</em> 中检验，在“较小和较大的 \(p\) 值出现的可能性相同”这一零假设成立时，得到这样一组数据的可能性有多大<sup id="fnref42"><a href="#fn42" role="doc-noteref" aria-label="脚注 42">42</a></sup>。</p>
<p>由于我们假定较小的 \(p\) 值出现的频率高于较大的 \(p\) 值，因此可以将 <code>alternative</code> 参数设为 <code>"greater"</code>，进行单侧检验。</p>
<div class="r-example">
{% highlight r %}
k <- 7   # number of studies p<0.025
n <- 8   # total number of significant studies
p <- 0.5 # assumed probability of k (null hypothesis)

binom.test(k, n, p, alternative = "greater")$p.value
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [1] 0.03515625</samp></pre>
</div>
<p>可以看到，二项检验的结果具有统计学显著性（\(p&lt;\) 0.05）。这意味着，在这个例子中，较小的 \(p\) 值显著多于较大的值。总体而言，这提示 \(p\)-curve 呈右偏，数据背后存在真实效应。</p>
<p>二项检验的一个缺点是，它要求我们将本来连续的 \(p\) 值分成两类。为了避免信息损失，我们需要一种无须将数据分组的检验方法。</p>
<p>为此，p-curve 为每个 \(p\) 值再计算一个 \(p\) 值，由此得到每项研究的 \(pp\) 值。\(pp\) 值表示，在不存在真实效应时，得到<strong>至少和当前 \(p\) 值一样极端</strong>的结果的概率，此时 \(p\)-curve 是平坦的。它给出的是<strong>只</strong>考虑显著结果时，得到相应 \(p\) 值的概率。由于 \(p\) 值在 \(\theta = 0\) 时服从均匀分布，\(pp\) 值其实就是把显著的 \(p\) 值映射到 \([0,1]\) 区间后得到的值。对于连续型结局指标，只需将 \(p\) 值乘以 20，例如 \(p = 0.023\times20 = 0.46 \rightarrow pp\)。</p>
<p>有了 \(pp_k\) 值，即Meta分析中每项结果显著的研究 \(k\) 所对应的值，我们就可以用 <strong>Fisher 方法</strong>检验右偏。这是一种“古老”的Meta分析方法，由 R. A. Fisher 在 20 世纪初提出（见第 <a href="https://doing-meta.guide/intro#history">1.2</a> 节）。Fisher 方法可以合并多项研究的 \(p\) 值，检验其中是否至少有一项研究测到了真实效应，即检验输入的 \(p\) 值的分布是否右偏。具体做法是，先对 \(pp\) 值取对数，再对所有研究 \(k\) 的结果求和，最后乘以 −2。</p>
<p>由此得到的检验统计量服从 \(\chi^2\) 分布（见第 <a href="https://doing-meta.guide/heterogeneity#cochran-q">5.1.1</a> 节），自由度为 \(2\times K\)，其中 \(K\) 是 \(pp\) 值的总数<sup id="fnref43"><a href="#fn43" role="doc-noteref" aria-label="脚注 43">43</a></sup>。</p>
<div class="formula" id="eq:pub14">\[
\chi^2_{2K} = -2 \sum^K_{k=1} \log(pp_k)
\tag{9.14}
\]</div>
<p>我们用一个简单的例子试试 Fisher 方法。假设 \(p\)-curve 包含 5 个 \(p\) 值，分别为 \(p=\) 0.001、0.002、0.003、0.004 和 0.03。为了检验右偏，我们首先要把这些 \(p\) 值转换为 \(pp\) 值。</p>
<div class="r-example">
{% highlight r %}
p <- c(0.001, 0.002, 0.003, 0.004, 0.03)
pp <- p*20

# Show pp values
pp
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [1] 0.02 0.04 0.06 0.08 0.60</samp></pre>
</div>
<p>接着，我们可以按上式用下面的代码计算 \(\chi^2\) 值。</p>
<div class="r-example">
{% highlight r %}
chi2 <- -2*sum(log(pp))
chi2
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [1] 25.96173</samp></pre>
</div>
<p>计算结果为 \(\chi^2=\) 25.96。由于纳入了 5 项研究，自由度为 \(\text{d.f.}=2\times5=10\)。有了这些信息，我们就可以考察在不存在效应、分布不右偏的零假设下，观察到这组数据的可能性有多大。在 <em>R</em> 中，我们可以使用 <code>pchisq</code> 函数来计算这一概率，只需向该函数传入 \(\chi^2\) 值和自由度即可。</p>
<div class="r-example">
{% highlight r %}
pchisq(26.96, df = 10, lower.tail = FALSE)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [1] 0.002642556</samp></pre>
</div>
<p>由此得到的 \(p\) 值为 0.0026。这意味着零假设很不可能成立，因此我们拒绝零假设。\(\chi^2\) 检验的结果具有统计学显著性，表明在这个例子中，\(p\) 值的分布确实右偏。这一结果支持我们的数据具有证据价值的判断。</p>

<h5 id="test-for-flatness"><span id="92212-平坦性检验"></span><span id="sec-92212"></span><span class="section-number">9.2.2.1.2</span> 平坦性检验<a class="anchor" href="#test-for-flatness" aria-label="链接到 9.2.2.1.2 平坦性检验"><i class="fas fa-link" aria-hidden="true"></i></a></h5>
<p>我们已经看到，右偏检验可以帮助判断达到统计学显著性的 \(p\) 值的分布是否反映了真实的总体效应。问题在于，这项检验的结果取决于现有数据所能提供的<strong>统计功效</strong>。因此，右偏检验的结果<strong>未</strong>达到统计学显著性，并不一定意味着数据缺乏证据价值。可能的原因有两种。一种是确实不存在真实效应，另一种是 \(p\)-curve 中的数值太少，即使分布确实右偏，也不足以使 \(\chi^2\) 检验的结果达到统计学显著性。</p>
<p>因此，当右偏检验的结果不显著时，我们还需要排除统计功效不足这一解释。右偏检验的零假设是数据不具有证据价值。我们通过证明经验 \(p\)-curve <strong>并不</strong>平坦，尝试拒绝这一零假设。</p>
<p>现在，我们要把这一思路反过来，设法证明 \(p\)-curve <strong>确实</strong>平坦。为此，可以改变零假设。我们不再假定效应为零，新的零假设是，\(p\)-curve 反映了一个<strong>很小</strong>的效应，因此曲线<strong>略微</strong>右偏。平坦性检验的目的就是要证明，观察到的 \(p\)-curve <strong>连这种轻微的右偏也没有</strong>。换句话说，我们要确认，观察到的 \(p\)-curve 是否比存在极小效应时预期的曲线显著更平坦。如果是这样，就可以说，根据现有数据，连非常小的效应也可以排除，数据很可能根本不具有证据价值。</p>
<p>p-curve 分析通过 33% 功效检验来实现这一点。具体思路是，先假定真实效应非常小，再计算<strong>预期的</strong> \(pp\) 值（即得到 \(p\) 值的概率），对每项结果显著的研究 \(k\) 都这样做。这里所谓的“非常小”，是指在该研究的样本量下，检出这一效应量的统计功效为 33%。</p>
<p>将阈值定为 33% 在一定程度上带有任意性。p-curve 的提出者选择这一阈值，是为了粗略界定效应小到在实践中几乎可以忽略的程度。这里我们不展开介绍如何计算 33% 功效下的 \(pp\) 值，但有一点很重要，这一计算会用到<strong>非中心分布</strong>。根据结局指标的不同，所用的分布可以是非中心 \(F\) 分布、非中心 \(t\) 分布或非中心 \(\chi^2\) 分布等<sup id="fnref44"><a href="#fn44" role="doc-noteref" aria-label="脚注 44">44</a></sup>。</p>
<p>在后面介绍如何利用 p-curve 估计效应量时（第 <a href="#p-curve-es">9.2.2.2</a> 节），我们会更详细地解释非中心分布的概念。</p>
<p>总之，平坦性检验首先要计算 \(pp\) 值。我们假定存在一个能以 33% 的功效检出的效应，据此对每个显著的 \(p\) 值进行计算。如果 33% 功效下的估计与观测到的 \(p\) 值分布吻合，那么这一功效下的 \(pp\) 值将服从均匀分布，就像 \(p\) 值在数据与零假设 \(\theta = 0\) 吻合时服从均匀分布一样。因此，我们仍可用右偏检验中的方法，只是这次要用 33% 功效下的 \(pp\) 值进行计算。</p>
<p>唯一的区别在于，这一次我们并不特别希望拒绝零假设。拒绝这一假设，意味着我们也否定了数据中至少存在一个小效应的说法。这样一来，我们只能认为，效应要么小到可以忽略，要么根本不存在。</p>

<h5 id="interpretation-p-curve-results"><span id="92213-p-curve-结果的解释"></span><span id="sec-92213"></span><span class="section-number">9.2.2.1.3</span> P-curve 结果的解释<a class="anchor" href="#interpretation-p-curve-results" aria-label="链接到 9.2.2.1.3 P-curve 结果的解释"><i class="fas fa-link" aria-hidden="true"></i></a></h5>
<p>到这里，我们已经介绍了几种用于分析经验 \(p\)-curve 的检验。即使觉得其中一些统计概念难以理解，也不必太担心。掌握 p-curve 的方法原理需要一些时间，接下来的实操示例会有所帮助。最重要的是理解这些检验背后的<strong>思路</strong>，以及如何解释检验结果。本节将重点讨论后者。</p>
<p>解释 p-curve 时，我们要看四项检验的结果，包括基于二项检验的右偏检验和平坦性检验，以及基于 \(pp\) 值的右偏检验和平坦性检验。更复杂的是，p-curve 分析还涉及两项我们尚未介绍的检验，即基于<strong>半条</strong> \(p\)-<em>curve</em> 的右偏检验和平坦性检验。这两项检验与前面介绍的基于 \(pp\) 值的检验相同，但仅使用较小的显著 \(p\) 值，即 \(p&lt;\) 0.025 的值。</p>
<p>引入半条 \(p\)-curve 的检验，是为了防范更<strong>激进的</strong> \(p\)<strong>-hacking</strong><span class="citation">（<a href="https://doing-meta.guide/references#ref-simonsohn2015better">Simonsohn, Simmons, and Nelson 2015</a>）</span>。虽然这种情况可能较少见，但有些研究者可能会不断进行 \(p\)-hacking，直到结果高度显著。这可能使 \(p\)-curve 的形状发生变化。即使不存在真实效应，曲线也可能不呈左偏，甚至略微右偏。基于半条 \(p\)-curve 的检验可以控制这种影响，因为如果没有真实效应，即使采取激进的 \(p\)-hacking 手段，研究者也越来越难得到<strong>非常</strong>小的 \(p\) 值（如 \(p&lt;\) 0.01）。根据定义，半条 \(p\)-curve 只包含小于 0.025 的值，因此不再进行二项检验。</p>
<p>解释 p-curve 的结果时，我们主要想回答两个问题。首先，\(p\)-curve 是否提示数据具有证据价值？我们可以通过右偏检验来判断。如果无法确认证据价值存在，就要考虑第二个问题，即证据价值是否缺失或不足？这可以通过平坦性检验来评估。实际分析时，可以采用以下判断标准<span class="citation">（<a href="https://doing-meta.guide/references#ref-simonsohn2015better">Simonsohn, Simmons, and Nelson 2015</a>）</span>。</p>
<ul>
  <li><strong>存在证据价值</strong>的判定条件是，半条 \(p\)-curve 的右偏检验具有统计学显著性（\(p&lt;\) 0.05），<strong>或者</strong>半条曲线和完整曲线的右偏检验的 \(p\) 值<strong>均</strong>小于 0.1。</li>
  <li><strong>证据价值缺失或不足</strong>的判定条件是，完整曲线的平坦性检验具有统计学显著性（\(p&lt;\) 0.05），<strong>或者</strong>半条曲线的平坦性检验<strong>和</strong>二项平坦性检验均得到 \(p&lt;\) 0.1 的结果。</li>
</ul>
<aside class="boxinfo">
<p><strong>如何理解两项检验均不显著的“no-no”情形</strong></p>
<p>每次 p-curve 分析最终都会得到三种结果中的一种。如果右偏检验的结果显著，我们就认为数据具有证据价值。如果右偏检验的结果不显著，而平坦性检验的结果显著，则提示数据缺乏证据价值（或者效应非常小）。</p>
<p>第三种也是最后一种结果最难解释。由于找不到更合适的说法，我们暂且称之为“no-no”情形。这时，我们既无法确认证据价值存在，也无法确认其缺失，即右偏检验和平坦性检验的结果均不显著。</p>
<p>在解释结果时，“no-no”情形意味着我们既无法确认真实效应存在，也无法排除存在一个相对较小的效应。</p>
<p>当 \(p\)-curve 只包含少数几项研究时，常常会出现第三种结果。这确实有些令人失望。这样的结果通常意味着，仅凭 \(p\)-curve，我们还不知道真实效应是否存在，需要更多证据才能弄清这一点。</p>
</aside>

<h5 id="p-curve-analysis-in-r"><span id="9222-在-r-中进行-p-curve-分析"></span><span id="sec-9222"></span><span class="section-number">9.2.2.1.4</span> 在 <em>R</em> 中进行 P-curve 分析<a class="anchor" href="#p-curve-analysis-in-r" aria-label="链接到 9.2.2.1.4 在 R 中进行 P-curve 分析"><i class="fas fa-link" aria-hidden="true"></i></a></h5>
<p>至此，我们已经了解了不少 p-curve 分析的理论，现在该把这项技术应用到实际例子中了。幸运的是，p-curve 的提出者 Simonsohn、Simmons 和 Nelson 开发了一款应用，可以自动完成前面讨论过的所有检验，并返回相应的结果。这款 <strong>p-curve 应用</strong>也可以<a href="http://p-curve.com/">在线使用</a>。要在 <em>R</em> 中进行 p-curve 分析，我们可以使用 <code>pcurve</code> 函数。这个函数模拟了该应用的功能，专为使用 <strong>{meta}</strong> 包创建的Meta分析对象而设计。</p>
<aside class="boxdmetar">
<p><strong>“pcurve”函数</strong></p>
<p><code>pcurve</code> 函数收录在 <strong>{dmetar}</strong> 包中。在计算机上安装并加载 <strong>{dmetar}</strong> 后，就可以直接使用这个函数。如果你<strong>尚未</strong>安装 <strong>{dmetar}</strong>，可以按以下步骤操作。</p>
<ol>
  <li><a href="https://raw.githubusercontent.com/MathiasHarrer/dmetar/master/R/pcurve2.R">在线获取</a>该函数的源代码。</li>
  <li>为了让 <em>R</em> “学会”这个函数，请将完整的源代码复制并粘贴到控制台（RStudio 左下方的窗格）中，然后按下“Enter”键。</li>
  <li>确保已安装并加载 <strong>{stringr}</strong> 和 <strong>{poibin}</strong> 包。</li>
</ol>
</aside>
<p><code>pcurve</code> 函数用起来很简单。我们只需将之前用 <strong>{meta}</strong> 包创建的Meta分析对象传给它即可。在这个例子中，我们继续使用 <code>m.gen</code> 这个Meta分析对象。前面我们用 <code>metagen</code> 函数创建了它（见第 <a href="https://doing-meta.guide/pooling-es#pre-calculated-es">4.2.1</a> 节）。</p>
<p>不过，在运行分析之前，我们先排除前面识别出的两项离群研究（第 3 项和第 16 项研究，见第 <a href="https://doing-meta.guide/heterogeneity#outliers">5.4</a> 节）。稍后我们会解释为什么这样做是合理的。</p>
<div class="r-example">
{% highlight r %}
library(dmetar)
library(meta)

# Update m.gen to exclude outliers
m.gen_update <- update(m.gen, subset = -c(3, 16))

# Run p-curve analysis
pcurve(m.gen_update)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## P-curve analysis
##  -----------------------
## - Total number of provided studies: k = 16
## - Total number of p&lt;0.05 studies included into the
##   analysis: k = 9 (56.25%)
## - Total number of studies with p&lt;0.025: k = 8 (50%)
##
## Results
##  -----------------------
##                     pBinomial  zFull pFull  zHalf pHalf
## Right-skewness test     0.020 -3.797 0.000 -2.743 0.003
## Flatness test           0.952  1.540 0.938  3.422 1.000
## Note: p-values of 0 or 1 correspond to p&lt;0.001 and p&gt;0.999,
## respectively.
##
## Power Estimate: 66% (31.1%-87.8%)
##
## Evidential value
##  -----------------------
## - Evidential value present: yes
## - Evidential value absent/inadequate: no</samp></pre>
</div>
<figure><a href="/assets/reading-notes/dmar-note-09/unnamed-chunk-247-1.png"><img src="/assets/reading-notes/dmar-note-09/unnamed-chunk-247-1.png" width="1344" height="1152" style="width:min(100%,509px)" alt="剔除离群值后第三波心理治疗研究的 p-curve" loading="lazy"></a></figure>
<p>可以看到，运行 <code>pcurve</code> 函数后会得到两部分输出，一部分是 p-curve 分析结果，另一部分是根据观测数据绘制的 \(p\)-curve 图。</p>
<p>输出显示，这项Meta分析中共有 \(k=\) 9 个达到统计学显著性的效应纳入了 \(p\)-curve。其中大多数研究（\(k=\) 8）的结果都高度显著，即 \(p&lt;\) 0.025。<code>Results</code> 部分列出了主要分析结果。可以看到，三项右偏检验的结果均达到统计学显著性，分别为二项检验（<code>pBinom</code>，\(p=\) 0.02）、基于完整 \(p\)-curve 的 \(pp\) 值检验（<code>pFull</code>，\(p&lt;\) 0.001）和基于半条 \(p\)-curve 的检验（<code>pHalf</code>，\(p=\) 0.003）<sup id="fnref45"><a href="#fn45" role="doc-noteref" aria-label="脚注 45">45</a></sup>。</p>
<p>按照第 <a href="#interpretation-p-curve-results">9.2.2.1.3</a> 节提出的判断标准，这些结果表明我们的数据具有证据价值。下一行显示，三项平坦性检验的结果均<strong>未</strong>达到统计学显著性，\(p\) 值从 0.938 到 1 不等。这与前面的判断一致，说明证据价值既不缺失，也不算不足。输出中的 <code>Evidential value</code> 部分也给出了同样的解释。</p>
<p>函数绘制的 \(p\)-curve 图中有三条线。实线表示根据现有数据绘制的经验 \(p\)-curve，虚线表示假定统计功效为 33% 时预期的 \(p\) 值分布，点线表示不存在效应时预期的均匀分布。实线明显右偏，这正是研究测得真实效应时我们所预期的形态。</p>
<p>总体而言，这些结果表明，数据具有证据价值，背后存在一个真实的非零效应。我们仍然无法排除发表偏倚对Meta分析结果的影响。不过，根据 p-curve 的结果，我们可以得出结论，我们发现的合并效应并非完全虚假，不能仅仅归结为选择性报告造成的“海市蜃楼”。</p>
<p>有意思的是，这一发现与我们使用某些小样本研究效应方法得到的结果并不完全一致。PET-PEESE（第 <a href="#pet-peese">9.2.1.5</a> 节）和极限Meta分析法（第 <a href="#rucker-ma">9.2.1.6</a> 节）得到的校正后平均效应估计值都接近零<sup id="fnref46"><a href="#fn46" role="doc-noteref" aria-label="脚注 46">46</a></sup>。</p>

<h4 id="p-curve-es"><span id="9223-p-curve-的效应量估计"></span><span id="sec-9223"></span><span class="section-number">9.2.2.2</span> P-curve 的效应量估计<a class="anchor" href="#p-curve-es" aria-label="链接到 9.2.2.2 P-curve 的效应量估计"><i class="fas fa-link" aria-hidden="true"></i></a></h4>
<p>前面我们看到，分析实际观测到的 \(p\)-curve 有助于判断Meta分析所纳入的研究是否具有证据价值。不过，即便用这种方法得出了明确的结论，我们能了解到的信息仍然有限。知道数据背后存在真实效应当然很有帮助，但如果还能知道这个真实效应<strong>有多大</strong>，就更理想了。幸运的是，p-curve 也能帮助我们回答这个问题。只要知道各项研究的样本量，我们就可以寻找最符合这条 \(p\)-curve 形状的真实效应量。</p>
<p>要理解这种方法为什么可行，我们首先需要了解<strong>非中心</strong>分布的概念，以及它与效应量的关系。我们就用两样本 \(t\) 检验来说明什么是非中心分布。\(t\) 检验是最常见的统计检验之一，通常用于判断两组的均值是否存在差异。</p>
<p>\(t\) 检验的零假设是两组均值 \(\mu_1\) 与 \(\mu_2\) 相同，因而两者之差为零。零假设成立时，我们假定 \(t\) 统计量服从<strong>中心</strong> \(t\) 分布。中心 \(t\) 分布的形状与标准正态分布相似。由于零假设假定两组没有差异，\(t\) 分布以零为中心。</p>
<p>如果零假设不成立，中心 \(t\) 分布自然就难以反映实际情况。若两组均值确实存在差异，我们就不会预期 \(t\) 值围绕零分布。此时，\(t\) 统计量服从<strong>非中心</strong> \(t\) 分布。这种分布通常不对称，离散程度也往往更大。</p>
<p>更重要的是，分布的中心会偏离零，偏移的幅度由<strong>非中心参数</strong> \(\delta\) 决定。\(\delta\) 越大，非中心分布的峰就离零越远。</p>
<p>下图展示了这种变化。左侧是中心 \(t\) 分布，\(\delta=\) 0。右侧是非中心 \(t\) 分布，\(\delta=\) 5。右侧曲线的对称性较差，峰出现在 5 附近。左侧的中心 \(t\) 分布则以零为中心，左右对称。</p>
<figure><a href="/assets/reading-notes/dmar-note-09/unnamed-chunk-248-1.png"><img src="/assets/reading-notes/dmar-note-09/unnamed-chunk-248-1.png" width="1152" height="576" style="width:min(100%,524px)" alt="中心与非中心 t 分布" loading="lazy"></a></figure>
<p>左侧的中心分布反映了零假设成立时 \(t\) 值的预期分布，右侧则反映了<strong>备择假设</strong>成立时 \(t\) 值的预期分布。</p>
<p>换个角度看，左侧曲线表示<strong>没有效应</strong>时的 \(t\) 分布，右侧曲线表示<strong>存在效应</strong>时的分布。例如，中心分布可以对应 SMD = 0 的情形，非中心分布则可以表示 SMD = 1.3 时 \(t\) 值的预期分布（1.3 是为举例而虚构的数值）。效应量越大，即两个样本之间的差异越大，非中心参数 \(\delta\) 就越大，非中心分布也就离零越远。</p>
<p>前面提到，我们可以用非中心 \(t\) 分布来描述 \(t\) 检验的备择假设。但统计学教材很少介绍非中心分布，因为我们通常<strong>用不着</strong>它。在统计假设检验中，备择假设通常<strong>不指定具体的效应量</strong>。进行两样本 \(t\) 检验时，我们只关心“两组之间没有差异”这一零假设。若数据与零假设不符，我们便拒绝零假设，认为存在<strong>某种</strong>效应。</p>
<p>这种检验的备择假设与零假设正好相反，只要求两个样本的均数差<strong>不</strong>为零，并不限定效应量的大小。</p>
<p>而<strong>具体的</strong>备择假设通常只在进行<strong>功效分析</strong>时才需要。规划实验时，我们通常希望样本量足够大，使得<strong>假阴性</strong>的概率不超过 20%。为了做到这一点，我们必须假定一个真实效应量，因为统计功效取决于样本量与真实效应的共同作用。</p>
<p>要计算 \(t\) 检验达到足够统计功效所需的样本量，就要用到非中心 \(t\) 分布，因为它描述了存在效应时 \(t\) 值的预期分布。计算样本量时还需要假定真实效应量的大小，因为它会影响非中心参数 \(\delta\)，进而影响非中心分布的形状。</p>
<p>综合来看，样本量与真实效应这两个因素共同决定了非中心 \(t\) 分布的形状，因而也决定了检验的统计功效。同样，\(p\)-curve 的右偏程度也取决于数据中的样本量与真实效应。这个发现很重要。它意味着，一旦知道了 \(p\)-curve 中各项研究的样本量，我们就能估计其真实效应量。</p>
<p>下面通过一个简单的例子，看看 p-curve 如何估计真实效应量。对于独立两样本 \(t\) 检验（假定两组方差相等），\(t\) 值等于组间均数差 \(\text{MD}_{\text{between}}\) 除以其标准误 \(SE_{\text{MD}_{\text{between}}}\)。</p>
<div class="formula" id="eq:pub15">\[
t_{\text{d.f.}}= \frac{\text{MD}_{\text{between}}}{SE_{\text{MD}_{\text{between}}}}
\tag{9.15}
\]</div>
<p>将组间均数差及其标准误的公式（见第 <a href="https://doing-meta.guide/effects#b-group-md">3.3.1.1</a> 节的公式 3.14 和 3.15）代入上式，得到下式。</p>
<div class="formula" id="eq:pub16">\[
t_{n_{1}+n_{2}-2} = \frac{\hat\mu_{1}-\hat\mu_{2}}{s_{\text{pooled}}\sqrt{\dfrac{1}{n_1}+\dfrac{1}{n_2}}}
\tag{9.16}
\]</div>
<p>由此可见，\(t\) 统计量的自由度等于两组总样本量（\(n_1+n_2\)）减 2。</p>
<p>利用这个公式，我们可以根据原始研究报告的数据计算 \(t\) 值。假设某项研究的实验组有 \(n_1=\) 30 名参与者，对照组有 \(n_2=\) 20 名参与者。研究报告中，实验组（第 1 组）和对照组（第 2 组）的均值分别为 13 和 10，两组的标准差均为 5。根据这些数据，我们可以用以下代码计算 \(t\) 值。</p>
<div class="r-example">
{% highlight r %}
# Calculate mean difference
md <- 13-10

# Calculate SE of mean difference
n1 <- 30
n2 <- 20
s1 <- s2 <- 5
s_pooled <- sqrt((((n1-1)*s1^2) + ((n2-1)*s2^2))/
                   ((n1-1)+(n2-1)))

se <- s_pooled*sqrt((n1+n2)/(n1*n2))

# Calculate t-value (equivalent to 2-sample t-test with equal variance)
md/se
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [1] 2.078461</samp></pre>
</div>
<p>计算结果为 \(t_{48}=\) 2.078。这个结果是否支持“两组均值相同，因而没有效应”这一零假设？</p>
<p>我们可以用 <code>pt</code> 函数回答这个问题。它给出的是在自由度为 48 <strong>且</strong>零假设成立的条件下，得到大于 2.078 的 \(t\) 值的概率。这个概率就是我们要计算的 \(p\) 值，这里用的是单侧 \(t\) 检验。</p>
<div class="r-example">
{% highlight r %}
pt(2.078, df = 48, lower.tail = F)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [1] 0.0215403</samp></pre>
</div>
<p>结果为 \(p=\) 0.02，表明检验结果具有统计学显著性。因此，我们拒绝“实验组的效应为零或为负”这一零假设，接受备择假设，即存在有利于实验组的正效应（假定得分越高，结局越好）。</p>
<p>现在我们知道，\(t\) 检验在零假设下所依据的中心 \(t\) 分布与观测数据并不吻合。我们也知道，有一个非中心 \(t\) 分布能更好地拟合数据，但还不知道具体是哪一个。究竟什么样的真实效应量，以及与之对应的非中心参数 \(\delta\)，能够代表观测到的 \(t\) 值所来自的总体？目前我们还只能猜测。</p>
<p>我们不妨先假定，真实效应量是标准化均数差 \(\theta=\) 0.6。这意味着，我们之所以观察到 \(t=\) 2.078，是因为实验中存在一个中等偏大的效应。根据这个 \(\theta\) 值，可用下式计算非中心参数。</p>
<div class="formula" id="eq:pub17">\[
\delta = \frac{\theta}{\sqrt{\dfrac{n_{1}+n_{2}}{n_{1}n_{2}}}}
\tag{9.17}
\]</div>
<p>其中，\(n_1\) 和 \(n_2\) 分别表示两组的样本量。在本例中，可以用以下代码计算非中心参数 \(\delta\)。</p>
<div class="r-example">
{% highlight r %}
theta <- 0.6
delta <- theta/sqrt((n1+n2)/(n1*n2))

# Show delta
delta
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [1] 2.078461</samp></pre>
</div>
<p>非中心 \(t\) 分布在 \(\delta=\) 2.078 时是什么样子？我们来做一个简单的模拟。用 <code>rt</code> 函数进行两次随机抽样，每次抽取 100 万个自由度为 48 的 \(t\) 值。第一次将非中心参数设为零，对应无效应的零假设。第二次使用刚刚算出的 \(\delta\) 值，对应的真实效应为 SMD = 0.6。</p>
<p>接着，借助管道和 <code>hist</code> 函数，让 <em>R</em> 把两次模拟的结果绘制成直方图。</p>
<div class="r-example">
{% highlight r %}
# '1 with 6 zeros' can also be written as '1e6' in R
# Make sure that the "tidyverse" package is loaded (for pipe)
rt(n = 1e6, df = 48, ncp = 0) %>%
  hist(breaks = 100,
       col = "gray50",
       xlim = c(-4,8),
       ylim = c(0, 40000),
       xlab = "t-value",
       main = NULL)

rt(n = 1e6, df = 48, ncp = delta) %>%
  hist(breaks = 100,
       col = "gray95",
       xlim = c(-4,8),
       ylim = c(0, 40000),
       add = T)
{% endhighlight %}
</div>
<p>绘图结果如下。</p>
<figure><a href="/assets/reading-notes/dmar-note-09/unnamed-chunk-253-1.png"><img src="/assets/reading-notes/dmar-note-09/unnamed-chunk-253-1.png" width="1152" height="768" style="width:min(100%,562px)" alt="模拟数据与非中心 t 分布的对照" loading="lazy"></a></figure>
<p>图中左侧是中心 \(t\) 分布（无效应），右侧是非中心分布（\(\theta=\) 0.6）。由于本例的样本量已达到中等规模（\(N=\) 50），非中心分布的右偏程度比前一幅图中的小。不过，我们仍能清楚地看到，备择假设所对应的分布向右偏移，峰出现在 \(\delta\) 处。</p>
<p>现在，关键的问题是，得到大于 \(t_{48}=\) 2.078 的值的概率是多少？这里假设备择分布正确，真实效应确实为 \(\theta=\) 0.6。我们可以再次使用 <code>pt</code> 函数，不过这次还要指定非中心参数 \(\delta\)。我们用 <code>ncp</code> 参数传入这个值，看看计算结果。</p>
<div class="r-example">
{% highlight r %}
# Remember that t=2.078
pt(2.078, df = 48, ncp = delta, lower.tail = FALSE)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [1] 0.5044537</samp></pre>
</div>
<p>在给定的备择假设下，检验统计量大于观测值的概率约为 50%。这意味着，预计约有一半的值高于我们观测到的 \(t\) 值，另一半低于它。总体来看，自由度为 48、真实效应为 0.6 的非中心 \(t\) 分布与观测结果相当吻合。这项研究所对应的总体真实效应很可能是 SMD = 0.6。</p>
<p>p-curve 估计真实效应量所用的步骤，与我们刚才的做法基本相同。对于每一个达到统计学显著性的 \(p\) 值，\(p\)-curve 都会在以下三个条件下，计算检验统计量大于观测值 \(t\) 的概率。</p>
<ol>
  <li>假定效应量及相应的非中心参数取某个特定值。</li>
  <li>该 \(p\) 值对应的自由度为 \(x\)，可由该研究的样本量推算。</li>
  <li>只有达到统计学显著性的结果（\(p&lt;\) 0.05）才纳入 \(p\)-curve。</li>
</ol>
<p>这样算出的 \(pp\) 值与每项结果具有统计学显著性的研究 \(k\) 一一对应。根据前面的讨论，计算 \(pp\) 值时，对任一研究 \(k\) 都可以使用下式。</p>
<div class="formula" id="eq:pub18">\[
pp(t_k) = \mathrm{P}(t&gt;t_k~\vert~\delta,~\text{d.f.},~p&lt;0.05)
\tag{9.18}
\]</div>
<p>研究的自由度通常已知，因此式中唯一的未知量是 \(\delta\)，确定它也就确定了真实效应量 \(\theta\)。我们可以利用 \(pp\) 值分布的一个特点来<strong>找到</strong>这个真实效应量。当假定的真实效应量及其对应的 \(\delta\) 值正确时，所得分布是<strong>均匀分布</strong>。正如结果符合零假设时 \(p\) 值服从均匀分布一样，结果符合<strong>正确</strong>的非中心分布（即点备择假设）时，\(pp\) 值也服从均匀分布。</p>
<p>因此，我们只需尝试大量可能的<strong>候选效应量</strong>，将各自对应的 \(\delta\) 值代入上式，再考察所得 \(pp\) 值分布的偏斜程度。使 \(pp\) 值的分布最接近均匀分布的那个候选效应量，就是我们对真实效应的估计。p-curve 用 Kolmogorov-Smirnov（KS）检验中的距离统计量 \(D\) 来衡量 \(pp\) 值的分布偏离均匀分布的程度。</p>
<p><code>pcurve</code> 函数也实现了 p-curve 的效应量估计方法。要使用这一功能，需要将 <code>effect.estimation</code> 参数设为 <code>TRUE</code>，还要用 <code>N</code> 指定每项研究的样本量。最后，我们可以用 <code>dmax</code> 和 <code>dmin</code> 控制候选效应量的搜索范围。在这里，我们让 <code>pcurve</code> 在 Cohen’s \(d=\) 0 到 1 之间搜索。请注意，<code>dmin</code> 必须大于或等于零，p-curve 能识别的最小效应量为零，即无效应。</p>
<div class="r-example">
{% highlight r %}
# Add experimental (n1) and control group (n2) sample size
# Sample sizes of study 3 and 16 removed
n1 <- c(62, 72, 135, 103, 71, 69, 68, 95,
        43, 79, 61, 62, 60, 43, 64, 63)

n2 <- c(51, 78, 115, 100, 79, 62, 72, 80,
        44, 72, 67, 59, 54, 41, 66, 55)

# Run p-curve analysis with effect estimation
pcurve(m.gen_update,
       effect.estimation = TRUE,
       N = n1+n2,
       dmin = 0,
       dmax = 1)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## P-curve analysis
##  -----------------------
## [...]
##
## P-curve's estimate of the true effect size: d=0.389  </samp></pre>
</div>
<figure><a href="/assets/reading-notes/dmar-note-09/unnamed-chunk-256-1.png"><img src="/assets/reading-notes/dmar-note-09/unnamed-chunk-256-1.png" width="1152" height="960" style="width:min(100%,337px)" alt="p-curve 效应量搜索中候选效应量与距离 D 的关系" loading="lazy"></a></figure>
<p>输出中新增了真实效应量的估计值，还有一张显示效应量搜索结果的图。图中各候选效应量对应的点形成一条平滑的 V 形曲线，顶点位于 \(d=\) 0.389 处。此时，计算得到的 \(pp\) 值分布与均匀分布之间的差异（用纵轴上的 \(D\) 值表示）最小，因此这个效应量是真实效应的最佳估计值。</p>
<p>请注意，<strong>只有</strong>当图中出现与本例类似的 V 形曲线时，p-curve 给出的效应量估计才值得信赖。如果曲线起伏不规则，说明 p-curve 可能没有找到最小值。如果曲线平滑地一路下降，则可能是搜索范围过窄。这时不妨增大 <code>dmax</code> 的值，重新运行分析。</p>
<p>总体来看，p-curve 得出的估计值 \(d=\) 0.389 略低于Meta分析得到的合并效应（剔除离群值后为 \(g=\) 0.45）。不过，这一效应量仍足够大，与我们先前的发现一致，即这些研究具有证据价值。</p>
<aside class="boxreport">
<p><strong>如何报告 p-curve 分析结果</strong></p>
<p>报告 p-curve 分析结果时，建议至少给出三项右偏检验和三项平坦性检验各自的 \(p\) 值，并说明如何解释这些结果。如果还估计了真实效应量，也应一并报告。可以参照下表，将所有结果汇总在一起。</p>
</aside>
<div class="table-wrap" tabindex="0"><table class="data-table">
<thead>
<tr><th colspan="2"></th><th colspan="2">完整曲线</th><th colspan="2">半条曲线</th><th colspan="2">证据价值</th><th></th></tr>
<tr><th></th><th>\(p_{\text{Binomial}}\)</th><th>\(z_{\text{Full}}\)</th><th>\(p_{\text{Full}}\)</th><th>\(z_{\text{Half}}\)</th><th>\(p_{\text{Half}}\)</th><th>存在</th><th>缺失</th><th>\(\hat{d}\)</th></tr>
</thead>
<tbody>
<tr><td>右偏检验</td><td>0.020</td><td>-3.80</td><td>&lt;0.001</td><td>-2.74</td><td>0.003</td><td rowspan="2">yes</td><td rowspan="2">no</td><td>0.39</td></tr>
<tr><td>平坦性检验</td><td>0.952</td><td>1.54</td><td>0.938</td><td>3.42</td><td>&gt;0.999</td><td>0.39</td></tr>
</tbody>
</table></div>
<aside class="boxempty">
<p>p-curve 的开发者还强烈建议为每次分析制作一张<strong>披露表</strong>，说明从原文的哪个部分提取了结果，以及原文如何报告这一结果。Simonsohn 等人<span class="citation"><span class="citation">（<a href="https://doing-meta.guide/references#ref-simonsohn2014p">2014b</a>）</span></span> 给出了披露表示例和其他几条实用建议。</p>
</aside>
<aside class="boximportant">
<p><strong>P-curve 与研究间异质性</strong></p>
<p>这里还需要解释一下，为什么我们在 p-curve 分析中排除了离群研究。纳入离群研究时，这项Meta分析的研究间异质性相当高，\(I^2=\) 63%。这会带来一个问题，因为已有研究发现，当研究间异质性较高时，用 p-curve 估计真实效应量并不稳健。</p>
<p>因此，Van Aert 等人<span class="citation"><span class="citation">（<a href="https://doing-meta.guide/references#ref-aert2016conducting">2016</a>）</span></span> 建议只在研究间异质性较小或中等时使用 p-curve。他们提出，可以用 \(I^2=\) 50% 这一经验阈值来判断能否使用 p-curve。如果Meta分析中的研究间异质性高于这一阈值，一种折中办法是像本例一样，剔除离群值后再对其余效应量进行 p-curve 分析。如果能将研究合理地划分为若干亚组，更好的办法是在各亚组内分别进行分析。</p>
</aside>

<h3 id="selection-models"><span id="923-选择模型"></span><span id="sec-923"></span><span class="section-number">9.2.3</span> 选择模型<a class="anchor" href="#selection-models" aria-label="链接到 9.2.3 选择模型"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>在处理发表偏倚的各种方法中，本章最后介绍的是<strong>选择模型</strong>。早就有研究者提出，可以用选择模型考察选择性发表的影响<span class="citation">（<a href="https://doing-meta.guide/references#ref-hedges1992modeling">L. V. Hedges 1992</a>, <a href="https://doing-meta.guide/references#ref-hedges1984estimation">1984</a>，<a href="https://doing-meta.guide/references#ref-iyengar1988selection">Iyengar and Greenhouse 1988</a>，<a href="https://doing-meta.guide/references#ref-hedges1996estimating">L. V. Hedges and Vevea 1996</a>）</span>。近年来，研究者对这类模型的应用兴趣明显增加<span class="citation">（<a href="https://doing-meta.guide/references#ref-mcshane2016adjusting">McShane, Böckenholt, and Hansen 2016</a>，<a href="https://doing-meta.guide/references#ref-carter2019correcting">Carter et al. 2019</a>）</span>。</p>
<p>前面介绍的各种发表偏倚分析方法都以某种“理论”为基础，用来解释选择性发表为什么会影响Meta分析结果，又是如何影响的。例如，小样本研究效应方法假定，一项研究未能发表的风险与其样本量和效应量成比例。p-curve 则把 \(p\) 值 0.05 视为一道“神奇的门槛”。与达到统计学显著性的结果相比，\(p \geq\) 0.05 的结果在数据中缺失的可能性通常要大得多。</p>
<p>选择模型可以看作上述方法的推广。对于发表偏倚可能影响分析结果的<strong>任何</strong>过程，我们都可以建立相应的模型。因此，选择模型的应用非常灵活。无论我们对发表偏倚形成机制的假设很简单，还是相当复杂，都可以据此对数据建模。</p>
<p>所有选择模型的基本思路都是先指定一种分布，再根据研究结果预测该研究发表（即被“选中”）的可能性。这种预测往往建立在高度理想化的假设之上。这里的研究结果通常指研究的 \(p\) 值。我们可以把选择模型看作一个函数，输入不同的 \(p\) 值，就能得到相应的发表概率。定义好选择函数后，就可以用它来“消除”我们假定由选择性发表引起的偏倚，从而得到真实效应量的校正估计值。</p>
<p>只有在选择模型设定正确的情况下，校正后的效应估计才恰当。即使模型看起来与数据拟合得很好，也要记住，它只是解释选择过程的多种可能方式之一。我们终究无法确切知道发表偏倚通过哪些过程影响了研究结果。尽管如此，选择模型仍能帮助我们大致判断，选择性发表是否可能影响了数据。更重要的是，它有助于我们了解这种影响可能是<strong>如何</strong>产生的。</p>
<p>本章将介绍两类基于<strong>阶梯函数</strong>的选择模型，两者都比较简单。我们先来了解什么是阶梯函数。</p>

<h4 id="step-function-selmodels"><span id="9231-阶梯函数选择模型"></span><span id="sec-9231"></span><span class="section-number">9.2.3.1</span> 阶梯函数选择模型<a class="anchor" href="#step-function-selmodels" aria-label="链接到 9.2.3.1 阶梯函数选择模型"><i class="fas fa-link" aria-hidden="true"></i></a></h4>
<p>无论采用哪种选择模型进行分析，都需要一个<strong>效应量模型</strong>和<strong>选择模型</strong>本身。我们可以把这两个模型都看作<strong>函数</strong>。输入某个值 \(x\)，函数就返回该值出现的概率。</p>
<p>用函数 \(f(x_k)\) 表示的效应量模型与随机效应模型相同。它假定观测效应量 \(\hat\theta_k\) 围绕平均效应 \(\mu\) 呈正态分布。观测效应量之所以偏离 \(\mu\)，是因为存在抽样误差和研究间异质性，后者的方差为 \(\tau^2\)。在已知 \(\mu\)、\(\tau^2\) 和某项研究的标准误，且效应量服从正态分布的条件下，如果不存在发表偏倚，函数 \(f(x_k)\) 就能预测观测到某个效应量 \(x_k\) 的可能性有多大。</p>
<p>然而，一旦<strong>存在</strong>发表偏倚，上述效应量分布及其对应的函数 \(f(x)\) 就无法准确反映实际情况。选择性发表使某些研究在数据中所占的比例偏高，这些研究很可能样本量小，效应量却出乎意料地大。这意味着，在合并效应量时，我们已不知不觉地给了这些研究更高的权重。因此，我们需要对 \(f(x)\) 加以修正，使其更贴近实际。具体来说，需要考虑到某些结果比其他结果更有可能被纳入，相当于获得了更高的“权重”。</p>
<p>我们可以通过<strong>权重函数</strong> \(w(p_k)\) 实现这一点。权重函数根据研究 \(k\) 的 \(p\) 值给出该研究被选中的概率。在此基础上，我们可以修正 \(f(x_k)\)，把发表偏倚的形成机制也纳入模型。修正后的函数 \(f^*(x_k)\) 可用下式表示<span class="citation">（<a href="https://doing-meta.guide/references#ref-vevea2005publication">Vevea and Woods 2005</a>）</span>。</p>
<div class="formula" id="eq:pub19">\[
f^*(x_k) = \frac{w(p_k)f(x_k)}{\int w(p_k) f(x_k) dx_k}
\tag{9.19}
\]</div>
<p>式中，分母是 \(w(p_k) f(x_k)\) 的积分。权重函数 \(w(p_k)\) 表示我们假定的选择模型。</p>
<p>从理论上说，\(w(p_k)\) 可以呈现任何形状，但实际应用中常采用<strong>阶梯函数</strong><span class="citation">（<a href="https://doing-meta.guide/references#ref-hedges1996estimating">L. V. Hedges and Vevea 1996</a>）</span>。当 \(w(p_k)\) 为阶梯函数时，凡是 \(p_k\) 落在同一区间内的研究（例如 \(p\) 值小于 0.05 的所有研究），被选中的概率都相同。每个区间的选择概率记作 \(\omega_i\)，不同区间的选择概率可以不同。换言之，我们把 \(p\) 值的取值范围（0 到 1）划分成若干个区间，并分别赋予各区间相应的选择概率 \(\omega_1\)、\(\omega_2\)、…、\(\omega_c\)。</p>
<p>各区间的宽度由若干<strong>切点</strong>（记作 \(a_i\)）决定。切点的数量和具体取值均可自行设定。例如，当 \(w(p_k)\) 包含四个区间（因而有四个切点）时，可以将其定义为如下形式。</p>
<div class="formula" id="eq:pub20">\[
  w(p_k) =\begin{cases}
    \omega_1~~~\text{if}~~~0 \leq p_k \leq a_1 \\
    \omega_2~~~\text{if}~~~a_1 \leq p_k \leq a_2 \\
    \omega_3~~~\text{if}~~~a_2 \leq p_k \leq a_3 \\
    \omega_4~~~\text{if}~~~a_3 \leq p_k \leq a_4~~~(\text{where}~~~a_4=1).
  \end{cases}
  \tag{9.20}
\]</div>
<p>可以看到，给定任意一个 \(p\) 值，上述函数都会返回一个特定的选择概率 \(\omega\)，具体取决于该 \(p\) 值落在哪个区间。下面我们给切点 \(a_i\) 和选择概率 \(\omega_i\) 赋予具体数值，看看这样的选择模型是什么样的。</p>
<p>例如，假设可以用三个切点描述这项Meta分析中发表偏倚的形成机制。首先，令 \(a_1=\) 0.025。这对应于单侧 \(p\) 值 0.025、双侧 \(p\) 值 0.05。大多数研究都采用这一常规显著性阈值，因此可以合理地假定，所有 \(p\) 值小于 \(a_1=\) 0.025 的结果，其选择概率 \(\omega_1\) 均为 100%。毕竟，研究得出了阳性结果，就没有理由把它搁在文件抽屉里。接着，令 \(a_2=\) 0.05。我们假定落在这一区间内的结果被选中的概率为 80%，虽然仍然很高，但低于明确达到统计学显著性的结果。随后，我们设定一个较宽的区间，从 \(a_2=\) 0.05 到 \(a_3=\) 0.5，该区间的选择概率为 60%。最后，对 \(p\) 值很高（\(\geq\) 0.5）的研究，我们设定一个更低的选择概率 \(\omega_4=\) 35%。</p>
<p>由此得到的选择模型见图 <a href="#fig:stepcurve">9.2</a>。</p>
<figure id="fig:stepcurve"><a href="/assets/reading-notes/dmar-note-09/stepcurve-1.png"><img src="/assets/reading-notes/dmar-note-09/stepcurve-1.png" width="1152" height="864" style="width:min(100%,419px)" alt="基于阶梯函数的选择模型" loading="lazy"></a><figcaption>图 9.2　基于阶梯函数的选择模型。</figcaption></figure>
<p>用阶梯函数定义选择模型时，通常只需指定切点 \(a_i\)。切点是模型中唯一固定的参数，各区间的选择概率 \(\omega = \omega_1, \omega_2, \dots, \omega_c\) 则由数据估计。随后，我们就可以根据公式 9.20 拟合选择模型。具体做法是采用最大似然法，在估计 \(\omega\) 的同时，求出 \(\mu\) 和 \(\tau^2\) 的校正估计值。校正时考虑了各区间选择概率 \(\omega\) 的差异。由此得到的 \(\mu\) 的校正估计值，就是控制了假定的发表偏倚机制后对真实平均效应量的估计。</p>
<p>前面我们把选择概率 \(\omega\) 表示为 0% 到 100% 之间的百分比。实际拟合选择模型时，\(\omega_i\) 估计的是研究被选中的<strong>相对可能性</strong>，而非绝对选择概率。具体来说，我们把阶梯函数第一个区间的参照值设为 1，其他各区间的 \(\omega\) 则表示<strong>相对于</strong>该参照组被选中的可能性。例如，如果第二个区间的估计值为 \(\omega_2\)=0.5，就意味着该区间的研究被选中的可能性只有第一个区间（\(\omega_1 = 1\)）的一半。</p>
<p>当然，只有选择模型本身恰当，真实平均效应 \(\mu\) 的校正估计值才会准确。如果对选择模型参数进行的似然比检验（LRT）达到统计学显著性，可以把它作为粗略的判断依据。该检验的零假设是不存在选择性发表，即所有区间的相对选择可能性都相同（\(\omega_1 = \omega_2 = \dots = \omega_c\)）。不过，有研究发现，这项显著性检验往往偏宽松<span class="citation">（<a href="https://doing-meta.guide/references#ref-hedges1996estimating">L. V. Hedges and Vevea 1996</a>）</span>，因此应谨慎解释检验结果。</p>
<p>理论上，我们可以<strong>任意</strong>设定选择模型中切点 \(a_i\) 的数量。但每增加一个切点，就需要多估计一个 \(\omega_i\)。如果Meta分析纳入的研究不多，很快就可能出现各区间内只有少数几项研究，甚至没有研究的情况。这样一来，要准确估计各个 \(\omega_i\) 就越来越难。因此，只有当研究数量较多（即 \(K \geq\) 100）时，才适合采用包含许多切点的复杂选择模型。</p>
<p>遗憾的是，大多数Meta分析纳入的研究都不多，因而只能采用切点很少的简单选择模型。接下来要介绍的<strong>三参数选择模型</strong>就是其中一种。它的优点是，即使纳入的研究数量较少（如 \(K=\) 15–20），也能使用。</p>

<h5 id="three-param-selmodel"><span id="92311-三参数选择模型"></span><span id="sec-92311"></span><span class="section-number">9.2.3.1.1</span> 三参数选择模型<a class="anchor" href="#three-param-selmodel" aria-label="链接到 9.2.3.1.1 三参数选择模型"><i class="fas fa-link" aria-hidden="true"></i></a></h5>
<p>三参数模型是一种只有一个切点的选择模型<span class="citation">（<a href="https://doing-meta.guide/references#ref-mcshane2016adjusting">McShane, Böckenholt, and Hansen 2016</a>）</span>。之所以称为<strong>三参数</strong>模型，是因为只需估计三个参数，即真实效应 \(\mu\)、研究间异质性方差 \(\tau^2\) 和第二个区间的相对选择可能性 \(\omega_2\)<sup id="fnref47"><a href="#fn47" role="doc-noteref" aria-label="脚注 47">47</a></sup>。</p>
<p>在三参数选择模型中，唯一的切点 \(a_1\) 设为 0.025，也就是单侧 \(p\) 值为 0.05。这样就把 \(p\) 值的取值范围分成两个区间，分别对应达到和未达到统计学显著性的结果。于是，\(\omega_2\) 表示未达到统计学显著性的结果被选中发表的相对概率<sup id="fnref48"><a href="#fn48" role="doc-noteref" aria-label="脚注 48">48</a></sup>。</p>
<p>利用 <strong>{metafor}</strong> 包的 <code>selmodel</code> 函数，我们可以在 <em>R</em> 中拟合多种选择模型<sup id="fnref49"><a href="#fn49" role="doc-noteref" aria-label="脚注 49">49</a></sup>。这个函数也能用于拟合三参数选择模型。下面我们仍以 <code>ThirdWave</code> 数据集为例，看看具体怎么做。</p>
<p><code>selmodel</code> 函数只接受由 <strong>{metafor}</strong> 包的 <code>rma</code> 函数生成的Meta分析对象（见第 <a href="/reading-notes/dmar-note-08/#multiple-metareg-R">8.3.3</a> 节）。因此，我们先要创建这样一个对象。调用 <code>rma</code> 时，我们采用与前面调用 <strong>{meta}</strong> 包的 <code>metagen</code> 函数时完全相同的设置（见第 <a href="https://doing-meta.guide/pooling-es#pre-calculated-es">4.2.1</a> 节）。</p>
<div class="r-example">
{% highlight r %}
library(metafor)

# We name the new object 'm.rma'
m.rma <- rma(yi = TE,
             sei = seTE,
             data = ThirdWave,
             slab = Author,
             method = "REML",
             test = "knha")
{% endhighlight %}
</div>
<p>有了 <code>m.rma</code> 对象，就可以用 <code>selmodel</code> 拟合三参数选择模型。将 <code>type</code> 参数设为 <code>"stepfun"</code>，表示采用阶梯函数。切点通过 <code>steps</code> 参数指定，在本例中为 \(a_1\)=0.025。下面来看分析结果。</p>
<div class="r-example">
{% highlight r %}
selmodel(m.rma,
         type = "stepfun",
         steps = 0.025)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [...]
##
## Model Results:
##
## estimate      se    zval    pval   ci.lb   ci.ub
##   0.5893  0.1274  4.6260  &lt;.0001  0.3396  0.8390  ***
##
## Test for Selection Model Parameters:
## LRT(df = 1) = 0.0337, p-val = 0.8544
##
## Selection Model Results:
##
##                      k  estimate      se    pval   ci.lb   ci.ub
## 0     &lt; p &lt;= 0.025  11    1.0000     ---     ---     ---     ---
## 0.025 &lt; p &lt;= 1       7    1.1500  0.8755  0.8639  0.0000  2.8660
##
## ---
## Signif. codes:  0 ‘***’ 0.001 ‘**’ 0.01 ‘*’ 0.05 ‘.’ 0.1 ‘ ’ 1</samp></pre>
</div>
<p>在 <code>Model Results</code> 中可以看到，选择模型给出的真实平均效应量估计值为 \(g=\) 0.59（95% 置信区间为 0.34–0.84）。有意思的是，这个估计值与前面得到的合并效应量（\(g=\) 0.58）几乎相同。</p>
<p>总体来看，我们<strong>没有</strong>发现证据表明，未达到统计学显著性的结果因较少被选中发表而给这项Meta分析带来了严重偏倚。<code>Test of Selection Model Parameters</code> 的结果也支持这一判断。该检验未达到统计学显著性（\(\chi^2_1=\) 0.034，\(p=\) 0.85），说明 \(\omega_1\) 和 \(\omega_2\) 之间的差异无统计学意义。</p>
<p>在 <code>Selection Model Results</code> 中，可以看到两个区间的相对选择可能性估计值。这里 \(\omega_2=\) 1.15，表明第二个区间的研究被选中的可能性实际上略高于第一个区间。如果存在严重的发表偏倚，我们预期会看到相反的情况，即未达到统计学显著性的结果被选中的相对可能性应明显<strong>低于</strong>达到统计学显著性的结果。</p>
<p>作为敏感性分析，我们可以把 \(a_1\) 从 0.025 改为 0.05，重新运行分析。将切点设为 0.05，意味着我们假定双侧 \(p\) 值在 0.05 到 0.10 之间的结果，与该值小于 0.05 的结果一样容易发表。例如，仅呈现“显著趋势”的结果仍有可能被选中发表，也可能有些原始研究采用了单侧检验来判断研究组之间是否存在差异。下面看看改变切点后，结果是否有所不同。</p>
<div class="r-example">
{% highlight r %}
selmodel(m.rma,
         type = "stepfun",
         steps = 0.05)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [...]
##
## Model Results:
##
## estimate      se    zval    pval   ci.lb   ci.ub
##   0.3661  0.1755  2.0863  0.0370  0.0222  0.7100  *
##
## Test for Selection Model Parameters:
## LRT(df = 1) = 3.9970, p-val = 0.0456
##
## Selection Model Results:
##
##                    k  estimate     se   pval   ci.lb   ci.ub
## 0    &lt; p &lt;= 0.05  15    1.0000    ---    ---     ---     ---
## 0.05 &lt; p &lt;= 1      3    0.1786 0.1665 &lt;.0001  0.0000  0.5050  ***
##
## ---
## Signif. codes:  0 ‘***’ 0.001 ‘**’ 0.01 ‘*’ 0.05 ‘.’ 0.1 ‘ ’ 1</samp></pre>
</div>
<p>这次我们看到了不同的结果。新的平均效应量估计值为 \(g=\) 0.37，比之前小。似然比检验也达到了统计学显著性，提示两个区间的选择可能性有差异。可以看到，\(\omega_2=\) 0.18，这意味着双侧 \(p&gt;\) 0.1 的结果被选中的可能性远低于 \(p\) 值达到或接近统计学显著性阈值的结果。</p>
<p>这提示选择性报告可能使我们的合并效应略有偏差，尤其是因为那些结果<strong>明显</strong>未达到统计学显著性的研究被搁在了文件抽屉里。</p>

<h5 id="fixed-weights-selmodel"><span id="92312-固定权重选择模型"></span><span id="sec-92312"></span><span class="section-number">9.2.3.1.2</span> 固定权重选择模型<a class="anchor" href="#fixed-weights-selmodel" aria-label="链接到 9.2.3.1.2 固定权重选择模型"><i class="fas fa-link" aria-hidden="true"></i></a></h5>
<p>在刚才讨论的三参数选择模型中，我们只指定一个切点 \(a_1\)，由模型自由估计选择可能性。如前所述，正因为三参数模型只用一个切点，某个区间内没有足够研究可供估计的情况就不太容易发生。因此，即使Meta分析纳入的研究相对较少，也可以使用这种模型。</p>
<p>不过，如果无须根据数据估计各区间的选择可能性 \(\omega_i\)，就有可能减少拟合选择模型所需的研究数。我们可以直接为每个区间指定一个固定的 \(\omega_i\) 值，再看这样设定模型后，\(\mu\) 的估计值是多少。这种方法使我们能够拟合更复杂的选择模型，即包含更多切点的模型，但也有一个缺点。</p>
<p>采用这种<strong>固定权重选择模型</strong>时，我们直接假定预先指定的所有 \(\omega_i\) 值都正确。一旦模型不合适，平均效应的估计值就不可信。因此，固定权重模型适合用来考察，如果假定的选择过程确实存在，真实效应量<strong>会</strong>有多大。</p>
<p>Vevea 和 Woods<span class="citation">（<a href="https://doing-meta.guide/references#ref-vevea2005publication">2005</a>）</span> 给出了几个采用多个切点的固定权重选择模型的例子。下图所示的两个阶梯函数分别代表中等程度和严重的选择性发表。</p>
<figure><a href="/assets/reading-notes/dmar-note-09/unnamed-chunk-264-1.png"><img src="/assets/reading-notes/dmar-note-09/unnamed-chunk-264-1.png" width="768" height="768" style="width:min(100%,412px)" alt="中度选择和严重选择下的固定权重" loading="lazy"></a></figure>
<p>作为敏感性分析，我们可以考察，如果这些选择模型适用于当前Meta分析，\(\mu\) 的估计值会如何变化。为此，我们需要指定上图中各个模型的所有切点，以及赋予每个区间的选择可能性 \(\omega_i\)。</p>
<div class="r-example">
{% highlight r %}
# Define the cut-points
a <- c(0.005, 0.01, 0.05, 0.10, 0.25, 0.35, 0.50,
       0.65, 0.75, 0.90, 0.95, 0.99, 0.995)

# Define the selection likelihood for each interval
# (moderate/severe selection)
w.moderate <- c(1, 0.99, 0.95, 0.80, 0.75, 0.65, 0.60,
                0.55, 0.50, 0.50, 0.50, 0.50, 0.50, 0.50)
w.severe <- c(1, 0.99, 0.90, 0.75, 0.60, 0.50, 0.40, 0.35,
              0.30, 0.25, 0.10, 0.10, 0.10, 0.10)
{% endhighlight %}
</div>
<p>设定好这些参数后，便可以把它们传给 <code>selmodel</code> 函数。用 <code>steps</code> 指定新的切点，用 <code>delta</code> 指定各区间固定的选择可能性。</p>
<div class="r-example">
{% highlight r %}
# Fit model assuming moderate selection
selmodel(m.rma, type = "stepfun", steps = a, delta = w.moderate)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [...]
##
## Model Results:
##
## estimate      se    zval    pval   ci.lb   ci.ub
##   0.5212  0.0935  5.5741  &lt;.0001  0.3380  0.7045  ***
##
## [...]</samp></pre>
</div>
<div class="r-example">
{% highlight r %}
# Fit model assuming severe selection
selmodel(m.rma, type = "stepfun", steps = a, delta = w.severe)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [...]
## Model Results:
##
## estimate      se    zval    pval   ci.lb   ci.ub
##   0.4601  0.1211  3.8009  0.0001  0.2229  0.6974  ***
## [...]</samp></pre>
</div>
<p>可以看到，在假定存在中等程度选择性发表的模型下，合并效应量的估计值为 \(g=\) 0.52。如果假定选择性发表很严重，估计值略低，为 \(g=\) 0.46。</p>
<p>两组结果都表明，即使控制了选择性发表的影响，我们观测到的效应仍相当稳健。不过，必须强调，当且仅当我们指定的选择模型能反映实际情况时，这些估计值才有效。</p>
<aside class="boxinfo">
<p><strong>其他选择模型函数</strong></p>
<p>在前面的例子中，我们只讨论了以阶梯函数为基础的选择模型。其实，还可以用其他类型的函数对选择过程建模。<code>selmodel</code> 函数也提供了几种基于<strong>连续</strong>分布的选择模型，例如半正态、逻辑斯蒂或负指数选择模型。只需更改 <code>type</code> 参数的设置，即可选用这些模型。</p>
<p>逐一讨论这些模型超出了本书的范围，不过 <code>selmodel</code> 函数的帮助文档提供了很好的入门介绍。加载 <strong>{metafor}</strong> 后，在 <em>R</em> 中运行 <code>?selmodel</code> 即可查看。</p>
</aside>

<h2 id="pub-bias-which-method"><span id="93-我该使用哪种方法"></span><span id="sec-93"></span><span class="section-number">9.3</span> 我应该使用哪种方法？<a class="anchor" href="#pub-bias-which-method" aria-label="链接到 9.3 我应该使用哪种方法？"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>至此，我们对发表偏倚统计分析方法的讨论就告一段落了。读到这里，你也许会问，本章为什么要用这么长的篇幅介绍这么多种方法？难道不能只选一种方法，评估一下发表偏倚风险，就接着做后面的分析吗？</p>
<p>简而言之，不能。发表偏倚的分析方法仍是研究热点，多年来已有许多研究评估了不同方法的表现<span class="citation">（例如 <a href="https://doing-meta.guide/references#ref-simonsohn2014es">Simonsohn, Nelson, and Simmons 2014a</a>，<a href="https://doing-meta.guide/references#ref-stanley2017limitations">T. D. Stanley 2017</a>，<a href="https://doing-meta.guide/references#ref-aert2016conducting">Aert, Wicherts, and Assen 2016</a>，<a href="https://doing-meta.guide/references#ref-mcshane2016adjusting">McShane, Böckenholt, and Hansen 2016</a>，<a href="https://doing-meta.guide/references#ref-rucker2011treatment">Rücker et al. 2011</a>，<a href="https://doing-meta.guide/references#ref-terrin2003adjusting">Terrin et al. 2003</a>，<a href="https://doing-meta.guide/references#ref-peters2007performance">Peters et al. 2007</a>）</span>。遗憾的是，迄今还看不出哪种方法明显占优。相反，有证据表明，没有一种方法能始终优于其他所有方法<span class="citation">（<a href="https://doing-meta.guide/references#ref-carter2019correcting">Carter et al. 2019</a>）</span>。</p>
<p>不同方法得出截然不同的结果，其实相当常见。本章的实操练习就是一个很好的例子。尽管我们每次使用的都是同一个数据集，但校正偏倚后，真实效应的估计值从几乎为零到 \(g=\) 0.59 不等。可见，方法的选择可能在很大程度上影响分析结果，进而影响我们的结论。有些方法提示，一旦控制了小样本研究效应，合并效应就完全消失了。另一些方法的结果则基本支持我们最初的发现。</p>
<p>因此，我们建议每次评估发表偏倚时都采用<strong>多种</strong>方法。哪种方法最适合手头的数据，所得结果是否可信，往往很难判断，有时甚至根本无从判断。正如前文所说，我们始终无法确切知道选择性报告在多大程度上影响了结果。不过，综合多种方法的结果，我们可以大致判断，真实效应取值在哪个<strong>范围</strong>内较为可信。</p>
<p>这个范围的宽窄可以帮助我们解释结果。例如，如果 PET-PEESE、p-curve 和三参数选择模型给出的估计值都接近最初的合并效应，我们就更有信心认为结果是稳健的。如果几种方法的结果不一致，我们的信心就会小得多。此时，发表偏倚和小样本研究效应对结果的影响有多大，合并效应有多可信，都更难判断。</p>
<p>无论采用哪种方法，都应谨慎解释发表偏倚分析的结果。这类分析的结果有时会引发激烈争论，“自我损耗”（ego depletion）领域的研究就是一例<span class="citation">（<a href="https://doing-meta.guide/references#ref-friese2019ego">Friese et al. 2019</a>）</span>。请记住，控制发表偏倚的最佳途径是充分检索未发表的证据，并从根本上改变现有的发表惯例。作为Meta分析者，无论我们能提出什么样的统计学“证明”来说明存在发表偏倚，其说服力都很有限。</p>
<p>为了便于你判断在什么情况下可以使用哪种方法，我们简要归纳了各方法的优缺点（见表 <a href="#tab:pubtab">9.1</a>）。</p>
<div class="table-wrap" tabindex="0"><table class="text-table"><caption id="tab:pubtab">表 9.1　校正发表偏倚后估计真实效应量的各种方法及其优缺点</caption>
<thead>
<tr><th>方法</th><th>优点</th><th>缺点</th></tr>
</thead>
<tbody>
<tr><td>Duval 与 Tweedie 的剪补法（trim-and-fill）</td><td>实践中应用十分广泛，许多研究者都能理解其结果。</td><td>对效应量的校正往往不足，例如真实效应为零时就可能如此。异质性很大时，结果不够稳健。其表现往往不及其他方法。</td></tr>
<tr><td>PET-PEESE</td><td>模型简单直观，易于实施和解释。</td><td>有时会严重高估或低估效应。当Meta分析纳入的研究数少、各研究样本量小且异质性高时，表现不佳。</td></tr>
<tr><td>极限Meta分析</td><td>思路与 PET-PEESE 相近，但明确对研究间异质性建模。</td><td>与其他方法相比，该方法的表现尚未得到充分研究。当研究数很少（&lt;10）且异质性很高时，该方法可能失效。</td></tr>
<tr><td>P-curve</td><td>已有研究表明，当假设成立时，该方法的表现优于其他方法，尤其是剪补法（trim-and-fill）。</td><td>假定不存在异质性，这一假设在实践中很难成立。达到统计学显著的效应量须有一定数量。结果较难解释，也不易向他人说明。</td></tr>
<tr><td>选择模型</td><td>原则上可以对任何假设的选择过程建模。三参数选择模型在模拟研究中表现良好。</td><td>只有当模型能恰当描述发表偏倚的形成过程时，结果才有效。模型假定其他小样本研究效应可以忽略。结果可能较难解释，需要具备相关背景知识。</td></tr>
</tbody>
</table></div>
<p>表中既考虑了统计学问题，也考虑了实际应用中的问题。所列内容并不全面，也不宜视为定论。有关发表偏倚分析方法的研究仍在继续，随着证据的积累，今后的判断很可能会有所不同。</p>
<p>最后还要注意，在本书撰写时，研究间异质性很高的情况下还没有哪种方法能给出可接受的结果<span class="citation">（<a href="https://doing-meta.guide/references#ref-aert2016conducting">Aert, Wicherts, and Assen 2016</a>，即 <span class="math inline">\(I^2 \approx\)</span> 75%）</span>。因此，对于异质性极高的Meta分析，最好避免开展发表偏倚分析。实践中，往往可以剔除离群值后再做分析，或在同质性更高的亚组内分别分析，但这些变通做法都无法从根本上解决问题。</p>

<h2 id="questions-answers-8"><span id="94-问答"></span><span id="sec-94"></span><span class="section-number">9.4</span> 问题与答案<a class="anchor" href="#questions-answers-8" aria-label="链接到 9.4 问题与答案"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<aside class="boxquestion">
<p><strong>检验一下你的理解！</strong></p>
<ol>
  <li>如何定义“发表偏倚”？发表偏倚为什么会给Meta分析带来问题？</li>

  <li>还有哪些其他类型的报告偏倚？请至少列举并解释三种。</li>

  <li>请列举两种可疑研究实践（QRPs），并解释它们可能如何威胁Meta分析的有效性。</li>

  <li>基于小样本研究效应的分析方法有哪些核心假设？请加以解释。</li>

  <li>如果数据中出现小样本研究效应，是否就一定存在发表偏倚？</li>

  <li>p-curve 估计的是Meta分析中所有纳入研究的真实效应，还是仅估计那些达到<strong>统计学显著</strong>的效应量所对应的真实效应？</li>

  <li>哪种发表偏倚分析方法表现最好？</li>
</ol>
<p><strong>这些问题的答案见本书末尾的<a href="https://bookdown.org/MathiasHarrer/Doing_Meta_Analysis_in_R/qanda.html#qanda9">附录 A</a>。</strong></p>
</aside>

<h2 id="summary-8"><span id="95-小结"></span><span id="sec-95"></span><span class="section-number">9.5</span> 小结<a class="anchor" href="#summary-8" aria-label="链接到 9.5 小结"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<ul>
  <li>有些研究系统性地缺失于已发表文献中，因而也未能纳入我们的Meta分析，这就产生了发表偏倚。严格来说，当一项研究发表的概率取决于其结果时，就存在发表偏倚。此外，还有一系列其他<strong>报告偏倚</strong>，它们同样会影响某项研究结果纳入Meta分析的可能性，例如引用偏倚、语言偏倚和结局报告偏倚。</li>
  <li><strong>已发表</strong>的证据也可能存在偏倚，可疑研究实践（QRPs）就是原因之一。两种常见的可疑研究实践是 \(p\)-hacking 和 HARKing，两者都可能增加在Meta分析中高估效应的风险。</li>
  <li>许多发表偏倚分析方法都以<strong>小样本研究效应</strong>为基础。这类方法假定，在小样本研究中，只有效应量异常大的研究才能得到具有统计学显著性的结果，因而被选中发表。这会使漏斗图呈现不对称的形态。漏斗图不对称可能提示发表偏倚，但小样本研究效应也可能有多种相对“无害”的成因。</li>
  <li><strong>p-curve</strong> 是一种相对较新的方法。这种方法认为，只要考察数据中达到统计学显著（\(p&lt;\) 0.05）的效应如何分布，就能评估证据价值。它既可以检验是否存在真实效应，也可以检验是否缺乏真实效应，还能估计真实效应的大小。</li>
  <li><strong>选择模型</strong>十分灵活，可以对发表偏倚的不同形成过程建模。不过，只有在假设的模型恰当时，结果才有效，而且这类模型往往需要大量研究。三参数选择模型是一种很简单的选择模型，也适用于较小的数据集。</li>
  <li>没有一种发表偏倚分析方法能始终优于其他所有方法。因此，建议每次都采用<strong>多种</strong>方法，并谨慎解释校正后的效应量。与现有的统计方法相比，全面检索未发表的证据能更有效地降低发表偏倚风险。</li>
</ul>

<h2 id="notes">脚注与原书引用<a class="anchor" href="#notes" aria-label="链接到脚注与原书引用"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<section class="chapter-notes" role="doc-endnotes" aria-label="原书脚注">
<ol start="37">
<li id="fn37">Mahmood 等人（<a href="https://doing-meta.guide/references#ref-mahood2014searching">2014</a>）详细介绍了如何全面检索灰色文献，以及检索中可能遇到的困难。这篇文章可以在线免费阅读。 <a href="#fnref37" role="doc-backlink" aria-label="返回脚注 37 的引用处">↩</a></li>
<li id="fn38">本章每次调用 <code>funnel</code> 函数时，都会在函数名前加上 <code>meta::</code>。严格来说，可以省略这个前缀。但 <code>metafor</code> 包中也有一个同名的 <code>funnel</code> 函数，本章不介绍它。加上前缀有时可以避免报错和由此带来的困惑。 <a href="#fnref38" role="doc-backlink" aria-label="返回脚注 38 的引用处">↩</a></li>
<li id="fn39">后一项条件（\(\hat\beta_0\) &gt; 0）只适用于正效应量代表有利结局的情形，例如正值表示干预有效。如果负效应量（如 SMD = −0.5）代表有利结局，单侧检验的方向也要相应改变。此时，若 PET 截距的 \(p\) 值小于 0.1，且截距估计值<strong>小于</strong>零，就采用 PEESE。 <a href="#fnref39" role="doc-backlink" aria-label="返回脚注 39 的引用处">↩</a></li>
<li id="fn40">James Pustejovsky 也在一篇<a href="https://jepusto.com/posts/PET-PEESE-performance/">博文</a>中推荐了这一做法，并将这种替代方法称为“SPET-SPEESE”。 <a href="#fnref40" role="doc-backlink" aria-label="返回脚注 40 的引用处">↩</a></li>
<li id="fn41">这个公式可以从<a href="#eq:pub11">式 9.11</a> 进一步简化前的形式推导出来。具体推导见 Rücker 等人（<a href="https://doing-meta.guide/references#ref-rucker2011treatment">2011</a>）的公式 2.4 至 2.6。 <a href="#fnref41" role="doc-backlink" aria-label="返回脚注 41 的引用处">↩</a></li>
<li id="fn42">在零假设下，我们假定获得小于 0.025 的结果的真实概率 \(p\) 为 \(\pi=\) 0.5。我们要计算的是，在总共 \(n=\) 8 项结果显著的研究中，至少有 \(k=\) 7 项结果高度显著的概率。这个概率就是单侧二项检验的 \(p\) 值，可用下式计算。\[\text{P}(X\geq k) = \sum_{k=7}^{8}\frac{n!}{k!(n-k)!}p^k(1-p)^{n-k}\]其中 \(p=\) 0.5，感叹号表示阶乘。求和符号表示从 \(k=\) 7 开始，依次取值直到 \(k=n\)，将右侧表达式的计算结果相加。 <a href="#fnref42" role="doc-backlink" aria-label="返回脚注 42 的引用处">↩</a></li>
<li id="fn43">较新版本的 p-curve 采用 <strong>Stouffer 法</strong>进行右偏检验，取代了 Fisher 法（<a href="https://doing-meta.guide/references#ref-simonsohn2015better">Simonsohn, Simmons, and Nelson 2015</a>）。这两种方法密切相关。Stouffer 法以 \(z\) 分数为基础，Fisher 法则使用 \(p\) 值。 <a href="#fnref43" role="doc-backlink" aria-label="返回脚注 43 的引用处">↩</a></li>
<li id="fn44">本书使用的 p-curve 分析 <em>R</em> 函数先将效应量转换为 \(z\) 分数，计算公式为 \(z = \frac{\hat\theta}{SE_{\hat\theta}}\)。在统计功效为 33% 的检验中，函数使用自由度为 1 的非中心 \(\chi^2\) 分布计算预期的 \(pp\) 值。之所以可以这样做，是因为 \(\chi^2_1\) 与 \(z\)（更确切地说是 \(z^2\)）服从相同的分布。 <a href="#fnref44" role="doc-backlink" aria-label="返回脚注 44 的引用处">↩</a></li>
<li id="fn45">输出还显示，完整 \(p\) 曲线和半条 \(p\) 曲线检验的统计量都是 \(z\) 分数。这是因为 <code>pcurve</code> 函数使用 Stouffer 法合并结果。前面介绍 Fisher 法时的<a href="#fn43">脚注 43</a> 也提到过，两种方法密切相关。 <a href="#fnref45" role="doc-backlink" aria-label="返回脚注 45 的引用处">↩</a></li>
<li id="fn46">细心的读者或许已经注意到，采用小样本研究效应方法时，我们没有剔除离群值。这可能是结果不同的原因。为了检验这种可能性，我们剔除统计学上的离群值后，重新进行了 PET-PEESE 和极限Meta分析，所得结果与之前基本一致。感兴趣的读者可以在 <em>R</em> 中自行验证。 <a href="#fnref46" role="doc-backlink" aria-label="返回脚注 46 的引用处">↩</a></li>
<li id="fn47">第一个区间是参照类别，其被选择的可能性固定为 1，因此无须估计 \(\omega_1\)。 <a href="#fnref47" role="doc-backlink" aria-label="返回脚注 47 的引用处">↩</a></li>
<li id="fn48">可以将 p-curve（第 <a href="#p-curve">9.2.2</a> 节）视为一种特殊的三参数选择模型。它也将 \(p\) 值 0.05 作为选择的切点，但只考虑结果显著的研究，假定这些研究被选中的概率为 100%，并且假定 \(\tau^2\) 为零。因此，p-curve 实际上只需根据数据估计一个参数，即真实效应量 \(\mu\)。 <a href="#fnref48" role="doc-backlink" aria-label="返回脚注 48 的引用处">↩</a></li>
<li id="fn49">撰写本书时，只有 <strong>{metafor}</strong> 的<strong>开发版</strong>提供 <code>selmodel</code> 函数。要下载开发版，先安装 <strong>{remotes}</strong> 包，再运行 <code>remotes::install_github("wviechtb/metafor")</code>。随后加载 <strong>{metafor}</strong>，即可使用 <code>selmodel</code> 函数。请注意，读到这里时，<code>selmodel</code> 很可能已经纳入 <strong>{metafor}</strong> 的正式版，届时就无须再安装开发版。 <a href="#fnref49" role="doc-backlink" aria-label="返回脚注 49 的引用处">↩</a></li>
</ol>
<p><a href="https://doing-meta.guide/citing-this-guide-1">原书推荐引用</a></p>
<p lang="en">Harrer, M., Cuijpers, P., Furukawa, T. A., &amp; Ebert, D. D. (2021). <em>Doing Meta-Analysis with R: A Hands-On Guide.</em> Boca Raton, FL and London: Chapman &amp; Hall/CRC Press. ISBN 978-0-367-61007-4.</p>
</section>
<footer class="page__meta">{% include page__taxonomy.html %}</footer>
</div>
