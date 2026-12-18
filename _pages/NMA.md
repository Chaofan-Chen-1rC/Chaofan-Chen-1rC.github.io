---
title: "网状Meta分析"
chapter: 12
date: 2026-04-17
permalink: /reading-notes/dmar-note-12/
tags:
  - meta-analysis
  - R
  - reading notes
  - doing-meta-analysis-in-r
layout: dmar-chapter
---

<nav id="toc" aria-label="本页内容" markdown="0">
<link rel="stylesheet" href="/assets/reading-notes/dmar-advanced.css">
<details open>
<summary>本页内容</summary>
<ul id="markdown-toc">
<li><a class="nav-link" href="#introduction">Introduction</a></li>
<li><a class="nav-link" href="#what-is-net-ma"><span>12.1</span>What Are Network Meta-Analyses?</a>
<ul>
<li><a class="nav-link" href="#direct-indirect-evidence"><span>12.1.1</span>直接证据与间接证据</a></li>
<li><a class="nav-link" href="#transitivity-consistency"><span>12.1.2</span>可传递性 &amp; 一致性</a></li>
<li><a class="nav-link" href="#netw-which-model"><span>12.1.3</span>Network Meta-Analysis 模型</a></li>
</ul>
</li>
<li><a class="nav-link" href="#frequentist-ma"><span>12.2</span>Frequentist Network Meta-Analysis</a>
<ul>
<li><a class="nav-link" href="#the-graph-theoretical-model"><span>12.2.1</span>图论模型</a>
<ul>
<li><a class="nav-link" href="#matrix-example">例子</a></li>
</ul>
</li>
<li><a class="nav-link" href="#frequentist-network-meta-analysis-in-r"><span>12.2.2</span>Frequentist Network Meta-Analysis in R</a>
<ul>
<li><a class="nav-link" href="#data-preparation-1"><span>12.2.2.1</span>数据准备</a></li>
<li><a class="nav-link" href="#model-fitting-2"><span>12.2.2.2</span>模型拟合</a></li>
<li><a class="nav-link" href="#further-examination-of-the-network-model"><span>12.2.2.3</span>网络模型的进一步检验</a>
<ul>
<li><a class="nav-link" href="#the-network-graph"><span>12.2.2.3.1</span>网络证据图</a></li>
<li><a class="nav-link" href="#visualizing-direct-and-indirect-evidence"><span>12.2.2.3.2</span>可视化直接和间接证据</a></li>
<li><a class="nav-link" href="#effect-estimate-table"><span>12.2.2.3.3</span>效果估计表格</a></li>
<li><a class="nav-link" href="#treatment-ranking"><span>12.2.2.3.4</span>治疗排名</a></li>
</ul>
</li>
<li><a class="nav-link" href="#evaluating-the-validity-of-the-results"><span>12.2.2.4</span>评估结果的有效性</a>
<ul>
<li><a class="nav-link" href="#net-heat-plot"><span>12.2.2.4.1</span>网状热图</a></li>
<li><a class="nav-link" href="#net-splitting"><span>12.2.2.4.2</span>网络切分法</a></li>
<li><a class="nav-link" href="#comparison-adjusted-funnel-plots"><span>12.2.2.4.3</span>比较调整漏斗图</a></li>
</ul>
</li>
</ul>
</li>
</ul>
</li>
<li><a class="nav-link" href="#bayesian-net-ma"><span>12.3</span>Bayesian Network Meta-Analysis</a>
<ul>
<li><a class="nav-link" href="#bayesian-inference"><span>12.3.1</span>Bayesian Inference</a></li>
<li><a class="nav-link" href="#bayesian-net-ma-model"><span>12.3.2</span>The Bayesian Network Meta-Analysis Model</a>
<ul>
<li><a class="nav-link" href="#pairwise-meta-analysis"><span>12.3.2.1</span>Pairwise Meta-Analysis</a></li>
<li><a class="nav-link" href="#extension-to-network-meta-analysis"><span>12.3.2.2</span>Extension to Network Meta-Analysis</a></li>
</ul>
</li>
<li><a class="nav-link" href="#bayesian-network-meta-analysis-in-r"><span>12.3.3</span>Bayesian Network Meta-Analysis in R</a>
<ul>
<li><a class="nav-link" href="#data-preparation-2"><span>12.3.3.1</span>Data Preparation</a></li>
<li><a class="nav-link" href="#network-graph"><span>12.3.3.2</span>Network Graph</a></li>
<li><a class="nav-link" href="#model-compilation"><span>12.3.3.3</span>模型编译</a></li>
<li><a class="nav-link" href="#markov-chain-monte-carlo-sampling"><span>12.3.3.4</span>Markov Chain Monte Carlo Sampling</a></li>
<li><a class="nav-link" href="#bayesian-model-convergence"><span>12.3.3.5</span>Assessing Model Convergence</a></li>
<li><a class="nav-link" href="#assessing-inconsistency-the-nodesplit-method"><span>12.3.3.6</span>Assessing Inconsistency: The Nodesplit Method</a></li>
<li><a class="nav-link" href="#generating-the-network-meta-analysis-results"><span>12.3.3.7</span>Generating the Network Meta-Analysis Results</a></li>
</ul>
</li>
<li><a class="nav-link" href="#network-meta-regression"><span>12.3.4</span>Network Meta-Regression</a></li>
</ul>
</li>
</ul>
</details>
</nav>

<div class="dmar-text" itemprop="text" markdown="0">
<p class="note-tag">#meta</p>
<ul>
<li>Doing meta analysis with R</li>
<li>netmeta文章</li>
<li>贝叶斯方法</li>
</ul>
<p><a href="https://doing-meta.guide/netwma#netwma">12 Network Meta-Analysis</a> Source from: <a href="https://doing-meta.guide/">Doing Meta-Analysis in R</a></p>
<ul>
<li>第12章系统介绍了Network meta analysis 的核心概念与 R 语言实现。内容涵盖：
<ol>
<li>直接与间接证据的整合、</li>
<li>可传递性与一致性假设，</li>
<li>详细演示了如何通过 netmeta 包进行频率网络元分析，</li>
<li>以及利用 gemtc 包完成贝叶斯网络元分析。</li>
</ol>
</li>
<li>章节重点包括：
<ol>
<li>网络模型构建、</li>
<li>异质性与不一致性诊断、</li>
<li>治疗排序（P值/SUCRA）</li>
<li>结果可视化，</li>
<li>并拓展至网络元回归分析，</li>
</ol>
</li>
</ul>
<p><mark>该方法学为综合比较多种干预措施效果提供全面方法学指导。</mark></p>

<h2 id="introduction">Introduction<a class="anchor" href="#introduction" aria-label="链接到 Introduction"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p><strong>对临床试验或其他类型的干预研究进行Meta分析时，我们通常会估计某一特定治疗方法的真实效应量</strong>。纳入的研究均将同一类干预措施与相似的对照组（例如安慰剂组）进行比较。在其他条件相同的情况下，我们就可以判断该治疗方法是否有效。</p>
<p><strong>但许多领域都有不止一种“决定性的”治疗方案</strong>，如偏头痛有多种药物和非药物治疗。尤其是在一些成熟的研究领域，<strong>证明某种疗法有效往往不再那么重要</strong>，我们更希望<strong>找出针对某种特定适应证的最有效疗法</strong>。</p>
<p>这就引发了新的问题。要在<strong>传统Meta分析</strong>中评估多种治疗的相对有效性，需要有足够多的两种治疗之间的直接对比研究。但实际常缺少此类直接比较，许多研究只将治疗与“效力较弱”的对照组进行比较。因此，<strong>传统Meta分析往往无法为多种治疗的相对有效性提供确凿证据</strong>。</p>
<p>不过，尽管可能缺乏两个或多个治疗方案之间比较的<strong>直接证据</strong>，但<strong>间接证据</strong>通常是存在的。不同的治疗方案的研究可能都使用了<strong>相同的对照组</strong>。</p>
<aside class="boxinfo">
<p><strong>例：</strong></p>
<p>A VS. C 和 B VS. C，A 和 B 均使用了相同的对照组 C，A 和 B 就存在了间接比较。</p>
</aside>
<p><strong>网状Meta分析</strong>可用于纳入此类间接比较，它可以<strong>将多个直接和间接的治疗比较整合到一个统一的模型中</strong>，从而使我们能够同时比较多种干预措施的效果<sup id="fnref:1"><a href="#fn:1" role="doc-noteref" aria-label="脚注 1">1</a></sup>。网状Meta分析也被称为<strong>混合治疗比较Meta分析</strong>（Valkenhoef 等，2012）。过去十年间，该方法在生物医学及其他学科的应用研究中得到日益广泛的应用。</p>
<p>然而，这一方法也面临额外挑战与潜在风险，尤其在<strong>异质性（heterogeneity）</strong>及所谓网络不一致性（network inconsistency）方面（Salanti等，2014）。</p>
<p><mark><strong>因此，首先讨论其核心组成部分和假设十分重要，下面我们将分步阐述基本要点以便理解。</strong></mark></p>
<aside class="boxinfo">
<p><strong>this is</strong></p>
<p>当我们对临床试验或其他类型的<strong>干预研究</strong>进行荟萃分析时，通常会估算某一特定治疗方法的实际效果大小。我们会纳入那些将相同类型的干预措施与类似对照组（例如安慰剂）进行比较的研究。在其他条件相同的情况下，<strong>这有助于评估某一特定类型的治疗方法是否有效</strong>。</p>
<p>但现实情况是，很多领域，例如偏头痛的治疗，干预方式不止一种，在一些成熟的领域，一种治疗有没有效可能没有那么重要了，相反，重要的是，我们想找出一种针对特定结局最佳的干预方式。</p>
</aside>

<h2 id="what-is-net-ma"><span id="121what-are-network-meta-analyses"></span><span class="section-number">12.1</span> What Are Network Meta-Analyses?<a class="anchor" href="#what-is-net-ma" aria-label="链接到 12.1 What Are Network Meta-Analyses?"><i class="fas fa-link" aria-hidden="true"></i></a></h2>

<h3 id="direct-indirect-evidence"><span id="1211直接证据与间接证据"></span><span class="section-number">12.1.1</span> 直接证据与间接证据<a class="anchor" href="#direct-indirect-evidence" aria-label="链接到 12.1.1 直接证据与间接证据"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>首先，我们需要理解什么是治疗的“网络”。假设我们从随机对照试验 i（RCT）中提取了数据，该研究比较了治疗A与另一种条件B（如等待名单对照组）的效果。我们可以用图形来表示这种比较：</p>
<figure><a href="/assets/reading-notes/dmar-note-12/fig-01.png"><img src="/assets/reading-notes/dmar-note-12/fig-01.png" width="1334" height="226" style="width:min(100%,749px)" alt="试验中直接比较治疗 A 与 B" loading="lazy"></a></figure>
<p>我们的图有两个核心组成部分。</p>
<ul>
<li>第一个是两个圆圈（称为节点），代表试验i中的两种条件A和B。</li>
<li>第二个组件是连接这两个节点的线，称为边。边表示A和B之间的关系。我们可以用效应量\(\hat{\theta}_{i,A,B}\) 来描述A和B之间的关系。</li>
</ul>
<p>现在，假设我们还从另一项研究j中获得了数据。这项研究也使用了对照组B与另一种治疗C。在研究j中，治疗C也与B进行了比较。我们可以将这一信息添加到我们的图中：</p>
<figure><a href="/assets/reading-notes/dmar-note-12/fig-02.png"><img src="/assets/reading-notes/dmar-note-12/fig-02.png" width="1353" height="424" style="width:min(100%,749px)" alt="两项试验共用对照条件 B" loading="lazy"></a></figure>
<p>我们创建了第一个小网络，图中包含两个在“真实”试验里直接观察到的效应量估计值：\(\hat{\theta}_{i,A,B}\)（比较A与B）和\(\hat{\theta}_{j,C,B}\)（比较C与B）。这类信息叫<strong>直接证据</strong>，用 \(\hat{\theta}^{direct}_{B,A}\) 和 \(\hat{\theta}^{direct}_{B,C}\) 表示，B是参考组，条件B在符号中排在前面，因为两项研究都以它为对照组。</p>
<p>在新图中，所有节点（条件）要么直接连接，要么间接连接。条件B（对照组）与所有其他节点<strong>直接连接</strong>。从B到其他两个节点A和C只需“一步”：B→A，B→C。相反，A和C之间并无直接连接，它们都连接到B：A→B和C→B。</p>
<p>但是A与C之间存在一条<strong>间接连接</strong>。因为B充当了连接这两个条件的纽带或桥梁：A → B → C。因此，存在关于A和C之间关系的<strong>间接证据</strong>，可以从网络结构中推导出来：</p>
<figure><a href="/assets/reading-notes/dmar-note-12/fig-03.png"><img src="/assets/reading-notes/dmar-note-12/fig-03.png" width="1381" height="424" style="width:min(100%,749px)" alt="通过 B 间接比较 A 与 C" loading="lazy"></a></figure>
<p>使用直接观察到的边的信息，我们可以计算A和C之间<strong>未直接观察到的间接比较的效应量</strong>，用 \(\hat{\theta}^{indirect}_{A,C}\)表示这个未观察到的间接效应量。该效应量估计可以使用以下公式计算（Dias等，2018，第1章）：</p>
<div class="formula" id="eq:networkes">\begin{equation} \hat\theta_{\text{A,C}}^{\text{indirect}} = \hat\theta_{\text{B,A}}^{\text{direct}} - \hat\theta_{\text{B,C}}^{\text{direct}} \tag{12.1} \end{equation}</div>
<p><strong>网状Meta分析的核心在于将直接证据与间接证据同时整合在同一个模型中</strong>，借此信息可估计每种纳入治疗的（相对）效应。通过添加间接证据，即使对于该特定比较存在直接证据，我们也可以提高效应量估计的精确度。总体而言，<strong>网状Meta分析具有以下几个好处</strong>：</p>
<ol>
<li>
<p>能将一组相关研究的全部信息整合到一个分析里，而传统Meta分析需把每个比较分别做独立的Meta分析。</p>
</li>
<li>
<p>可纳入传统Meta分析无法纳入的间接证据（通过间接与共有的对照组进行比较）。成对Meta分析只能整合试验中实际比较的直接证据。</p>
</li>
<li>
<p>若所有假设均成立且结果足够明确，网状Meta分析可以帮助我们推断<strong>哪类治疗可能更适合目标人群（治疗排序）。</strong></p>
</li>
</ol>
<p><strong>网状Meta分析中需注意的问题：</strong></p>
<ul>
<li>首先，<strong>间接效应量估计值的方差计算</strong>，采用如下公式。要计算间接比较的方差，我们将直接比较的方差相加。基于间接证据估计出的效应量，其方差总是大于基于直接证据估计的效应量，因而精确度也较低（<a href="https://doing-meta.guide/references#ref-dias2018network">Dias et al. 2018, chap. 1</a>）。</li>
</ul>
<div class="formula" id="eq:nw2">\begin{equation} \text{Var} \left(\hat\theta_{\text{A,C}}^{\text{indirect}} \right) = \text{Var} \left(\hat\theta_{\text{B,A}}^{\text{direct}} \right) + \text{Var} \left(\hat\theta_{\text{B,C}}^{\text{direct}} \right) \tag{12.2} \end{equation}</div>
<ul>
<li>根据直接比较估计间接效应量的公式（公式12.1）只有在满足<strong>可传递性假设（transitivity）</strong>时才成立。这一假设在统计上表现为<strong>网络一致性（network consistency）</strong>（Efthimiou et al. 2016）。</li>
</ul>
<p><mark>下面，我们将解释这两个术语的含义以及它们为何重要。</mark></p>

<h3 id="transitivity-consistency"><span id="1212可传递性--一致性"></span><span class="section-number">12.1.2</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#transitivity-consistency">可传递性 &amp; 一致性</a><a class="anchor" href="#transitivity-consistency" aria-label="链接到 12.1.2 可传递性 &amp; 一致性"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>网状Meta分析无疑是对标准Meta分析方法的有益扩展，但其有效性仍有争议。对网状Meta分析的大多数批评集中在间接证据的使用上（Edwards等，2009；Ioannidis，2006），尤其是在存在直接证据的情况下。</p>
<p>关键问题在于，随机试验中参与者被随机分配到干预组（如A或B），但网状Meta分析中的试验条件（治疗组合）本身并非随机选择。这本身不会导致网状Meta分析模型产生偏倚（Dias等，2018）。只有当某一特定比较在试验中的选择或未被选择依赖于该比较的真实效应时，模型才会出现偏倚（Dias等，2013）。以下展开具体说明。</p>
<p><strong>可传递性假设</strong>的核心原则是，我们可以合并直接证据（例如， A vs. B 和 C vs. B 的证据）来生成关于一个相关比较（例如 A vs. C）的间接证据。其与可交换性概念相关。</p>
<p><strong>可交换性假设</strong>是指任一比较项 i 的真实效应量 \(\theta_i\)，均是从一个&quot;总体 &quot;真实效应量分布中随机且独立抽取的结果，即只要是比较A 和 B 的研究，所得出的结果全部是从一个“总体”的真实效应量分布中随机独立抽取的结果，是可交换的。</p>
<p>在网状Meta分析里，关键假设是无论一项比较在某项试验中实际得到评估还是“缺失”，其效应都是可交换的。<br />
因为原始研究中的干预选择永远不可能是随机的，因此也不可能在一个实验中纳入所有的研究方法，干预总是特定选择的，只要这个选择不是因为特定干预有或没有效果而被选择，就不会出现偏倚。</p>
<p>关键假设是，同一项比较（如 A - B）的效应在各试验间具有可交换性，无论试验实际评估了这项比较，还是这项比较在试验中“缺失”。在网状Meta分析中，当某个比较 i 的效应估计值 \(\hat\theta_i\) 以从总体真实效应分布中随机、独立抽取的真实效应为基础时，就满足可交换性，无论该效应量是通过直接证据还是间接证据得出的。</p>
<p>当协变量或效应修饰因素在相关研究中分布不均时，可传递性假设可能被违反（Song等，2009）。<strong>它无法用统计方法检验，但可通过纳入人群、方法和目标条件相似的研究降低风险（Salanti等，2014）。</strong> 可传递性的统计表现是一致性，不一致性是其对立面（Efthimiou等，2016；Cipriani等，2013）。</p>
<p><strong>一致性</strong>是指基于直接证据得到的某个比较（例如 A vs. B）的相对效应，与基于间接证据得到的该比较的相对效应之间<strong>没有差异</strong>（Schwarzer, Carpenter, and Rücker 2015, chap. 8）</p>
<div class="formula" id="eq:nw3">\begin{equation} \theta_{\text{A,B}}^{\text{indirect}} = \theta_{\text{A,B}}^{\text{direct}} \tag{12.3} \end{equation}</div>
<p>常采用<strong>网络热图（net heat plots）</strong> 和 <strong>节点拆分法（node splitting）</strong> 来诊断不一致性，我们将在下面的部分中更详细地描述这些方法。</p>
<p><mark>所以：</mark></p>
<ol>
<li>检验可传递性（通过纳入人群，例如平均年龄，性别等特征、方法和目标条件相似的研究降低风险）</li>
<li>检验一致性（直接比较和间接比较之间的相对效应是否存在差异）</li>
</ol>

<h3 id="netw-which-model"><span id="1213network-meta-analysis-模型"></span><span class="section-number">12.1.3</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#netw-which-model">Network Meta-Analysis 模型</a><a class="anchor" href="#netw-which-model" aria-label="链接到 12.1.3 Network Meta-Analysis 模型"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>到这里，我们已经介绍了网状Meta分析模型的基本理论与假设。此前，我们借助一个仅有三个节点和边的简单网络来辅助说明。但在实际应用中，网状Meta分析纳入的治疗数量往往更多，这会使网络迅速变得更为复杂，如下面例子所示：</p>
<figure><a href="/assets/reading-notes/dmar-note-12/fig-04.png"><img src="/assets/reading-notes/dmar-note-12/fig-04.png" width="2464" height="850" style="width:min(100%,749px)" alt="由多种治疗组成的比较网络" loading="lazy"></a></figure>
<p>随着网络中治疗数量S的增加，我们需要估计的（直接和间接）成对比较数量C会急剧上升：</p>
<figure><a href="/assets/reading-notes/dmar-note-12/fig-05.png"><img src="/assets/reading-notes/dmar-note-12/fig-05.png" width="768" height="576" style="width:min(100%,749px)" alt="治疗数与成对比较数的关系" loading="lazy"></a></figure>
<p>因此，为高效且内部一致地汇总网状Meta分析中的所有可用网络数据，我们需要一种计算模型。目前已开发出多种用于网状Meta分析的统计方法（Efthimiou等，2016），<strong>后续我们将讨论频率学派模型和贝叶斯层次模型及其在R中的实现。</strong></p>
<aside class="boxinfo">
<p><strong>我应该使用哪种建模方法？</strong></p>
<p>尽管网状Meta分析模型的统计方法存在差异，但好消息是当样本量足够大时，都应产生相同的结果（Shim等，2019）。一般而言，各种网状Meta分析方法的有效性并无高下之分，我们可根据方法是否直观，或实现该方法的R包功能来选择（Efthimiou等，2016）。<br />
在大多数学科中，基于频率学派推断的方法仍比贝叶斯方法更常见，部分人可能<strong>更易理解由频率学派模型得出的结果</strong>。不过，<strong>下文介绍的频率学派网状Meta分析方法在R中的实现尚不支持Meta回归</strong>，而贝叶斯模型支持。<br />
<mark>实践中，一种有效策略是：主要分析选一种方法，敏感性分析用另一种方法。若二者结论一致，则可增强我们对研究结果可信度的信心。</mark></p>
</aside>

<h2 id="frequentist-ma"><span id="122frequentist-network-meta-analysis"></span><span class="section-number">12.2</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#frequentist-ma">Frequentist Network Meta-Analysis</a><a class="anchor" href="#frequentist-ma" aria-label="链接到 12.2 Frequentist Network Meta-Analysis"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>接下来，我们将介绍如何使用 <code>{netmeta}</code> 包进行网状Meta分析（NMA）（Rücker 等人，2020 年）。该包能够在频率学派的框架内估计 NMA 模型。 <code>{netmeta}</code> 所采用的方法源自图论技术，这些技术最初是为电气网络而开发的（Rücker，2012 年）。</p>
<aside class="boxinfo">
<p><strong>概率的频率主义解释</strong></p>
<p>频率学派常用预期频率来解释事件 E 的概率。假如将某个过程（例如实验）重复非常多次，事件 E 预期出现的频率就是该学派对其概率的定义（Aronow 和 Miller，2019 年，第 1.1.1 节）。频率学派的理念是许多定量研究者日常所采用的统计方法的核心所在，比如显著性检验、置信区间的计算或者 p 值的确定等。</p>
</aside>

<h3 id="the-graph-theoretical-model"><span id="1221图论模型"></span><span class="section-number">12.2.1</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#the-graph-theoretical-model">图论模型</a><a class="anchor" href="#the-graph-theoretical-model" aria-label="链接到 12.2.1 图论模型"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>下面介绍<code>netmeta</code>包中 NMA 模型的构建要点：</p>
<p>假设我们已从若干原始研究中收集了效应量数据，接下来需遍历全部K项试验，统计治疗比较总数 M（由这 K 项试验产生的 <strong>两两处理比较（pairwise comparisons）</strong> 总数，若一项三臂试验比较 A、B、C，则该试验贡献 3 组比较：A-B、A-C、B-C）。随后计算每个比较 m 的效应量 \(\hat\theta_m\)，并将所有效应量汇总在向量 \(\boldsymbol{\hat\theta} = (\hat\theta_1, \hat\theta_2, \dots, \hat\theta_M)\) 中。为了进行 NMA，我们现在需要一个模型来描述这个观测效应量向量 \(\boldsymbol{\hat\theta}\) 是如何产生的：在<code>{netmeta}</code>中，使用如下模型 (<a href="https://doing-meta.guide/references#ref-schwarzer2015meta">Schwarzer, Carpenter, and Rücker 2015, chap. 8</a>)：</p>
<div class="formula" id="eq:nw4">\begin{equation} \boldsymbol{\hat\theta} =\boldsymbol{X} \boldsymbol{\theta}_{\text{treat}} + \boldsymbol{\epsilon} \tag{12.4} \end{equation}</div>
<p>我们假设观测效应量向量 \(\boldsymbol{\hat\theta}\) 是由等式的右侧——即我们的模型所生成的。第一部分 \(\boldsymbol{X}\) 是一个 \(m×n\) 的设计矩阵，其中每列代表一种治疗，每行代表一项治疗比较。同一行中的 1 和 -1 标明所比较的两种治疗，其所在列分别对应这两种治疗。</p>
<p>简单解释就是：<mark>把比较关系编码成矩阵</mark></p>
<div class="table-wrap" tabindex="0"><table class="text-table">
<thead>
<tr>
<th>符号</th>
<th>意义</th>
</tr>
</thead>
<tbody>
<tr>
<td>\(m\)</td>
<td>所有研究拆分后得到的 <strong>成对处理比较</strong>（pairwise comparisons）总数</td>
</tr>
<tr>
<td>\(n\)</td>
<td>网络中涉及的 <strong>干预（treatments）</strong> 数目</td>
</tr>
</tbody>
</table></div>
<ul>
<li>
<p><strong>维度</strong>：\(X\) 是一个 \(m \times n\) 的矩阵。</p>
<ul>
<li><strong>行</strong>（\(m\)）对应一条具体的治疗比较。</li>
<li><strong>列</strong>（\(n\)）对应一个具体的治疗。</li>
</ul>
</li>
</ul>
<p><mark>行的构造规则：</mark></p>
<p>对于任意一次比较「治疗 A vs B」，在对应行里：</p>
<ul>
<li>
<p>把治疗 A 所在列记为 <strong>1</strong>；</p>
</li>
<li>
<p>把治疗 B 所在列记为 <strong>−1</strong>；</p>
</li>
<li>
<p>其余治疗所在列记为 0。</p>
</li>
</ul>
<aside class="boxinfo">
<p><strong>含义</strong>：<br />
1 表示该行把治疗 A 作为“效果方向”的正向；<br />
−1 表示与之比较的治疗 B；<br />
0 表示本行并未涉及其他治疗。</p>
</aside>

<h4 id="matrix-example"><span id="例子"></span>例子<a class="anchor" href="#matrix-example" aria-label="链接到 例子"><i class="fas fa-link" aria-hidden="true"></i></a></h4>
<p>假设网络中有 3 个治疗：A、B、C。三种可能的比较与 XXX 如下：</p>
<div class="table-wrap" tabindex="0"><table class="text-table">
<thead>
<tr>
<th>比较</th>
<th>A 列</th>
<th>B 列</th>
<th>C 列</th>
</tr>
</thead>
<tbody>
<tr>
<td>A vs B</td>
<td>1</td>
<td>−1</td>
<td>0</td>
</tr>
<tr>
<td>A vs C</td>
<td>1</td>
<td>0</td>
<td>−1</td>
</tr>
<tr>
<td>B vs C</td>
<td>0</td>
<td>1</td>
<td>−1</td>
</tr>
</tbody>
</table></div>
<p>写成矩阵形式：</p>
<div class="formula" id="example-matrix">\[X=\begin{pmatrix} 1 &amp; -1 &amp; 0\\ 1 &amp; 0 &amp; -1\\ 0 &amp; 1 &amp; -1 \end{pmatrix}.\]</div>
<p><mark>用矩阵表示观测效应量与真实治疗效应的关系</mark>（再次回到公式12.4）：</p>
<div class="formula" id="eq:nw4-model">\begin{equation} \boldsymbol{\hat\theta} =\boldsymbol{X} \boldsymbol{\theta}_{\text{treat}} + \boldsymbol{\epsilon} \tag{12.4}\label{nw4-model} \end{equation}</div>
<p>其中</p>
<ul>
<li>
<p>该公式中最重要的部分是向量 \(\boldsymbol{\theta}_{\text{treat}}\)，它包含网络中 \(n\) 种不同治疗各自的<strong>真实效应</strong>。这个向量正是我们的网状Meta分析模型所需要估计的内容，因为它使我们能够确定我们网络中哪些治疗方式是最有效的。</p>
</li>
<li>
<p>\(\boldsymbol{\epsilon}\) 是抽样误差（通常服从零均值、已知或可估计的方差）。参数 \(\boldsymbol{\epsilon}\) 是一个向量，其中包含了所有比较中的抽样误差 \(\epsilon_m\) 。每个比较的抽样误差被假定是从均值为零、方差为 \(\sigma^2_m\) 的高斯正态分布中随机抽取得到的：</p>
</li>
</ul>
<div class="formula" id="eq:nw4-error">\begin{equation} \epsilon_m \sim \mathcal{N}(0,\sigma_m^2) \tag{12.4}\label{nw4-error} \end{equation}</div>
<ul>
<li>即矩阵中每条观测获得一个相对效应 + 抽样误差，遍历\(\boldsymbol{X}\) 后获得等式左侧的 \(\hat{\theta}\)</li>
</ul>
<p><mark>为什么要用这种编码?</mark></p>
<div class="table-wrap" tabindex="0"><table class="text-table">
<thead>
<tr>
<th>目的</th>
<th>解释</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>统一表示双臂与多臂试验</strong></td>
<td>把多臂试验拆解为若干成对比较后，用同一套 1 / −1 / 0 规则即可编码全部研究。</td>
</tr>
<tr>
<td><strong>方便矩阵运算</strong></td>
<td>估计 \(\boldsymbol{\theta}_{\text{treat}}\) 的过程中，可直接用线性模型或广义最小二乘等矩阵方法求解。</td>
</tr>
<tr>
<td><strong>自动保证“平衡约束”</strong></td>
<td>由于每行 1 与 −1 相抵，\(\beta\) 的估计不会受多臂试验内部对比非独立性的影响；配合协方差矩阵还能正确处理多臂试验产生的相关性。</td>
</tr>
</tbody>
</table></div>
<p>为了说明该模型公式（见 <a href="https://doing-meta.guide/references#ref-schwarzer2015meta">Schwarzer, Carpenter, and Rücker 2015, 189</a>），假设我们的 NMA 包含 K = 5 项研究。每项研究都包含一个独特的治疗对比（即 K = M）。这些对比分别是 A - B、A - C、A - D、B - C 和 B - D。这便形成了一个（已观测到的）对比向量: <span class="wide-math">\(\boldsymbol{\hat\theta} = (\hat\theta_{1\text{，A,B}}，\hat\theta_{2\text{，A,C}}，\hat\theta_{4\text{，A,D}}，\hat\theta_{4\text{，B,C}}，\hat\theta_{5\text{，B,D}})^\top\)</span> 。我们的目标是估计网络中四种治疗各自的真实效应量，\(\boldsymbol{\theta}_{\text{treat}} = (\theta_{\text{A}}，\theta_{\text{B}}，\theta_{\text{C}}，\theta_{\text{D}})^\top\) 。如果我们将这些参数代入我们的模型公式，就会得到以下方程：</p>
<div class="formula" id="eq:nw5">\begin{align} \boldsymbol{\hat\theta} &amp;= \boldsymbol{X} \boldsymbol{\theta}_{\text{treat}} + \boldsymbol{\epsilon} \notag \\ \begin{bmatrix} \hat\theta_{1\text{,A,B}} \\ \hat\theta_{2\text{,A,C}} \\ \hat\theta_{3\text{,A,D}} \\ \hat\theta_{4\text{,B,C}} \\ \hat\theta_{5\text{,B,D}} \\ \end{bmatrix} &amp;= \begin{bmatrix} 1 &amp; -1 &amp; 0 &amp; 0 \\ 1 &amp; 0 &amp; -1 &amp; 0 \\ 1 &amp; 0 &amp; 0 &amp; -1 \\ 0 &amp; 1 &amp; -1 &amp; 0 \\ 0 &amp; 1 &amp; 0 &amp; -1 \\ \end{bmatrix} \begin{bmatrix} \theta_{\text{A}} \\ \theta_{\text{B}} \\ \theta_{\text{C}} \\ \theta_{\text{D}} \\ \end{bmatrix} + \begin{bmatrix} \epsilon_{1} \\ \epsilon_{2} \\ \epsilon_{3} \\ \epsilon_{4} \\ \epsilon_{5} \\ \end{bmatrix} \tag{12.5} \end{align}</div>
<p>注：\(\boldsymbol{\hat{\theta}}\) 可能是多个值，取决于矩阵中 \(n\) 的数量</p>
<p>值得注意的是，在目前的形式下，这个模型公式从数学的角度来看是有问题的。现在，这个模型被过度参数化了。我们的模型中有太多的参数 \(\boldsymbol{\theta}_{\text{treat}}\)，无法根据手头的信息进行估计。</p>
<p>这与设计矩阵\(\boldsymbol{X}\)的<strong>不满秩</strong>有关。在我们的例子中，当矩阵的列并非全部<strong>相互独立</strong>时，该矩阵就不是<strong>满秩</strong>矩阵；或者换句话说，当独立列的数量少于总列数（n）时，就会出现这种情况。因为我们正在处理一个<strong>治疗网络</strong>，所以很明显，治疗组合之间不会完全相互独立。例如，治疗 D 的列（第四列）可以被描述为前三列的<strong>线性组合</strong>。<strong>因此其不可逆。</strong> 无法直接使用（加权）最小二乘法来估计\(\boldsymbol{\theta}_{\text{treat}}\)。</p>
<p>netmeta包中实现的图论方法会建立一个Moore-Penrose伪逆矩阵，允许使用<strong>加权最小二乘法</strong>来计算我们网络模型的拟合值。该程序同样能处理<strong>多臂试验</strong>（即试验中包括不止一个两两比较）。多臂比较是相关的，因为至少有一种治疗参与了多次比较。如果模型未考虑这种相关性，就会高估多臂试验中各项比较的精确度。</p>
<p>此外，该模型还允许我们纳入<strong>研究间异质性</strong>的估计（\(s^2_m + \hat\tau^2\)）。在 netmeta 包中，\(τ^2\)的值是采用DerSimonian-Laird 估计量的改编版本来估计的（Jackson, White, and Riley 2013，另见第4.1.2.1节）。</p>
<p>还可以计算  \(I^2\) 的等效指标，该指标在此处代表了我们网络中的<strong>不一致性</strong>。与 Higgins 和 Thompson 的公式（见第 5.1.2 节）类似，此版本的 \(I^2\) 也是由 Q 统计量推导得出。然而，在网状Meta分析中，Q为网络中的总异质性（也记为\(Q_{total}\)）。因此，公式如下所示：</p>
<div class="formula" id="eq:nw6">\begin{equation} I^2 = \text{max} \left(\frac{Q_{\text{total}}-\text{d.f.}} {Q_{\text{total}}}, 0 \right) \tag{12.6} \end{equation}</div>
<p>为防止得到负值。Q 统计量有时会因抽样误差导致 \(Qtotal&lt;d.f.\)，此时按照定义 \(I^{2}\) 应视为 0。</p>
<p>我们网络中的自由度是：</p>
<div class="formula" id="eq:nw7">\begin{equation} \text{d.f.} = \left( \sum^K_{k=1}p_k-1 \right)- (n-1) \tag{12.7} \end{equation}</div>
<p>其中，\(K\) 为研究总数，\(p\) 为第 k 项研究中的条件数，\(n\) 为网络模型中的治疗总数。</p>
<p>假设：</p>
<ul>
<li>K=3 个试验，治疗臂数分别为 2、3、2（即 p1=2, p2=3, p3=2）</li>
<li>网络共有 n=4种治疗</li>
</ul>
<p>则：</p>
<ul>
<li><span class="wide-math">\(d.f.=[(2+3+2)−1]−(4−1)=  6−1−3=2.\)</span></li>
</ul>
<p>因此，对应的 \(Q_{\text{total}}\) 应当在 2 个自由度的 \(\chi^2\) 分布下进行显著性检验。</p>

<h3 id="frequentist-network-meta-analysis-in-r"><span id="1222frequentist-network-meta-analysis-inr"></span><span class="section-number">12.2.2</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#frequentist-network-meta-analysis-in-r">Frequentist Network Meta-Analysis in <em>R</em></a><a class="anchor" href="#frequentist-network-meta-analysis-in-r" aria-label="链接到 12.2.2 Frequentist Network Meta-Analysis in R"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>下面，我们将使用<code>{netmeta}</code>进行 NMA</p>
<p>首先安装包，然后从库中加载它：</p>
<div class="r-example">
{% highlight r %}
# 首先安装包
install.packages("netmeta")
# 然后从库中加载它
library(netmeta)
{% endhighlight %}
</div>

<h4 id="data-preparation-1"><span id="12221数据准备"></span><span class="section-number">12.2.2.1</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#data-preparation-1">数据准备</a><a class="anchor" href="#data-preparation-1" aria-label="链接到 12.2.2.1 数据准备"><i class="fas fa-link" aria-hidden="true"></i></a></h4>
<p>我们使用 <code>TherapyFormats</code> 数据集。该数据集是基于一项真实的 NMA 建模的，该分析评估了<strong>不同形式的认知行为疗法对抑郁症的疗效</strong>（P. Cuijpers, Noma, et al. 2019）。所有纳入的研究都是在后测时测量了对抑郁症状影响的随机对照试验。纳入比较的效应量以两种干预方式之间的<strong>标准化均数差</strong>（SMD）表示。</p>
<aside class="boxinfo">
<p><strong>“TherapyFormats” 数据集</strong></p>
<p><code>TherapyFormats</code>  是 <strong>{dmetar}</strong> 包的一部分。如果你已经安装并加载了 <strong>{dmetar}</strong>，运行 <code>data(TherapyFormats)</code> 就会将该数据集自动保存在你的 <em>R</em> 环境中，随后即可使用。</p>
</aside>
<div class="r-example">
{% highlight r %}
library(dmetar)
data(TherapyFormats)
{% endhighlight %}
</div>
<div class="r-example">
{% highlight r %}
library(dmetar)
data(TherapyFormats)

head(TherapyFormats[1:5])

{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>##          author     TE  seTE treat1 treat2
## 1  Ausbun, 1997  0.092 0.195    ind    grp
## 2  Crable, 1986 -0.675 0.350    ind    grp
## 3  Thiede, 2011 -0.107 0.198    ind    grp
## 4 Bonertz, 2015 -0.090 0.324    ind    grp
## 5     Joy, 2002 -0.135 0.453    ind    grp
## 6   Jones, 2013 -0.217 0.289    ind    grp</samp></pre>
</div>
<ul>
<li><strong>要使用</strong> <strong>netmeta</strong>，我们数据集中的所有效应量必须已经预先计算好，也就是数据集中需要包含 TE 和 seTE 两列数据，我们可以使用 <code>metafor</code> 或 <code>meta</code> 包 pairwise() 完成这些计算。</li>
<li>treat1和treat2表示正在比较的两个条件。</li>
<li>studlab列包含独特的研究标签，表示从哪个研究中提取了特定的处理比较。本列有助于检查<strong>多臂研究（即有多个比较的研究）</strong>。我们可以使用<code>table()</code>和<code>as.matrix</code>来实现这一点：</li>
</ul>
<div class="r-example">
{% highlight r %}
as.matrix(table(TherapyFormats$author))
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [...]
## Bengston, 2004              1
## Blevins, 2003               1
## Bond, 1988                  1
## Bonertz, 2015               1
## Breiman, 2001               3
## [...]</samp></pre>
</div>
<p>我们的 <code>TherapyFormats</code> 数据集仅包含一项多臂试验，即 Breiman, 2001 所进行的那项试验。从我们的观察来看，该试验包含了三项对比，而其他所有试验都只包含一项对比。</p>
<p><mark><strong>在准备网状Meta分析数据时，需要注意：</strong></mark></p>
<ul>
<li>
<p>在数据集中包含一个研究标签列。</p>
</li>
<li>
<p>为每个单独的研究赋予一个唯一名称。</p>
</li>
<li>
<p>同一项研究若提供两项或更多比较，这些比较必须使用完全相同的研究标签。</p>
</li>
</ul>

<h4 id="model-fitting-2"><span id="12222模型拟合"></span><span class="section-number">12.2.2.2</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#model-fitting-2">模型拟合</a><a class="anchor" href="#model-fitting-2" aria-label="链接到 12.2.2.2 模型拟合"><i class="fas fa-link" aria-hidden="true"></i></a></h4>
<p><mark>我们现在可以使用<code>netmeta</code>拟合我们的第一个NMA模型。最重要的参数如下所示：</mark></p>
<ul>
<li>
<p>TE：数据集中包含每个比较的<strong>效应量的列</strong>的名称。</p>
</li>
<li>
<p>seTE：记录各项比较的<strong>标准误</strong>的列名。</p>
</li>
<li>
<p>treat1：数据集中包含<strong>第一个干预名称的列</strong>的名称。</p>
</li>
<li>
<p>treat2：数据集中包含<strong>第二个干预名称的列</strong>的名称。</p>
</li>
<li>
<p>studlab：从中提取比较的研究标签。尽管此参数是可选的，但建议始终指定，这是<strong>让函数识别网络中是否存在多臂试验的唯一方法</strong>。</p>
</li>
<li>
<p>data：数据集的名称。</p>
</li>
<li>
<p>sm：用于指定我们所使用的效应量类型，包括：&quot;RD&quot;（风险差）、&quot;RR&quot;（风险比）、&quot;OR&quot;（比值比）、&quot;HR&quot;（瞬时风险比）、&quot;MD&quot;（均数差）、&quot;SMD&quot;（标准化均数差）等。</p>
</li>
<li>
<p>fixed：指示是否应进行固定效应模型的网状Meta分析（TRUE/FALSE）</p>
</li>
<li>
<p>random：指示是否应该使用随机效应模型（TRUE/FALSE）</p>
</li>
<li>
<p>reference.group：指定其他所有治疗与哪一种参照治疗进行比较。</p>
</li>
<li>
<p>tol.multiarm：设定多臂试验中各项比较的效应量及其标准误允许出现多大程度的不一致（数值形式的容差阈值）。</p>
</li>
<li>
<p>details.chkmultiarm：是否打印效应量不一致的多臂比较的估计值（TRUE/FALSE）。</p>
</li>
<li>
<p>sep.trts：用于指定在比较标签中使用的分隔符字符（例如“ vs. ”）。</p>
</li>
</ul>
<p>我们将结果保存为<code>m.netmeta</code>，并设定常规护理 (&quot;cau&quot;) 作为参照组。我们假设采用<code>固定效应模型</code>是适合的，代码如下：</p>
<div class="r-example">
{% highlight r %}
m.netmeta <- netmeta(TE = TE,
                     seTE = seTE,
                     treat1 = treat1,
                     treat2 = treat2,
                     studlab = author,
                     data = TherapyFormats,
                     sm = "SMD",
                     fixed = TRUE,
                     random = FALSE,
                     reference.group = "cau",
                     details.chkmultiarm = TRUE,
                     sep.trts = " vs ")
summary(m.netmeta)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## Original data (with adjusted standard errors for multi-arm studies):
##
##                    treat1 treat2    TE seTE seTE.adj narms multiarm
## [...]
## Burgan, 2012          ind    tel -0.31 0.13   0.1390     2
## Belk, 1986            ind    tel -0.17 0.08   0.0830     2
## Ledbetter, 1984       ind    tel -0.00 0.23   0.2310     2
## Narum, 1986           ind    tel  0.03 0.33   0.3380     2
## Breiman, 2001         ind    wlc -0.75 0.51   0.6267     3        *
## [...]
##
## Number of treatment arms (by study):
##                          narms
## Ausbun, 1997                 2
## Crable, 1986                 2
## Thiede, 2011                 2
## Bonertz, 2015                2
## Joy, 2002                    2
## [...]
##
## Results (fixed effects model):
##
##                treat1 treat2   SMD         95%-CI      Q leverage
## Ausbun, 1997      grp    ind  0.06 [ 0.00;  0.12]   0.64     0.03
## Crable, 1986      grp    ind  0.06 [ 0.00;  0.12]   3.05     0.01
## Thiede, 2011      grp    ind  0.06 [ 0.00;  0.12]   0.05     0.03
## Bonertz, 2015     grp    ind  0.06 [ 0.00;  0.12]   0.01     0.01
## Joy, 2002         grp    ind  0.06 [ 0.00;  0.12]   0.02     0.00
## [....]
##
## Number of studies: k = 182
## Number of treatments: n = 7
## Number of pairwise comparisons: m = 184
## Number of designs: d = 17
##
## Fixed effects model
##
## Treatment estimate (sm = 'SMD', comparison: other treatments vs 'cau'):
##         SMD             95%-CI      z  p-value
## cau       .                  .      .        .
## grp -0.5767 [-0.6310; -0.5224] -20.81 &lt; 0.0001
## gsh -0.3940 [-0.4588; -0.3292] -11.92 &lt; 0.0001
## ind -0.6403 [-0.6890; -0.5915] -25.74 &lt; 0.0001
## tel -0.5134 [-0.6078; -0.4190] -10.65 &lt; 0.0001
## ush -0.1294 [-0.2149; -0.0439]  -2.97   0.0030
## wlc  0.2584 [ 0.2011;  0.3157]   8.84 &lt; 0.0001
##
##
## Quantifying heterogeneity / inconsistency:
## tau^2 = 0.26; tau = 0.51; I^2 = 89.6% [88.3%; 90.7%]
##
## Tests of heterogeneity (within designs) and inconsistency (between designs):
##                       Q d.f.  p-value
## Total           1696.84  177 &lt; 0.0001
## Within designs  1595.02  165 &lt; 0.0001
## Between designs  101.83   12 &lt; 0.0001</samp></pre>
</div>
<p>输出结果包含丰富信息。</p>
<ol>
<li>
<p>首先展示了各项比较的效应量，其中<strong>星号标记的多臂研究</strong>已进行标准误校正（考虑效应量相关性）。随后列出了各项研究的干预组数量。</p>
</li>
<li>
<p>下一个表格显示了固定效应网状Meta分析模型中各项比较的<strong>拟合值</strong>。其中Q值列尤为关键，它揭示了各比较对网络不一致性的贡献程度。例如，Crable（1986）的研究Q值高达3.05，表明其贡献较大。</p>
</li>
<li>
<p>网络的基本信息也展示在输出中。</p>
</li>
<li>
<p>接下来是网状Meta分析的核心部分，即<strong>各项治疗的效应估计</strong>。所有治疗均与常规护理（“cau”）比较，因此不显示参照组 cau 自身的效应值。值得注意的是，网络中存在高度异质性/不一致性（I²=89.6%），这提示<strong>固定效应模型可能并不适用</strong>。</p>
</li>
<li>
<p>最后的<strong>异质性检验</strong>将总异质性分解为设计内异质性与设计间不一致性。<strong>设计</strong>指试验中包含的治疗条件组合（如A-B或A-B-C）。<strong>设计内异质性</strong>指完全相同设计的不同研究间存在的真实效应差异，而<strong>设计间变异</strong>反映网络中的不一致性（即直接比较和间接比较的结果冲突）。两项检验结果均具有统计学意义（p &lt; 0.001）。</p>
</li>
</ol>
<ul>
<li>这提示随机效应模型可能更合适。为了进一步验证这一点，我们可以使用<strong>包含完整设计与治疗交互作用的随机效应模型</strong>计算总不一致性（J. Higgins等，2012）。为此，我们只需将<strong>m.netmeta</strong> 对象输入 <code>decomp.design()</code>中：</li>
</ul>
<div class="r-example">
{% highlight r %}
decomp.design(m.netmeta)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## Q statistics to assess homogeneity / consistency
##  [...]
## Design-specific decomposition of within-designs Q statistic
##
##      Design      Q df  p-value
##  cau vs grp   82.5 20 &lt; 0.0001
##  cau vs gsh    0.7  7   0.9982
##  cau vs ind  100.0 29 &lt; 0.0001
##  cau vs tel   11.4  5   0.0440
##  [...]
##
## Between-designs Q statistic after detaching of single designs
##
##    Detached design      Q df  p-value
##  [...]
##         ind vs wlc  77.23 11 &lt; 0.0001
##         tel vs wlc  95.45 11 &lt; 0.0001
##         ush vs wlc  95.81 11 &lt; 0.0001
##  gsh vs ind vs wlc 101.78 10 &lt; 0.0001
##
## Q statistic to assess consistency under the assumption of
## a full design-by-treatment interaction random effects model
##
##                    Q df p-value tau.within tau2.within
## Between designs 3.82 12  0.9865     0.5403      0.2919</samp></pre>
</div>
<ul>
<li>
<p>在输出结果中，首先呈现给我们的是一系列 \(Q\) 值，这些值显示了各设计对模型中设计内异质性和设计间不一致性的贡献。</p>
</li>
<li>
<p>输出的最后一部分最重要，其中的 \(Q\) 统计量用于在包含完整设计与治疗交互作用的随机效应模型下评估一致性。</p>
</li>
<li>
<p>我们看到，采用包含完整设计与治疗交互作用的随机效应模型时，\(Q\) 值大幅下降（之前为 101.83，现在为 3.82），设计间不一致性检验的结果也不再具有统计学意义（\(p\) = 0.986）。<span class="marginal">直接比较和间接比较的结果一致，证据可信，因为已经建立了设计内的随机效应。</span>这还表明，随机效应模型可能被用于（至少部分地）解释我们网络模型中的不一致性和异质性。</p>
</li>
</ul>

<h4 id="further-examination-of-the-network-model"><span id="12223网络模型的进一步检验"></span><span class="section-number">12.2.2.3</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#further-examination-of-the-network-model">网络模型的进一步检验</a><a class="anchor" href="#further-examination-of-the-network-model" aria-label="链接到 12.2.2.3 网络模型的进一步检验"><i class="fas fa-link" aria-hidden="true"></i></a></h4>

<h5 id="the-network-graph"><span id="122231网络证据图"></span><span class="section-number">12.2.2.3.1</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#the-network-graph">网络证据图</a><a class="anchor" href="#the-network-graph" aria-label="链接到 12.2.2.3.1 网络证据图"><i class="fas fa-link" aria-hidden="true"></i></a></h5>
<p>在使用 <code>netmeta</code> 包拟合网状Meta分析模型后，可以生成<strong>网络图</strong>。这可以通过 <code>netgraph()</code> 来实现。</p>
<p><code>netgraph()</code> 函数有许多参数，您可以在控制台中运行 <code>?netgraph</code> 来查看这些参数。然而，大多数这些参数都有非常合理的默认值，因此不需要过多指定。</p>
<p>首先，我们将拟合好的模型 <code>m.netmeta</code> 传给函数。由于我们在模型中使用了简短的标签（treat1 和 treat2），所以在绘制时应将其替换为完整的版本（存储在 treat1.long 和 treat2.long 中）。这可以通过 <code>labels</code> 参数来实现，我们需要提供所有治疗的完整名称。治疗标签应与存储在 <code>m.netmeta$trts</code> 中的标签的顺序相同。</p>
<div class="r-example">
{% highlight r %}
# Show treatment order (shortened labels)
m.netmeta$trts
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [1] "cau" "grp" "gsh" "ind" "tel" "ush" "wlc"</samp></pre>
</div>
<div class="r-example">
{% highlight r %}
# Replace with full name (see treat1.long and treat2.long)
long.labels <- c("Care As Usual", "Group",
                 "Guided Self-Help",
                 "Individual", "Telephone",
                 "Unguided Self-Help",
                 "Waitlist")

netgraph(m.netmeta,
         labels = long.labels)
{% endhighlight %}
</div>
<figure><a href="/assets/reading-notes/dmar-note-12/fig-06.png"><img src="/assets/reading-notes/dmar-note-12/fig-06.png" width="1344" height="1344" style="width:min(100%,749px)" alt="不同形式的认知行为疗法比较网络" loading="lazy"></a></figure>
<figure><a href="/assets/reading-notes/dmar-note-12/fig-07.png"><img src="/assets/reading-notes/dmar-note-12/fig-07.png" width="942" height="705" style="width:min(100%,749px)" alt="治疗网络图的绘图示例" loading="lazy"></a></figure>
<p>这个网络图传达了多种信息。</p>
<ol>
<li>
<p>首先，我们可以看到我们网络中的比较的整体结构。这使我们能够更好地理解原始数据中哪些治疗方法相互进行了比较。</p>
</li>
<li>
<p>此外，我们还可以看到图表中的边有不同的粗细。粗细程度代表我们在网络中发现特定比较的频率。例如，许多试验比较了引导式自助疗法和等待名单对照。</p>
</li>
<li>
<p>我们还在网络中看到了多臂试验，它由一个阴影三角形表示。这是 Breiman 的研究，该研究比较了引导式自助疗法、个体治疗和等待名单。</p>
</li>
</ol>
<ul>
<li><mark>网络图函数还允许绘制三维图，这有助于更好地理解复杂的网络结构。该函数需要安装并加载<code>{rgl}</code>包。要生成三维图，我们只需将 <code>dim</code> 参数设置为“3d”。</mark></li>
</ul>
<figure><a href="/assets/reading-notes/dmar-note-12/fig-08.png"><img src="/assets/reading-notes/dmar-note-12/fig-08.png" width="1185" height="1017" style="width:min(100%,749px)" alt="三维治疗网络图" loading="lazy"></a></figure>

<h5 id="visualizing-direct-and-indirect-evidence"><span id="122232可视化直接和间接证据"></span><span class="section-number">12.2.2.3.2</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#visualizing-direct-and-indirect-evidence">可视化直接和间接证据</a><a class="anchor" href="#visualizing-direct-and-indirect-evidence" aria-label="链接到 12.2.2.3.2 可视化直接和间接证据"><i class="fas fa-link" aria-hidden="true"></i></a></h5>
<p>在接下来的步骤中，让我们看看用于估计每个比较的直接和间接证据的比例。<code>{dmetar}</code> 中的<code>direct.evidence.plot</code> 函数就是为此目的而开发的。<br />
该函数会为我们生成一个图表，<strong>该图表展示了用于每个估计比较的直接证据和间接证据所占的百分比</strong>。<code>direct.evidence.plot</code> 函数仅需要我们提供的已拟合的网状Meta分析模型 <code>m.netmeta</code> 作为输入：</p>
<div class="r-example">
{% highlight r %}
library(dmetar)

d.evidence <- direct.evidence.plot(m.netmeta)
plot(d.evidence)
{% endhighlight %}
</div>
<figure><a href="/assets/reading-notes/dmar-note-12/fig-09.png"><img src="/assets/reading-notes/dmar-note-12/fig-09.png" width="1536" height="960" style="width:min(100%,749px)" alt="各治疗比较中的直接证据和间接证据" loading="lazy"></a></figure>
<p>如我们所见，在我们的网络模型中存在若干需要仅依靠间接证据来推断的估计值。该图表还为我们提供了两个额外的指标：每个估计比较的最小并行度和平均路径长度。根据 König, Krahn, and Binder (<a href="https://doing-meta.guide/references#ref-konig2013visualizing">2013</a>) 的研究，<strong>mean path length &gt; 2 表明对这种比较估计应特别谨慎地解读(由于走过的路径长，证据多数由间接比较的证据支持）</strong>。</p>

<h5 id="effect-estimate-table"><span id="122233效果估计表格"></span><span class="section-number">12.2.2.3.3</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#effect-estimate-table">效果估计表格</a><a class="anchor" href="#effect-estimate-table" aria-label="链接到 12.2.2.3.3 效果估计表格"><i class="fas fa-link" aria-hidden="true"></i></a></h5>
<p>接下来，我们可以查看我们网络中针对所有可能的治疗比较的估计值。</p>
<p>为此，我们可以使用保存在 <code>m.netmeta$TE.fixed</code> 中的矩阵（如果使用固定效应模型）或者 <code>m.netmeta$TE.random</code> 中的矩阵（如果使用随机效应模型）。我们需要进行一些预处理步骤，以使矩阵更易于阅读。首先，我们从我们的 <code>m.netmeta</code> 对象中提取数据，并将矩阵中的数字四舍五入到两位小数。</p>
<div class="r-example">
{% highlight r %}
result.matrix <- m.netmeta$TE.fixed
result.matrix <- round(result.matrix, 2)
{% endhighlight %}
</div>
<p>矩阵的两个三角区域所含信息重复，因此我们用以下代码将下三角区域的元素设为缺失值：</p>
<div class="r-example">
{% highlight r %}
result.matrix[lower.tri(result.matrix, diag = FALSE)] <- NA
{% endhighlight %}
</div>
<div class="table-wrap" tabindex="0"><table class="text-table">
<thead>
<tr>
<th>步骤</th>
<th>函数/语法</th>
<th>具体含义</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td><code>lower.tri(result.matrix, diag = FALSE)</code></td>
<td>生成一个与 <code>result.matrix</code> 同尺寸的逻辑矩阵。  <br>- 元素在<strong>下三角</strong>(含行索引 &gt; 列索引) 位置记为 <code>TRUE</code>。  <br>- <code>diag = FALSE</code> 表示主对角线位置设为 <code>FALSE</code>。</td>
</tr>
<tr>
<td>2</td>
<td><code>result.matrix[...]</code></td>
<td>用第 1 步得到的布尔索引挑出 <strong>下三角（不含对角线）</strong> 的所有元素。</td>
</tr>
<tr>
<td>3</td>
<td><code>&lt;- NA</code></td>
<td>将这些被选中的元素统一赋值为 <code>NA</code>。</td>
</tr>
</tbody>
</table></div>
<p>这给出了以下结果：</p>
<div class="r-example">
{% highlight r %}
result.matrix
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>##     cau  grp   gsh  ind   tel   ush   wlc
## cau   0 0.58  0.39 0.64  0.51  0.13 -0.26
## grp  NA 0.00 -0.18 0.06 -0.06 -0.45 -0.84
## gsh  NA   NA  0.00 0.25  0.12 -0.26 -0.65
## ind  NA   NA    NA 0.00 -0.13 -0.51 -0.90
## tel  NA   NA    NA   NA  0.00 -0.38 -0.77
## ush  NA   NA    NA   NA    NA  0.00 -0.39
## wlc  NA   NA    NA   NA    NA    NA  0.00</samp></pre>
</div>
<p>如果我们想在我们的研究论文中报告这些结果，一个不错的做法是<strong>同时将每个效应量估计值的置信区间也包含在内</strong>。这些置信区间可以通过与之前相同的方式获得，即使用 <code>m.netmeta</code> 中的 <code>lower.fixed</code> 和 <code>upper.fixed</code>（或者 <code>lower.random</code> 和 <code>upper.random</code>）矩阵。</p>
<p><strong>导出所有效应量估计值的更便捷方法是使用 <code>netleague</code> 函数</strong>。该函数会生成一张与前面类似的表格。然而，在 <code>netleague</code> 生成的矩阵中：</p>
<ul>
<li><strong>上三角部分只会显示我们网络中可用的直接比较的合并效应量</strong>，有点像如果我们对每个比较都进行了常规的Meta分析所能得到的结果。由于我们没有所有比较的直接证据，矩阵上三角部分的一些单元格将为空。</li>
<li><strong><code>netleague</code> 生成的矩阵的下三角部分包含每个比较的效应量估计值</strong>（即使对于只有间接证据可用的比较也是如此）。</li>
</ul>
<p><code>netleague</code> 的输出可以轻松导出为一个<code>.csv</code> 文件。它可以用于在一个表格中报告我们网状Meta分析的综合结果。使用此函数的另一个优点是，效应量估计值和置信区间将在每个单元格中一起显示。假设我们想要生成这样一个治疗效应估计表，并将其保存为一个名为 “netleague.csv” 的 .csv 文件。这可以通过以下代码实现：</p>
<div class="r-example">
{% highlight r %}
# Produce effect table
netleague <- netleague(m.netmeta,
                       bracket = "(", # use round brackets
                       digits=2)      # round to two digits

# Save results (here: the ones of the fixed-effect model)
write.csv(netleague$fixed, "netleague.csv")
{% endhighlight %}
</div>
<figure><a href="/assets/reading-notes/dmar-note-12/fig-10.png"><img src="/assets/reading-notes/dmar-note-12/fig-10.png" width="1683" height="258" style="width:min(100%,749px)" alt="治疗效应估计表" loading="lazy"></a></figure>

<h5 id="treatment-ranking"><span id="122234治疗排名"></span><span class="section-number">12.2.2.3.4</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#treatment-ranking">治疗排名</a><a class="anchor" href="#treatment-ranking" aria-label="链接到 12.2.2.3.4 治疗排名"><i class="fas fa-link" aria-hidden="true"></i></a></h5>
<p>我们可以回答的问题：哪种干预方式获得了最大的效应量？<code>{netmeta}</code> 中的 <code>netrank</code> 函数可以帮助我们回答这个问题。<strong>该函数允许我们生成治疗方法的排名</strong>，表明哪种治疗方法可能产生最大的益处。</p>
<p><code>netrank</code> 函数与 <code>netmeta</code> 工具自身所采用的模型一样，也是基于频率学派方法的。这种频率学派方法使用 <code>P-score</code> 来对治疗方案进行排序，该分数衡量的是一个治疗方案优于另一个治疗方案的确定性程度，这一确定性程度是针对所有竞争治疗方案进行平均计算得出的。<strong>P-score已被证明与 SUCRA 等价</strong>（Rücker 和 Schwarzer，2015），我们将在关于贝叶斯网状Meta分析的章节中对其进行详细介绍。</p>
<p><strong><code>netrank</code> 函数需要我们的 <code>m.netmeta</code> 模型</strong>作为输入。<strong>此外，我们还应指定 <code>small.values</code> 参数</strong>，该参数用于确定在比较中较小（即为负值）的效应量表示有益（&quot;good&quot;）还是有害（&quot;bad&quot;）。在这里，我们使用 small.values = &quot;good&quot;，表明该指标为低优指标（即该干预的值越低，对抑郁症状的改善越有效）。</p>
<div class="r-example">
{% highlight r %}
netrank(m.netmeta, small.values = "good") # 或者设置为 small.values = "desirable"
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>##     P-score
## ind  0.9958
## grp  0.8184
## tel  0.6837
## gsh  0.5022
## ush  0.3331
## cau  0.1669
## wlc  0.0000</samp></pre>
</div>
<p>我们可以看到，个体治疗（<code>ind</code>）的 <code>P-score</code> 最高，提示这种治疗形式可能特别有帮助。相反，等待名单（<code>wlc</code>）的 P-score 为零，这似乎与我们的直觉相符，即仅仅让患者等待治疗并非最佳选择。</p>
<p><strong>然而，绝不能仅仅因为某种治疗方法在排名中得分最高，就自动得出它是“最佳”的结论</strong>(<a href="https://doing-meta.guide/references#ref-mbuagbaw2017approaches">Mbuagbaw et al. 2017</a>)。为了更好地直观呈现我们网络中的不确定性，可以制作一个森林图，在该图中，一种条件被用作对照组。</p>
<p>在 <code>{netmeta}</code> 中，可以通过使用 <strong><code>forest()</code></strong> 函数来实现这一目标。 <code>{netmeta}</code> 中的 <code>forest()</code> 函数与 <code>{meta}</code> 包中同名函数的工作方式非常相似。在森林图中我们需要使用 <code>reference.group</code> 参数来指定参照组。这里我们再次以常规护理（<code>cau</code>）为参照组。</p>
<div class="r-example">
{% highlight r %}
forest(m.netmeta,
       reference.group = "cau",
       sortvar = TE,
       xlim = c(-1.3, 0.5),
       smlab = paste("Therapy Formats vs. Care As Usual \n",
                     "(Depressive Symptoms)"),
       drop.reference.group = TRUE,
       label.left = "Favors Intervention",
       label.right = "Favors Care As Usual",
       labels = long.labels)
{% endhighlight %}
</div>
<figure><a href="/assets/reading-notes/dmar-note-12/fig-11.png"><img src="/assets/reading-notes/dmar-note-12/fig-11.png" width="1152" height="768" style="width:min(100%,749px)" alt="相对于常规护理的治疗效应森林图" loading="lazy"></a></figure>
<p><strong>该森林图表明，除了个体治疗之外，还有其他表现优异的治疗方式</strong>。我们还注意到，一些置信区间存在重叠现象。这使得做出明确的决策变得较为困难。虽然个体治疗似乎确实能产生最佳效果，但除了 <code>waitlist</code>，还有几种治疗方式与常规护理相比也能带来可观的获益。</p>

<h4 id="evaluating-the-validity-of-the-results"><span id="12224评估结果的有效性"></span><span class="section-number">12.2.2.4</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#evaluating-the-validity-of-the-results">评估结果的有效性</a><a class="anchor" href="#evaluating-the-validity-of-the-results" aria-label="链接到 12.2.2.4 评估结果的有效性"><i class="fas fa-link" aria-hidden="true"></i></a></h4>

<h5 id="net-heat-plot"><span id="122241网状热图"></span><span class="section-number">12.2.2.4.1</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#net-heat-plot">网状热图</a><a class="anchor" href="#net-heat-plot" aria-label="链接到 12.2.2.4.1 网状热图"><i class="fas fa-link" aria-hidden="true"></i></a></h5>
<p><strong>可使用 <code>netmeta</code> 内置的函数 <code>netheat</code> 绘制</strong> <strong>网络热图</strong>。网络热图对于评估我们网络模型中的不一致性以及哪些设计导致了这种不一致性非常有帮助。仅需输入拟合好的网状Meta分析对象即可生成图形：</p>
<div class="r-example">
{% highlight r %}
netheat(m.netmeta)
{% endhighlight %}
</div>
<figure><a href="/assets/reading-notes/dmar-note-12/fig-12.png"><img src="/assets/reading-notes/dmar-note-12/fig-12.png" width="800" height="800" style="width:min(100%,749px)" alt="固定效应模型的网状热图" loading="lazy"></a></figure>
<p>该函数会生成一张方形热图，其中每一行中的设计都会与其他列中的设计进行比较。重要的是，行和列所代表的是具体的设计，而非我们网络中的单个治疗比较。因此，该图还为我们在多臂研究中使用的设计（该研究比较了引导式自助疗法、个体治疗以及等待名单）设置了行和列。这个网络热图具有两个重要特征：</p>
<ul>
<li><strong>灰色方框</strong>。灰色方框表示一个治疗比较对于另一个治疗比较的估计有多重要。方框越大，该比较就越重要。分析这种关系的一个简单方法是依次查看图中的行，并在每一行中检查哪些方框最大。常见的发现是，热图的对角线上方框较大，因为这意味着使用了直接证据。例如，可以看到一个特别大的方框位于“cau 与 grp”行和“cau 与 grp”列的交叉点处。</li>
<li><strong>颜色背景</strong>。这些彩色背景代表着同一行设计中不一致程度的大小，这种不一致程度可归因于同一列的设计。字段颜色的范围可以从深红色（表示强烈的不一致）到蓝色（表示该设计提供的证据支持了该行的证据）。netheat 函数使用一种算法将行和列分类为具有较高或较低不一致程度的簇。在我们的图表中，几个不一致的字段显示在左上角。例如，在“ind vs wlc”这一行中，我们看到“cau vs grp”列中的条目显示为红色。这意味着“cau vs grp”为“ind vs wlc”估计所提供的证据是不一致的。另一方面，我们看到“gsh vs wlc”列中的字段有深蓝色的背景，这表明该设计的证据支持了“ind vs wlc”这一行设计的证据。</li>
</ul>
<p><strong>核心概念</strong></p>
<ul>
<li>
<p><strong>行／列</strong>：代表一整套 <em>design</em>（同一个研究中出现的治疗组合）。</p>
</li>
<li>
<p><strong>灰色方块</strong>：表示「列 design 对行 design 的估计有多重要」。</p>
</li>
<li>
<p><strong>底色渐变</strong>：表示这份贡献（列 → 行）带来的 <strong>一致性/不一致性</strong> 程度。</p>
</li>
</ul>
<p><strong>例子拆解：</strong></p>
<ul>
<li>
<p><strong>行 <code>ind vs wlc</code>，列 <code>cau vs grp</code> → 深红</strong></p>
<ul>
<li><em>解释</em>：在估计 <em>ind vs wlc</em> 时，需要部分借助 <em>cau vs grp</em> 的间接路径。但这两类设计给出的效应方向或大小显著不一致，提示可能存在效应修饰因子。</li>
</ul>
</li>
<li>
<p><strong>行 <code>ind vs wlc</code>，列 <code>gsh vs wlc</code> → 深蓝</strong></p>
<ul>
<li><em>解释</em>：把 <em>gsh vs wlc</em> 的直接结果当作网络中的间接证据时，与 <em>ind vs wlc</em> 的直接结果非常吻合，为该估计提供了支撑。</li>
</ul>
</li>
<li>
<p>netheat 图用颜色告诉你 <strong>“把列的某一份直接证据抽掉，仅靠剩下的（间接 + 其它直接）证据重新估计同一行的比较，效应量估计会不会出现显著差异？”</strong>——差异显著就以红／蓝显示，表示 <strong>冲突（inconsistency）</strong>；差异不显著就接近白／浅色，表示二者 <strong>一致</strong>。即把列的比较拿掉，重新估计同一行的比较，结果会不会不一致，程度怎么样？可能贡献越大的研究剔除掉之后不一致程度越大，因为贡献大！</p>
</li>
</ul>
<p><strong>我们应当提醒自己，这些结果是基于固定效应模型得出的，因为我们正是利用该模型来构建我们的网状Meta分析模型的。</strong> 然而，就目前我们所了解到的情况来看，使用固定效应模型已变得越来越不恰当——因为存在太多的异质性和设计间不一致性。</p>
<p>因此，<strong>让我们来查看一下假设使用随机效应模型时，网络热图会如何变化</strong>。我们可以通过将 <code>netheat</code> 中的 <code>random</code> 参数设置为 <code>TRUE</code> 来实现这一操作：</p>
<figure><a href="/assets/reading-notes/dmar-note-12/fig-13.png"><img src="/assets/reading-notes/dmar-note-12/fig-13.png" width="779" height="800" style="width:min(100%,749px)" alt="随机效应模型的网状热图" loading="lazy"></a></figure>
<p>我们发现，这使得我们网络中的不一致性大幅降低。现在没有出现带有深红色背景的字段了，这表明一旦使用随机效应模型，我们模型的整体一致性就有了明显提高。</p>
<p><strong>因此，我们可以得出结论，随机效应模型更适合我们的数据。在实践中，这意味着我们使用 <code>netmeta</code> 重新拟合模型时，将 <code>comb.random</code> 设为 <code>TRUE</code>（将 <code>comb.fixed</code> 设为 <code>FALSE</code>），并且只报告基于随机效应模型的分析结果。</strong> 我们在这里省略了这一步，因为我们之前提出的所有分析也可以以完全相同的方式应用于随机效应网络模型。</p>

<h5 id="net-splitting"><span id="122242网络切分法"></span><span class="section-number">12.2.2.4.2</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#net-splitting">网络切分法</a><a class="anchor" href="#net-splitting" aria-label="链接到 12.2.2.4.2 网络切分法"><i class="fas fa-link" aria-hidden="true"></i></a></h5>
<p>另一种检查我们网络一致性的方法是“网络切分法”。这种方法将我们的网络估计值分为直接证据和间接证据的贡献部分，从而检查网络中各项比较的效应估计是否存在不一致性。要应用“网络切分法”技术，我们只需将拟合模型传给 <code>netsplit</code> 函数即可：</p>
<div class="r-example">
{% highlight r %}
netsplit(m.netmeta)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## Separate indirect from direct evidence using back-calculation method
##
## Fixed effects model:
##
##  comparison  k prop     nma  direct  indir.    Diff     z  p-value
##  grp vs cau 21 0.58 -0.5767 -0.3727 -0.8628  0.4901  8.72 &lt; 0.0001
##  gsh vs cau  8 0.22 -0.3940 -0.5684 -0.3442 -0.2243 -2.82   0.0048
##  ind vs cau 30 0.71 -0.6403 -0.7037 -0.4863 -0.2174 -3.97 &lt; 0.0001
##  tel vs cau  6 0.35 -0.5134 -0.7471 -0.3867 -0.3604 -3.57   0.0004
##  ush vs cau  9 0.35 -0.1294 -0.1919 -0.0953 -0.0966 -1.06   0.2903
##  [...]
##
## Legend:
##  [...]
##  Diff       - Difference between direct and indirect estimates
##  z          - z-value of test for disagreement (direct vs. indirect)
##  p-value    - p-value of test for disagreement (direct vs. indirect)</samp></pre>
</div>
<p><strong>输出中所呈现的最重要信息是基于直接证据和间接证据得出的效应估计值之间的差异（即 <code>Diff</code>），以及这种差异是否具有统计学意义（通过 <code>p-value</code> 列来体现）。当 <code>p</code> 值小于 0.05 时，意味着直接估计值与间接估计值之间的差异具有统计学意义，提示存在不一致性。</strong></p>
<p>输出结果显示，<strong>在固定效应模型下，许多比较的直接估计值与间接估计值之间的差异具有统计学意义。</strong> 通过森林图来直观呈现网络切分法结果是一种很好的方式：</p>
<div class="r-example">
{% highlight r %}
netsplit(m.netmeta) %>% forest()
{% endhighlight %}
</div>
<figure><a href="/assets/reading-notes/dmar-note-12/fig-14.png"><img src="/assets/reading-notes/dmar-note-12/fig-14.png" width="1728" height="3264" style="width:min(100%,749px)" alt="直接、间接和网状估计的比较" loading="lazy"></a></figure>
<p>改为随机效应可能会好起来。</p>

<h5 id="comparison-adjusted-funnel-plots"><span id="122243比较调整漏斗图"></span><span class="section-number">12.2.2.4.3</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#comparison-adjusted-funnel-plots">比较调整漏斗图</a><a class="anchor" href="#comparison-adjusted-funnel-plots" aria-label="链接到 12.2.2.4.3 比较调整漏斗图"><i class="fas fa-link" aria-hidden="true"></i></a></h5>
<p>评估网状Meta分析模型的发表偏倚难度较大，常规Meta分析的多数技术无法直接应用。不过，<strong>比较调整漏斗图可用于评估网状Meta分析的发表偏倚风险</strong>（Salanti等，2014），适用于对发表偏倚影响有特定假设的情况。</p>
<p>例如，即便样本量小，具有“新颖”发现的研究也可能更易发表。科学界追求“突破性”结果（如新疗法优于标准疗法），这可能使数据出现类似小样本研究效应的现象。在比较新、旧疗法的漏斗图中，效应量可能不对称分布，因为“不理想”的结果（新疗法并不优于旧疗法）被搁置，样本量越小，新疗法的获益就需要越大，结果才可能达到统计学显著性，从而值得发表。理论上，这会产生标准Meta分析中常见的不对称漏斗图。</p>
<p>但这种模式仅在效应量编码方式一致时才出现，如检验“新vs旧”假设时，需确保效应量解释一致（正效应量表示“新”治疗更优，负效应量相反），可通过定义治疗从旧到新“排序”并据此确定效应符号实现。</p>
<p>在 netmeta 包中，<code>funnel()</code>用于生成比较调整漏斗图以评估网状Meta分析的发表偏倚，其核心参数包括：</p>
<ul>
<li>
<p><code>order</code>：定义治疗排序的向量，用于统一效应量方向（如新疗法 vs 旧疗法）</p>
</li>
<li>
<p><code>pch</code>：指定用于漏斗图中研究的符号。</p>
</li>
<li>
<p><code>col</code>：指定用于区分不同比较的颜色。我们在此处指定的颜色数量必须与漏斗图中唯一比较的数量相同。</p>
</li>
<li>
<p><code>linreg</code>：当设置为 <code>TRUE</code> 时，会进行 Egger 漏斗图不对称性检验，并将其 <code>p</code> 值显示在图中。</p>
</li>
</ul>
<div class="r-example">
{% highlight r %}
funnel(m.netmeta,
      order = c("wlc", "cau", "ind", "grp", # from old to new
                "tel", "ush", "gsh"),
      pch = c(1:4, 5, 6, 8, 15:19, 21:24),
      col = c("blue", "red", "purple", "forestgreen", "grey",
              "green", "black", "brown", "orange", "pink",
              "khaki", "plum", "aquamarine", "sandybrown",
              "coral", "gold4"),
      linreg = TRUE)
{% endhighlight %}
</div>
<figure><a href="/assets/reading-notes/dmar-note-12/fig-15.png"><img src="/assets/reading-notes/dmar-note-12/fig-15.png" width="1728" height="1344" style="width:min(100%,749px)" alt="比较调整漏斗图" loading="lazy"></a></figure>
<ul>
<li>
<p>若假设成立，小样本（标准误高）研究在漏斗图中零线周围应呈不对称分布，因为比较新、旧疗法时，未发现新疗法更优的小样本研究发表可能性低，会系统性缺失于漏斗一侧。</p>
</li>
<li>
<p>但实际的漏斗图看起来相当对称，<code>Egger</code> 检验结果也无统计学意义（\(p\)=0.402）。总体来看，这些结果未提示网络中存在小样本研究效应。至少，尚无证据提示报告“创新性”疗法效果更好的研究更易发表，从而产生这种效应。</p>
</li>
</ul>
<aside class="boxinfo">
<p><strong>使用 {netmeta} 进行网状Meta分析：总结性论述</strong></p>
<p>我们：1. 展示了 <code>{netmeta}</code> 所使用统计模型背后的核心思想，2. 描述了如何运用这种方法构建网状Meta分析模型、3. 如何可视化和解读结果，4. 以及如何评估研究结果的有效性。再怎么强调都不为过，网状Meta分析中的（临床）决策不应仅仅基于单一的检验或指标。相反，我们必须睁大眼睛审视我们的模型及其结果，检查我们发现的模式是否一致，并考虑到与某些估计值相关的巨大不确定性。</p>
</aside>

<h2 id="bayesian-net-ma"><span id="123bayesian-network-meta-analysis"></span><span class="section-number">12.3</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#bayesian-net-ma">Bayesian Network Meta-Analysis</a><a class="anchor" href="#bayesian-net-ma" aria-label="链接到 12.3 Bayesian Network Meta-Analysis"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>接下来，我们将介绍如何基于贝叶斯层次框架进行网状Meta分析。我们将使用的R包名为 <code>{gemtc}</code>（<a href="https://doing-meta.guide/references#ref-van2012automating">Valkenhoef et al. 2012</a>）。</p>
<p>但首先，让我们先探讨一下贝叶斯推断的<strong>一般原理</strong>，以及<strong>可用于网状Meta分析的贝叶斯模型的类型</strong>。</p>

<h3 id="bayesian-inference"><span id="1231bayesian-inference"></span><span class="section-number">12.3.1</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#bayesian-inference">Bayesian Inference</a><a class="anchor" href="#bayesian-inference" aria-label="链接到 12.3.1 Bayesian Inference"><i class="fas fa-link" aria-hidden="true"></i></a></h3>

<h3 id="bayesian-net-ma-model"><span id="1232the-bayesian-network-meta-analysis-model"></span><span class="section-number">12.3.2</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#bayesian-net-ma-model">The Bayesian Network Meta-Analysis Model</a><a class="anchor" href="#bayesian-net-ma-model" aria-label="链接到 12.3.2 The Bayesian Network Meta-Analysis Model"><i class="fas fa-link" aria-hidden="true"></i></a></h3>

<h4 id="pairwise-meta-analysis"><span id="12321pairwise-meta-analysis"></span><span class="section-number">12.3.2.1</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#pairwise-meta-analysis">Pairwise Meta-Analysis</a><a class="anchor" href="#pairwise-meta-analysis" aria-label="链接到 12.3.2.1 Pairwise Meta-Analysis"><i class="fas fa-link" aria-hidden="true"></i></a></h4>

<h4 id="extension-to-network-meta-analysis"><span id="12322extension-to-network-meta-analysis"></span><span class="section-number">12.3.2.2</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#extension-to-network-meta-analysis">Extension to Network Meta-Analysis</a><a class="anchor" href="#extension-to-network-meta-analysis" aria-label="链接到 12.3.2.2 Extension to Network Meta-Analysis"><i class="fas fa-link" aria-hidden="true"></i></a></h4>

<h3 id="bayesian-network-meta-analysis-in-r"><span id="1233bayesian-network-meta-analysis-inr"></span><span class="section-number">12.3.3</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#bayesian-network-meta-analysis-in-r">Bayesian Network Meta-Analysis in <em>R</em></a><a class="anchor" href="#bayesian-network-meta-analysis-in-r" aria-label="链接到 12.3.3 Bayesian Network Meta-Analysis in R"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>现在，让我们使用 <code>{gemtc}</code> 包进行第一次贝叶斯网状Meta分析。与往常一样，我们必须首先安装包，然后从库中加载它。</p>
<div class="r-example">
{% highlight r %}
library(gemtc)
{% endhighlight %}
</div>
<p><code>{gemtc}</code> 包依赖于 <code>{rjags}</code>（<a href="https://doing-meta.guide/references#ref-rjags">Plummer 2019</a>），后者用于前面介绍的 Gibbs 抽样（第 <a href="https://doing-meta.guide/netwma#bayesian-inference">12.3.1</a> 节）。在安装并加载 <code>{rjags}</code> 之前，我们需要先安装另一款软件 JAGS（Just Another Gibbs Sampler 的缩写）。该软件适用于 Windows 和 Mac 系统，并且可以从互联网上免费下载。</p>
<p>完成上述步骤后，我们就可以安装并加载 <code>{rjags}</code> 这个包了。</p>
<div class="r-example">
{% highlight r %}
#install.packages("rjags")
library(rjags)
{% endhighlight %}
</div>

<h4 id="data-preparation-2"><span id="12331data-preparation"></span><span class="section-number">12.3.3.1</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#data-preparation-2">Data Preparation</a><a class="anchor" href="#data-preparation-2" aria-label="链接到 12.3.3.1 Data Preparation"><i class="fas fa-link" aria-hidden="true"></i></a></h4>
<p>使用的数据与频率学派网状Meta分析相同，但需要稍微调整数据结构，以适配 <code>{gemtc}</code> 包。</p>
<p>原始的 <code>TherapyFormats</code> 数据集包含 <code>TE</code> 和 <code>seTE</code> 两列，分别记录标准化均数差和标准误，每行代表一次比较。如果我们要在 <code>{gemtc}</code> 中使用此类相对效应数据，就必须对数据框进行重新排列，<strong>使每行代表一个干预组</strong>。</p>
<p>此外，为了明确比较中的参照组，我们需要在该组的效应量列中填入 <code>NA</code>（缺失值）。我们已将重新整理的数据集保存为 <code>TherapyFormatsGeMTC</code>。</p>
<p><code>TherapyFormatsGeMTC</code> 数据集实际上是一个包含两个元素的列表，其中一个元素名为 <code>data</code>。这个元素就是我们拟合模型所需的数据框。让我们来了解一下它：</p>
<div class="r-example">
{% highlight r %}
library(dmetar)
data(TherapyFormatsGeMTC)

head(TherapyFormatsGeMTC$data)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>##          study   diff std.err treatment
## 1 Ausbun, 1997  0.092   0.195       ind
## 2 Ausbun, 1997     NA      NA       grp
## 3 Crable, 1986 -0.675   0.350       ind
## 4 Crable, 1986     NA      NA       grp
## 5 Thiede, 2011 -0.107   0.198       ind
## 6 Thiede, 2011     NA      NA       grp</samp></pre>
</div>
<p>与频率学网状meta分析的数据整理格式不同，同一研究的数据被切分为两行，被对照组的diff 和 std.err 被设置为 NA。</p>
<p><code>{gemtc}</code> 包还要求正确命名数据框中的列。如果我们使用的是基于连续结局的效应量（例如均数差或标准化均数差），那么数据集就必须包含以下这些列：</p>
<ul>
<li>
<p>study：每项研究的唯一标识（同netmeta包中的studlab列）。</p>
</li>
<li>
<p>treatment：治疗的标签或缩写代码。</p>
</li>
<li>
<p>diff：比较计算的效应量（如SMD）。参照治疗行设为NA，与之比较的治疗行则保存实际效应量。参照类别是按研究定义的，而不是按比较定义的。这意味着在多臂研究中，我们仍然只有一个参照治疗，所有其他治疗都与之比较。</p>
</li>
<li>
<p>std.err：效应量的标准误。它也在参照组中设置为 NA，仅在比较治疗行中定义。</p>
</li>
</ul>
<p>需注意，针对其他类型的数据（如二分类结局数据），也存在不同的数据录入格式。不同类型的效应量数据应如何组织，具体可参考 <code>{gemtc}</code> 包的文档说明。您可以运行 <code>?mtc.model</code>，然后滚动到 <code>Details</code> 部分。</p>

<h4 id="network-graph"><span id="12332network-graph"></span><span class="section-number">12.3.3.2</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#network-graph">Network Graph</a><a class="anchor" href="#network-graph" aria-label="链接到 12.3.3.2 Network Graph"><i class="fas fa-link" aria-hidden="true"></i></a></h4>
<p>现在我们的数据已经准备就绪，我们将其输入到 <code>mtc.network</code> 函数中。这会生成一个类别为 <code>mtc.network</code> 的对象，我们可以将该对象用于后续的建模步骤。</p>
<p>由于我们使用的是预先计算的效应量数据，所以我们必须在 <code>mtc.network</code> 的 <code>data.re</code> 参数中指定我们的数据集。对于原始效应量数据（例如均值、标准差和样本量），我们会使用 <code>data.ab</code> 参数。</p>
<p>可选的 <code>treatments</code> 参数可用于向 <code>{gemtc}</code> 提供网络中所有治疗的实际名称。这些信息应整理成一个包含 <code>id</code> 和 <code>description</code> 两列的数据框。我们已经创建了这样一个数据框，并将其保存为 <code>TherapyFormatsGeMTC</code> 中的 <code>treat.codes</code>：</p>
<div class="r-example">
{% highlight r %}
TherapyFormatsGeMTC$treat.codes
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>##    id        description
## 1 ind         Individual
## 2 grp              Group
## 3 gsh   Guided Self-Help
## 4 tel          Telephone
## 5 wlc           Waitlist
## 6 cau      Care As Usual
## 7 ush Unguided Self-Help</samp></pre>
</div>
<p>我们利用 <code>TherapyFormatsGeMTC$treat.codes</code> 和 <code>TherapyFormatsGeMTC</code> 中的效应量数据构建 <code>mtc.network</code> 对象，并将其保存为 <code>network</code>：</p>
<div class="r-example">
{% highlight r %}
network <- mtc.network(data.re  = TherapyFormatsGeMTC$data,
                       treatments = TherapyFormatsGeMTC$treat.codes)
{% endhighlight %}
</div>
<p>将结果对象插入到 <code>summary</code> 函数中已经为我们提供了一些关于网络的有趣信息：</p>
<div class="r-example">
{% highlight r %}
summary(network)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## $Description
## [1] "MTC dataset: Network"
##
## $`Studies per treatment`
## ind grp gsh tel wlc cau ush
##  62  52  57  11  83  74  26
##
## $`Number of n-arm studies`
## 2-arm 3-arm
##   181     1
##
## $`Studies per treatment comparison`
##     t1  t2 nr
## 1  ind tel  4
## 2  ind wlc 18
## 3  grp ind  7
## [...]</samp></pre>
</div>
<p>我们还可以使用 <code>plot</code> 函数生成网络图。与 <code>{netmeta}</code> 包生成的网络图一样，边的粗细反映了该比较纳入的研究数量：</p>
<div class="r-example">
{% highlight r %}
plot(network,
     use.description = TRUE) # Use full treatment names
{% endhighlight %}
</div>
<figure><a href="/assets/reading-notes/dmar-note-12/fig-16.png"><img src="/assets/reading-notes/dmar-note-12/fig-16.png" width="1728" height="1536" style="width:min(100%,749px)" alt="贝叶斯网状Meta分析的治疗网络" loading="lazy"></a></figure>
<p>我们可以试着使用 <strong>Fruchterman-Reingold 算法</strong>绘制更好的网络图。这个算法本身具有随机性，因此需要设置随机种子以确保结果可重复。</p>
<p>我们使用的R包是 <strong>{igraph}</strong>，A detailed description of the different styling options can be found in the online <strong>{igraph}</strong> <a href="https://igraph.org/r/doc/plot.common.html">manual</a>.</p>
<div class="r-example">
{% highlight r %}
library(igraph)
set.seed(12345) # set seed for reproducibility

plot(network,
     use.description = TRUE,            # Use full treatment names
     vertex.color = "white",            # node color
     vertex.label.color = "gray10",     # treatment label color
     vertex.shape = "sphere",           # shape of the node
     vertex.label.family = "Helvetica", # label font
     vertex.size = 20,                  # size of the node
     vertex.label.dist = 2,             # distance label-node center
     vertex.label.cex = 1.5,            # node label size
     edge.curved = 0.2,                 # edge curvature
     layout = layout.fruchterman.reingold)
{% endhighlight %}
</div>
<figure><a href="/assets/reading-notes/dmar-note-12/fig-17.png"><img src="/assets/reading-notes/dmar-note-12/fig-17.png" width="1920" height="1536" style="width:min(100%,749px)" alt="Fruchterman-Reingold 布局的治疗网络" loading="lazy"></a></figure>

<h4 id="model-compilation"><span id="12333模型编译"></span><span class="section-number">12.3.3.3</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#model-compilation">模型编译</a><a class="anchor" href="#model-compilation" aria-label="链接到 12.3.3.3 模型编译"><i class="fas fa-link" aria-hidden="true"></i></a></h4>
<p>使用我们创建的 <code>mtc.network</code> 对象，现在就可以设定并编译模型。<code>{gemtc}</code> 包可以自动完成贝叶斯推断的大部分步骤，例如为模型中的所有参数选择合适的先验分布。</p>

<h4 id="markov-chain-monte-carlo-sampling"><span id="12334markov-chain-monte-carlo-sampling"></span><span class="section-number">12.3.3.4</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#markov-chain-monte-carlo-sampling">Markov Chain Monte Carlo Sampling</a><a class="anchor" href="#markov-chain-monte-carlo-sampling" aria-label="链接到 12.3.3.4 Markov Chain Monte Carlo Sampling"><i class="fas fa-link" aria-hidden="true"></i></a></h4>

<h4 id="bayesian-model-convergence"><span id="12335assessing-model-convergence"></span><span class="section-number">12.3.3.5</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#bayesian-model-convergence">Assessing Model Convergence</a><a class="anchor" href="#bayesian-model-convergence" aria-label="链接到 12.3.3.5 Assessing Model Convergence"><i class="fas fa-link" aria-hidden="true"></i></a></h4>

<h4 id="assessing-inconsistency-the-nodesplit-method"><span id="12336assessing-inconsistency-the-nodesplit-method"></span><span class="section-number">12.3.3.6</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#assessing-inconsistency-the-nodesplit-method">Assessing Inconsistency: The Nodesplit Method</a><a class="anchor" href="#assessing-inconsistency-the-nodesplit-method" aria-label="链接到 12.3.3.6 Assessing Inconsistency: The Nodesplit Method"><i class="fas fa-link" aria-hidden="true"></i></a></h4>

<h4 id="generating-the-network-meta-analysis-results"><span id="12337generating-the-network-meta-analysis-results"></span><span class="section-number">12.3.3.7</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#generating-the-network-meta-analysis-results">Generating the Network Meta-Analysis Results</a><a class="anchor" href="#generating-the-network-meta-analysis-results" aria-label="链接到 12.3.3.7 Generating the Network Meta-Analysis Results"><i class="fas fa-link" aria-hidden="true"></i></a></h4>

<h3 id="network-meta-regression"><span id="1234network-meta-regression"></span><span class="section-number">12.3.4</span> <a class="chapter-link" href="https://doing-meta.guide/netwma#network-meta-regression">Network Meta-Regression</a><a class="anchor" href="#network-meta-regression" aria-label="链接到 12.3.4 Network Meta-Regression"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<section class="chapter-notes" role="doc-endnotes" aria-label="脚注">
<ol><li id="fn:1">Dias, Sofia, Alex J Sutton, AE Ades, and Nicky J Welton. 2013. “Evidence Synthesis for Decision Making 2: A Generalized Linear Modeling Framework for Pairwise and Network Meta-Analysis of Randomized Controlled Trials.” <em>Medical Decision Making</em> 33 (5): 607–17. <a href="#fnref:1" role="doc-backlink" aria-label="返回脚注 1 的引用处">↩</a></li></ol>
</section>
<footer class="page__meta">{% include page__taxonomy.html %}</footer>
</div>
