---
title: "贝叶斯Meta分析"
chapter: 13
date: 2026-04-19
permalink: /notes/bayesian-meta-analysis/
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
<li><a class="nav-link" href="#bayes-theorem">Bayes’ theorem：</a></li>
<li><a class="nav-link" href="#the-idea-of-prior-distributions">the idea of prior distributions：</a></li>
<li><a class="nav-link" href="#bayes-hierarchical-model"><span>13.1</span>贝叶斯层次模型 The Bayesian Hierarchical Model</a>
<ul>
<li><a class="nav-link" href="#model-structure">模型结构和原理</a></li>
<li><a class="nav-link" href="#bayesian-properties">贝叶斯特性</a></li>
<li><a class="nav-link" href="#bayesian-advantages">贝叶斯方法的优势</a></li>
</ul>
</li>
<li><a class="nav-link" href="#priors"><span>13.2</span>Setting Prior Distributions</a></li>
<li><a class="nav-link" href="#bayes-ma-R"><span>13.3</span>Bayesian Meta-Analysis in R</a>
<ul>
<li><a class="nav-link" href="#fitting-the-model"><span>13.3.1</span>Fitting the Model</a></li>
<li><a class="nav-link" href="#assessing-convergence-model-validity"><span>13.3.2</span>Assessing Convergence &amp; Model Validity</a></li>
<li><a class="nav-link" href="#interpreting-the-results"><span>13.3.3</span>Interpreting the Results</a></li>
<li><a class="nav-link" href="#generating-a-forest-plot"><span>13.3.4</span>Generating a Forest Plot</a></li>
</ul>
</li>
<li><a class="nav-link" href="#questions-answers-12"><span>13.4</span>Questions &amp; Answers</a></li>
<li><a class="nav-link" href="#summary-12"><span>13.5</span>Summary</a></li>
<li><a class="nav-link" href="#resources">14 有不懂的你就看这里</a></li>
<li><a class="nav-link" href="#further-reading">15 借鉴文献</a></li>
</ul>
</details>
</nav>

<div class="dmar-text" itemprop="text" markdown="0">
<ul>
<li>需要自己指定先验分布（prior distributions）</li>
<li>均值分布</li>
<li>tau2分布</li>
<li>抽样误差已经以seTE或vi表示</li>
</ul>
<p>贝叶斯meta分析（Bayesian meta-analysis），基于<strong>贝叶斯推论（Bayes’ theorem）</strong>，与频率学派不同，我们可以设置<strong>先验分布参数</strong>（prior distributions），包括<strong>无信息，弱信息与信息先验</strong>，<strong>标准设置为正态分布的 \(\mu\) + Half-Cauchy distribution 的 \(\tau^2\)</strong>。<sup id="fnref:1"><a href="#fn:1" role="doc-noteref" aria-label="脚注 1">1</a></sup></p>

<h2 id="bayes-theorem">Bayes’ theorem：<a class="anchor" href="#bayes-theorem" aria-label="链接到 Bayes’ theorem："><i class="fas fa-link" aria-hidden="true"></i></a></h2>

<h2 id="the-idea-of-prior-distributions">the idea of prior distributions：<a class="anchor" href="#the-idea-of-prior-distributions" aria-label="链接到 the idea of prior distributions："><i class="fas fa-link" aria-hidden="true"></i></a></h2>

<h2 id="bayes-hierarchical-model"><span id="131贝叶斯层次模型-the-bayesian-hierarchical-model"></span><span class="section-number">13.1</span> <a class="chapter-link" href="https://doing-meta.guide/bayesian-ma#bayes-hierarchical-model">贝叶斯层次模型 The Bayesian Hierarchical Model</a><a class="anchor" href="#bayes-hierarchical-model" aria-label="链接到 13.1 贝叶斯层次模型 The Bayesian Hierarchical Model"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>贝叶斯Meta分析采用的模型是 <strong>Bayesian hierarchical model</strong>（<a href="https://doing-meta.guide/references#ref-rover2017bayesian">Röver 2017</a>、<a href="https://doing-meta.guide/references#ref-higgins2009re">Julian Higgins, Thompson, and Spiegelhalter 2009</a>）。参见<strong>第 <a href="https://doing-meta.guide/netwma#bayesian-net-ma-model">12.3.2</a> 节</strong>。</p>

<h3 id="model-structure"><span id="模型结构和原理"></span>模型结构和原理<a class="anchor" href="#model-structure" aria-label="链接到 模型结构和原理"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>在贝叶斯荟萃分析中使用的分层模型，其核心宗旨与“传统”的随机效应模型是相同的。所有荟萃分析模型都具有固有的<strong>分层</strong>结构（或称多层结构）：</p>
<ol>
<li>
<p><strong>第一层：研究内部 (Within-Study Level)</strong></p>
<ul>
<li>我们假设研究 \(k\) 中报告的观测效应值 \(\hat\theta_k\) 是该研究中“真实”效应 \(\theta_k\) 的估计。</li>
<li>观测效应值 \(\hat\theta_k\) 由于抽样误差 \(\epsilon_k\) 而偏离 \(\theta_k\)。</li>
<li>该层级假设 \(\hat\theta_k\) 是从一个以 \(\theta_k\) 为均值、以 \(\sigma_k^2\) 为方差的总体分布中抽样得出的，通常表示为：\(\hat\theta_k \sim \mathcal{N}(\theta_k,\sigma_k^2)\)。其中 \(\mathcal{N}\) 表示<strong>正态</strong>分布 (normal distribution)。</li>
</ul>
</li>
<li>
<p><strong>第二层：研究之间 (Between-Study Level)</strong></p>
<ul>
<li>我们假设这些研究特定的真实效应值 \(\theta_k\) 本身是从一个总体的真实效应值分布中抽样得出的。</li>
<li>该分布的均值 \(\mu\) 是我们想要估计的汇总（pooled）“真实”效应。</li>
<li>该分布的方差 \(\tau^2\) 代表研究间的异质性 (between-study heterogeneity)。</li>
<li>该层级表示为：\(\theta_k \sim \mathcal{N}(\mu,\tau^2)\)。</li>
<li><strong>固定效应模型</strong> (fixed-effect model) 是该模型的一个特例，此时我们假设研究间异质性 \(\tau^2 = 0\)，意味着所有研究共享一个单一的真实效应值（即所有研究 \(k\) 都有 \(\theta_k = \mu\)）。</li>
</ul>
</li>
</ol>

<h3 id="bayesian-properties"><span id="贝叶斯特性"></span>贝叶斯特性<a class="anchor" href="#bayesian-properties" aria-label="链接到 贝叶斯特性"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>上述分层公式本身并没有独特的“贝叶斯”之处。使其成为贝叶斯模型的是增加了以下方程：</p>
<div class="formula" id="hierarchical-prior">\[(\mu, \tau^2) \sim p(.) \quad \text{和} \quad \tau^2 &gt; 0\]</div>
<ul>
<li>第一行定义了参数 \(\mu\)（汇总真实效应）和 \(\tau^2\)（研究间异质性方差）的<strong>先验分布</strong> (prior distributions) \(p(.)\)。</li>
<li>这允许我们<strong>先验地</strong>（<em>a priori</em>）指定我们认为真实的汇总效应大小 \(\mu\) 和研究间异质性 \(\tau^2\) 可能是什么样子，以及我们对此的确定程度。</li>
<li>贝叶斯分层模型通常假定 \(\mu\) 和 \(\tau^2\) 的<strong>弱信息先验</strong> (weakly informative priors)。
<ul>
<li>例如，对于 \(\mu\) 可以使用 \(\mu \sim \mathcal{N}(0,1)\)。</li>
<li>对于非负的 \(\tau\) ( \(\tau^2\) 的平方根)，常推荐使用 <strong>Half-Cauchy</strong> (半柯西) 分布，因为它只对正值定义且尾部较厚，这可以表示 \(\tau\) 值很高虽然不太可能但仍然存在可能性。例如，可以使用 \(\tau \sim \mathcal{HC}(0,0.5)\)。</li>
</ul>
</li>
</ul>
<p>在实践中，贝叶斯方法使用基于<strong>马尔可夫链蒙特卡洛</strong> (Markov Chain Monte Carlo, MCMC) 的抽样程序（例如 Gibbs sampling 或 No-U-Turn sampling）来估计模型参数。</p>

<h3 id="bayesian-advantages"><span id="贝叶斯方法的优势"></span>贝叶斯方法的优势<a class="anchor" href="#bayesian-advantages" aria-label="链接到 贝叶斯方法的优势"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>与频率论方法相比，贝叶斯荟萃分析具有几个明显的优势：</p>
<ul>
<li>贝叶斯方法可以直接对我们对 \(\tau^2\) 估计的<strong>不确定性</strong>进行建模。</li>
<li>当纳入的研究数量较少时，贝叶斯方法在估计汇总效应方面可能更优越。</li>
<li>贝叶斯方法为 \(\mu\) 和 \(\tau^2\) 产生完整的<strong>后验分布</strong> (posterior distributions)。这使得能够计算 \(\mu\) 或 \(\tau^2\) 小于或大于某个特定值的<strong>确切概率</strong>。这与频率论方法形成对比，频率论方法只计算置信区间。</li>
<li>贝叶斯方法允许在计算荟萃分析时整合<strong>先验知识</strong>和假设。</li>
</ul>
<hr />
<p><em>可以将分层模型想象成一个共享知识的系统：每个单独的研究（第一层）都在努力寻找自己的真实效应，但它们都被假定为从一个共同的、更大的真实效应池（第二层，均值 \(\mu\)）中汲取信息。贝叶斯方法通过纳入先验分布，允许分析师在观察任何数据之前，就对这个共同池的性质 (\(\mu\) 和 \(\tau^2\)) 进行合理的假设。</em></p>
<p>在第 10 章中，我们了解到，<strong>每种Meta分析模型都具有内在的“多水平”结构，因而也具有层次结构</strong>。</p>
<ul>
<li>
<p><strong>第一层</strong>是各位参与者。我们拿到的这一层数据通常是各项研究 k 已计算出的效应量 \(\hat\theta_k\)。我们假定参与者嵌套在<strong>第二层</strong>的各项研究中，Meta分析中不同研究的真实效应量 \(\theta_k\) 服从一个共同的分布。该分布的均值为 \(\mu\)（我们想要估计的合并“真实”效应），方差为 \(\tau^2\)，反映研究间异质性。</p>
</li>
<li>
<p>让我们尝试将其形式化。在第一层面上，我们假设研究 k 中报告的观测效应量 \(\hat\theta_k\) 是该研究中“真实”效应 \(\theta_k\) 的估计值。观测效应 \(\hat\theta_k\) 与 \(\theta_k\) 之间的偏差是由于抽样误差 \(\epsilon_k\) 引起的。这是因为我们假定 \(\hat\theta_k\) 是从研究 \(k\) 所基于的总体中抽取（抽样）得到的。这个总体可以被视为一个均值为 \(\theta_k\)（即该研究的“真实”效应）且方差为 \(\sigma^2\) 的分布。</p>
</li>
<li>
<p>在第二步中，我们假设各项研究的真实效应量 \(\theta_k\) 本身是从一个更广泛的真实效应量分布中抽取的样本。这个分布的均值 \(\mu\) 就是我们想要估计的合并效应量。各项研究的真实效应量 \(\theta_k\) 之所以会偏离 \(\mu\)，是因为该分布还有方差 \(\tau^2\)，反映研究间异质性。<strong>综合起来，可以写出以下两个方程。</strong></p>
</li>
</ul>
<div class="formula" id="eq:by1">\begin{align} \hat\theta_k &amp;\sim \mathcal{N}(\theta_k,\sigma_k^2) \notag \\ \theta_k &amp;\sim \mathcal{N}(\mu,\tau^2) \tag{13.1} \end{align}</div>
<p>这里用 \(\mathcal{N}\) 表示左侧的参数抽自正态分布。有人可能会认为，第二个方程中的正态性假设过于严格（Julian Higgins, Thompson, and Spiegelhalter 2009），但这里的写法最为常用。如前所述，固定效应模型是这种模型的一个特例。此时假设 \(\tau^2 = 0\)，即不存在研究间异质性，所有研究共享同一真实效应量（对所有研究 k，均有 \(\theta_k = \mu\)）。</p>
<p><strong>我们还可以通过采用边际形式来简化这个公式：</strong></p>
<div class="formula" id="eq:by2">\begin{equation} \hat\theta_k \sim \mathcal{N}(\mu,\sigma_k^2 + \tau^2) \tag{13.2} \end{equation}</div>
<p>你可能已经发现，这些公式与我们讨论<strong>随机效应模型</strong>（第 4.1.2 节）和三水平Meta分析模型（第 10.1 节）时定义的公式十分相似。事实上，这种写法本身并没有什么特别的“贝叶斯”之处。然而，当我们<strong>添加以下方程</strong>（Williams, Rast, and Bürkner 2018）时，<strong>情况就会发生变化</strong>。</p>
<div class="formula" id="eq:by3">\begin{align} (\mu, \tau^2) &amp;\sim p(.) \notag \\ \tau^2 &amp;&gt; 0 \tag{13.3} \end{align}</div>
<p>第一行尤为重要。它为参数 \(\mu\) 和 \(\tau^2\) 定义了<strong>先验分布</strong>。这使我们能够事先说明，真实的合并效应量 \(\mu\) 和研究间异质性 \(\tau^2\) 可能取哪些值，以及我们对此有多大把握。第二个方程增加了一个约束条件，即<strong>研究间异质性方差必须大于零</strong>。不过，公式只告诉我们<strong>假设</strong>采用了某种先验分布，并未指定 \(\mu\) 和 \(\tau^2\) 的先验分布类型。我们将在<strong>后文详细讨论贝叶斯Meta分析模型可以选用哪些合理的先验分布</strong>。</p>
<p>估计模型参数时，主要采用基于 <strong>MCMC</strong> 的抽样方法，例如 <strong>Gibbs 抽样</strong>。本章使用的 <code>{brms}</code> 包采用<strong>No-U-Turn 抽样</strong>（NUTS，Hoffman and Gelman 2014）。</p>
<aside class="boxinfo">
<p><strong>为什么使用贝叶斯呢？</strong></p>
</aside>
<p><strong>原因是贝叶斯Meta分析有一些明显的优势。</strong></p>
<ul>
<li>贝叶斯方法允许在我们对\(\tau^2\)的估计中直接建模不确定性（<strong>更稳定，结合先验和后验给出一个区间内的概率</strong>）。</li>
<li>在估计合并效应时，贝叶斯方法也可能更有优势，尤其是在纳入研究较少时（这在实践中很常见）。</li>
<li>贝叶斯方法能够为 \(\mu\) 和 \(\tau^2\) 生成完整的后验分布。这样，我们就能计算 \(\mu\) 或 \(\tau^2\) 小于或大于某个特定值的确切概率。相比之下，采用频率学派的方法时，我们只计算置信区间。95% 置信区间的含义是，如果反复抽样许多次，所得区间中约有 95% 会覆盖总体参数（如 \(\mu\) 或 \(\tau^2\)）的真实值。<strong>置信区间并不能告诉我们真实参数位于两个指定值之间的概率</strong>。</li>
<li>贝叶斯方法允许我们在进行Meta分析时纳入<strong>先验知识</strong>和<strong>假设</strong>。</li>
</ul>

<h2 id="priors"><span id="132setting-prior-distributions"></span><span class="section-number">13.2</span> <a class="chapter-link" href="https://doing-meta.guide/bayesian-ma#priors">Setting Prior Distributions</a><a class="anchor" href="#priors" aria-label="链接到 13.2 Setting Prior Distributions"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>一般来说，采用<strong>弱信息</strong>先验是一种不错的做法（<a href="https://doing-meta.guide/references#ref-williams2018bayesian">Williams, Rast, and Bürkner 2018</a>）。可以将<strong>弱信息先验</strong>与无信息先验作比较。无信息先验是最简单的先验分布，通常基于均匀分布，用来表示所有取值都同样可信。弱信息先验则稍复杂一些。它通过分布表达我们对某些取值比其他取值更可信的微弱倾向，但仍不对待估参数的具体取值作出明确判断。</p>
<p>从直觉上看，这很合理。例如，在许多Meta分析中，假设真实效应介于 \(SMD = -2.0和2.0\) 之间似乎是合理的，而 \(SMD = 50\) 的可能性很小。据此，可以考虑将均值为 0、方差为 1 的正态分布作为 \(\mu\) 的先验分布（反映了我们的假设，即真实效果最有可能接近于零，但可能会变化）。<strong>这意味着真实的合并效应量 \(\mu\) 介于 −2.0 和 2.0 之间的先验概率约为 95%。</strong></p>
<div class="formula" id="eq:by4">\begin{equation} \mu \sim \mathcal{N}(0,1) \tag{13.4} \end{equation}</div>
<p>接下来要为 \(\tau^2\) 指定先验分布。这稍有难度，因为 \(\tau^2\) 必须非负，但可以等于或接近零。这种情况下，推荐使用半柯西先验，它也常用于 \(\tau^2\) 这样的方差参数。半柯西分布（Half-Cauchy）是柯西分布的一个特例，只在分布的正值一侧定义。</p>
<p>半柯西分布由两个参数决定。第一个是位置参数 \(x0\)，决定分布峰值的位置。第二个是尺度参数 \(s\)，控制分布的尾部有多厚，即分布向较大取值延伸的程度。半柯西分布记作 \(HC(x0,s)\)。</p>
<figure><a href="/images/bayesian-meta-analysis/Pasted%20image%2020251115093713.png"><img src="/images/bayesian-meta-analysis/Pasted%20image%2020251115093713.png" width="960" height="768" style="width:min(100%,749px)" alt="不同尺度下的半柯西分布" loading="lazy"></a></figure>
<p>上面的图表显示了不同s值的半柯西分布，其中\(x_0\)的值固定为0</p>
<p>半柯西分布通常具有较为厚重的尾部特征，这使其特别适合作为 \(\tau\) 的先验分布。厚重的尾部特性意味着我们仍会赋予 \(\tau\) 的较高值一定的概率，同时又假定较低的值更有可能出现。</p>
<p>在许多Meta分析中，\(\tau\)（\(\tau^2\) 的平方根）约为 \(0.3\)，或至少与其相近。因此，指定半柯西先验分布时，我们可以取 s = 0.3。这样，\(\tau\) 小于 0.3 的先验概率为 50%（Williams, Rast, and Bürkner 2018）。我们可以用 <code>{extraDistr}</code> 包中计算半柯西分布函数的 <code>phcauchy</code> 来验证这一点（Wołodźko 2020）。</p>
<div class="r-example">
{% highlight r %}
library(extraDistr)
phcauchy(0.3, sigma = 0.3)
{% endhighlight %}
</div>
<p>不过，这已经对 \(\tau\) 的真实值作了相当具体的假设。更保守的做法是将 s 设为 0.5，使分布更平缓。实操示例采用这一设定。一般建议始终使用不同的先验设定进行敏感性分析，检查这些设定在多大程度上影响结果。<strong>取 s = 0.5 时，\(\tau\) 的半柯西先验分布可以写成下式。</strong></p>
<div class="formula" id="eq:by5">\begin{equation} \tau \sim \mathcal{HC}(0,0.5) \tag{13.5} \end{equation}</div>
<p><strong>注意：</strong> 贝叶斯随机效应 meta 分析：永远给 \(\tau\)（标准差）设先验，而不是 τ²（方差）。<br />
现在，将层次模型的公式与上述先验设定结合起来，就得到了<strong>可以用于贝叶斯Meta分析的完整模型</strong>。</p>
<div class="formula" id="eq:by5-full">\begin{align} \hat\theta_k &amp;\sim \mathcal{N}(\theta_k,\sigma_k^2) \notag \\ \theta_k &amp;\sim \mathcal{N}(\mu,\tau^2) \notag \\ \mu &amp;\sim \mathcal{N}(0,1) \notag \\ \tau &amp;\sim \mathcal{HC}(0,0.5) \tag{13.5}\label{by5-full} \end{align}</div>
<p><strong>也就是</strong>：观测到的效应量 \({\theta}_k = \mu + \tau^2 + \epsilon\)<br />
指定<strong>研究间异质性 \(\tau\) 是half-Cauchy distribution</strong>，个体水平的抽样误差已经是以seTE表明了，估计的 \(\mu\) 可以指定一个正态分布的0，误差为1，即使用的是弱先验。</p>

<h2 id="bayes-ma-R"><span id="133bayesian-meta-analysis-inr"></span><span class="section-number">13.3</span> <a class="chapter-link" href="https://doing-meta.guide/bayesian-ma#bayes-ma-R">Bayesian Meta-Analysis in <em>R</em></a><a class="anchor" href="#bayes-ma-R" aria-label="链接到 13.3 Bayesian Meta-Analysis in R"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p><strong>下面大部分时间在R中操作</strong></p>
<p>既然已经为Meta分析定义了贝叶斯模型，现在就可以在 R 中实现它了。这里使用 <code>{brms}</code> 包（Bürkner 2017b，2017a）拟合模型。<code>{brms}</code> 包是一个灵活而强大的贝叶斯回归建模工具，可用于拟合多水平（混合效应）模型、广义线性模型、多变量模型和广义加性模型等。大多数这类模型都需要个体层面的数据，<strong>但 <code>{brms}</code> 也可以用于Meta分析</strong>，此时处理的是（加权的）研究层面数据。</p>
<p>在开始拟合模型之前，我们首先<strong>需要安装并加载 {brms} 包</strong>：</p>
<div class="r-example">
{% highlight r %}
library(brms)
{% endhighlight %}
</div>

<h3 id="fitting-the-model"><span id="1331fitting-the-model"></span><span class="section-number">13.3.1</span> <a class="chapter-link" href="https://doing-meta.guide/bayesian-ma#fitting-the-model">Fitting the Model</a><a class="anchor" href="#fitting-the-model" aria-label="链接到 13.3.1 Fitting the Model"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<aside class="boxinfo">
<p><strong>基本流程</strong></p>
<ol>
<li>设置先验</li>
<li>拟合模型</li>
<li>检查模型拟合
<ul>
<li>Rhat</li>
<li>ppcheck</li>
</ul>
</li>
<li>生成后验分布密度图</li>
<li>查看特定smd下的概率</li>
<li>整理模型结果</li>
<li>绘制森林图</li>
</ol>
</aside>
<p>在实操示例中，我们再次使用 <code>ThirdWave</code> 数据集。它来自一项考察“第三波”心理疗法对大学生影响的Meta分析（第 4.2.1 节）。<strong><em>当准备自己的数据时：</em></strong> 需要提前计算好TE和seTE。</p>
<p>在拟合模型之前，让我们首先指定总体效应量 \(\mu\) 和研究间异质性 \(\tau\) 的先验分布。此前，我们已定义:<br />
\(\mu \sim \mathcal{N}(0, 1)\) 以及 \(\tau \sim \mathcal{HC}(0，0.5)\)</p>
<p>我们可以用 <code>prior</code> 函数指定这些分布。该函数有两个参数。第一个参数指定先验分布及其参数，第二个参数指定先验的类别 <code>class</code>。对于 \(\mu\)，合适的类别是 <code>Intercept</code>，因为它是总体层面的固定效应。对于 \(\tau\)，类别是 <code>sd</code>，因为这个参数描述变异程度，更准确地说，它是标准差。<strong><em>我们可以用 <code>prior</code> 函数分别定义这两个先验</em></strong>，然后将它们合并，把所得对象保存为 <code>priors</code>。</p>
<div class="r-example">
{% highlight r %}
priors <- c(prior(normal(0,1), class = Intercept),
            prior(cauchy(0,0.5), class = sd))
{% endhighlight %}
</div>
<p>现在可以拟合模型了。为此，<strong>我们使用 <code>{brms}</code> 包中的 <code>brm</code> 函数</strong>。该函数有许多参数，但这里仅需关注其中几个。</p>
<p>模型公式由 <code>formula</code> 参数指定。{brms} 包使用<strong>回归公式表示法</strong>，其中结局变量（本例中为观测效应量）<strong><code>y</code> 由一个或多个预测变量 <code>x</code> 预测</strong>。用波浪号（<code>~</code>）表示这种预测关系，写作 <code>y ~ x</code>。<br />
Meta分析有些特殊。除非进行Meta回归，否则模型中不含用于预测效应量的变量。<strong>这意味着要把 <code>x</code> 换成 <code>1</code>，表示模型仅含截距项</strong>。此外，<strong>我们不能直接把各项研究的效应量原样用作 <code>y</code>，还要给精确度更高（即样本量更大）的研究赋予更大的权重</strong>。为此，可以把 <code>y</code> 写成 <strong><code>y|se(se_y)</code></strong>，其中 <code>se(se_y)</code> 表示数据集中各效应量 <code>y</code> 的标准误。</p>
<p>如果采用随机效应模型，最后一步是在公式右侧加入随机效应项 <code>(1|study)</code>。这表示我们假定 <code>y</code> 中的效应量嵌套在研究中，而各项研究的真实效应本身是从真实效应量的总体分布中随机抽取的。如果采用固定效应模型，直接省略该项即可。随机效应模型的完整通式为 <code>y|se(se_y) ~ 1 + (1|random)</code>。要进一步了解 <code>brm</code> 模型的公式设置，可以在控制台中输入 <strong><code>?brmsformula</code></strong> 打开帮助文档。</p>
<p>其他参数比较简单。<code>prior</code> 指定模型的先验分布，本例可直接传入之前创建的 <code>priors</code> 对象。<code>iter</code> 指定 MCMC 算法的迭代次数。模型越复杂，迭代次数就应越多。不过，迭代次数越多，函数的运行时间也越长。最后还要指定 <code>data</code>，这里提供数据集名称即可。<br />
<strong><em>我们将拟合好的贝叶斯Meta分析模型保存为对象 <code>m.brm</code>。代码如下。</em></strong></p>
<div class="r-example">
{% highlight r %}
m.brm <- brm(TE|se(seTE) ~ 1 + (1|Author),
             data = ThirdWave,
             prior = priors,
             iter = 4000)
{% endhighlight %}
</div>
<aside class="boxinfo">
<p>如果你用 <code>metafor::escalc()</code> 得到 <code>yi</code>/<code>vi</code>，在 <code>brms</code> 里写 <code>yi | se(sqrt(vi)) ~ 1 + (1|study)</code> 即可。<br />
验证一下，是不是sei = 上述公式换算的se</p>
</aside>
<p>模型拟合的时间会比频率学的长，耐心等待几分钟。</p>

<h3 id="assessing-convergence-model-validity"><span id="1332assessing-convergence--model-validity"></span><span class="section-number">13.3.2</span> <a class="chapter-link" href="https://doing-meta.guide/bayesian-ma#assessing-convergence-model-validity">Assessing Convergence &amp; Model Validity</a><a class="anchor" href="#assessing-convergence-model-validity" aria-label="链接到 13.3.2 Assessing Convergence &amp; Model Validity"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>分析结果之前需要确保模型收敛（MCMC采样找到了最优解）。<br />
增加迭代次数（<code>iter</code>）后重新拟合模型，通常能解决不收敛的问题。<br />
为了评估模型是否收敛，以及是否有效，我们做两件事情：</p>
<ol>
<li>检查参数估计的 \(\hat{R}\) 值
<ol>
<li>\(\hat{R}\) 是第 <a href="https://doing-meta.guide/netwma#bayesian-model-convergence">12.3.3.5</a> 节讨论的潜在尺度缩减因子（<strong>Potential Scale Reduction Factor</strong>，PSRF），其值应小于 <strong>1.01</strong>。</li>
</ol>
</li>
</ol>
<div class="r-example">
{% highlight r %}
summary(m.brm)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## Family: gaussian
# &gt; summary(m.brm)
# Family: gaussian
# Links: mu = identity; sigma = identity
# Formula: TE | se(seTE) ~ 1 + (1 | Author)
# Data: ThirdWave (Number of observations: 18)
# Draws: 4 chains, each with iter = 4000; warmup = 2000; thin = 1;
# total post-warmup draws = 8000
#
# Multilevel Hyperparameters:
#   ~Author (Number of levels: 18)
# Estimate Est.Error l-95% CI u-95% CI Rhat Bulk_ESS Tail_ESS
# sd(Intercept)     0.29      0.10     0.12     0.51 1.00     2406     3350
#
# Regression Coefficients:
#   Estimate Est.Error l-95% CI u-95% CI Rhat Bulk_ESS Tail_ESS
# Intercept     0.57      0.10     0.39     0.77 1.00     3913     3053
#
# Further Distributional Parameters:
#   Estimate Est.Error l-95% CI u-95% CI Rhat Bulk_ESS Tail_ESS
# sigma     0.00      0.00     0.00     0.00   NA       NA       NA
#
# Draws were sampled using sampling(NUTS). For each parameter, Bulk_ESS
# and Tail_ESS are effective sample size measures, and Rhat is the potential
# scale reduction factor on split chains (at convergence, Rhat = 1).
# &gt; </samp></pre>
</div>
<ul>
<li>本例中两个参数的 <code>Rhat</code> 均为 1.00，低于 1.01，可以解释结果。</li>
</ul>
<ol start="2">
<li>后验预测检查
<ol>
<li>从后验预测分布中随机抽样，模拟出数据，再与观测数据进行比较。如果模型已收敛且拟合良好，模拟数据的密度曲线应与观测数据的密度曲线大致相似。我们可以用下面的代码进行检查。</li>
</ol>
</li>
</ol>
<div class="r-example">
{% highlight r %}
pp_check(m.brm)
{% endhighlight %}
</div>
<figure><a href="/images/bayesian-meta-analysis/Pasted%20image%2020251115165052.png"><img src="/images/bayesian-meta-analysis/Pasted%20image%2020251115165052.png" width="899" height="742" style="width:min(100%,749px)" alt="后验预测检查" loading="lazy"></a></figure>

<h3 id="interpreting-the-results"><span id="1333interpreting-the-results"></span><span class="section-number">13.3.3</span> <a class="chapter-link" href="https://doing-meta.guide/bayesian-ma#interpreting-the-results">Interpreting the Results</a><a class="anchor" href="#interpreting-the-results" aria-label="链接到 13.3.3 Interpreting the Results"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>看 <strong>Group-Level Effects（Multilevel Hyperparameters）</strong>，这个结果代表了我们拟合的随机效应的结果，效应量嵌套在单个研究中，而研究间是存在异质性的。~Author （n = 18）代表了每个研究都有自己的真实值，我们只是抽样的这些观测到的带有研究间异质性的一个均值估计 \({\mu}\) 。研究间异质性的估计值 <code>sd(Intercept)</code> 为 \(\tau = 0.29\)，这与我们最初设定先验值时的“最佳猜测”非常接近。通过 ranef 函数，我们还可以提取出每个研究的“真实”效应量与合并效应量之间的估计偏差：</p>
<p><strong><em>研究间异质性标准差 <code>sd(Intercept)</code></em></strong> 的估计值为 τ = 0.29，与设置先验时最初的“最佳猜测”非常接近。</p>
<figure><a href="/images/bayesian-meta-analysis/Pasted%20image%2020251116220616.png"><img src="/images/bayesian-meta-analysis/Pasted%20image%2020251116220616.png" width="1449" height="174" style="width:min(100%,749px)" alt="研究间异质性估计结果" loading="lazy"></a></figure>
<p>使用 <strong>ranef</strong> 函数，我们还可以提取每项研究的“真实”效应量相对于合并效应的估计偏差（<strong><em>每个研究相对于整体均值 μ 的“偏移量”</em></strong>）：即mu为0.57，Call et al.就是0.57 + 0.06828349。</p>
<div class="r-example">
{% highlight r %}
ranef(m.brm)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp># $Author
# , , Intercept
#
#                           Estimate Est.Error         Q2.5       Q97.5
# Call et al.             0.06828349 0.1983268 -0.320593098  0.47551679
# Cavanagh et al.        -0.14058214 0.1767110 -0.510772720  0.19742287
# DanitzOrsillo           0.48140015 0.2868260 -0.007816358  1.09853352
# de Vibe et al.         -0.31765641 0.1438968 -0.609201679 -0.04047291
# Frazier et al.         -0.11375961 0.1495281 -0.419185805  0.17194045
# Frogeli et al.          0.03738813 0.1706535 -0.303662200  0.37204036
# Gallego et al.          0.08882019 0.1838263 -0.263123264  0.46186364
# Hazlett-Stevens &amp; Oren -0.02759904 0.1782860 -0.389536155  0.31632311
# Hintz et al.           -0.20330035 0.1679345 -0.556108193  0.10940672
# Kang et al.             0.28359611 0.2443915 -0.142962095  0.81216193
# Kuhlmann et al.        -0.30532451 0.1889994 -0.693266573  0.03480816
# Lever Taylor et al.    -0.10713962 0.1896207 -0.506374259  0.25667118
# Phang et al.           -0.02253504 0.1917887 -0.414563484  0.35306199
# Rasanen et al.         -0.07658234 0.1954864 -0.483310211  0.29392009
# Ratanasiripong         -0.02449663 0.2252375 -0.472122309  0.42968417
# Shapiro et al.          0.39639818 0.2545663 -0.042040744  0.94894863
# Song &amp; Lindquist        0.02124340 0.1810978 -0.333594946  0.38333853
# Warnecke et al.         0.01420085 0.1966047 -0.383552034  0.39706551</samp></pre>
</div>
<p>接下来可以解释输出中的“Population-Level Effects”（总体层面效应），<code>现在变成了Regression Coefficients</code>。<strong><em>这一部分对应模型中的“固定”总体参数。本例中，这个参数是 μ，即Meta分析的总体效应量</em></strong>。</p>
<figure><a href="/images/bayesian-meta-analysis/Pasted%20image%2020251116220546.png"><img src="/images/bayesian-meta-analysis/Pasted%20image%2020251116220546.png" width="1365" height="135" style="width:min(100%,749px)" alt="合并效应估计结果" loading="lazy"></a></figure>
<p>原书输出中，经偏倚校正的标准化均数差（SMD）估计值为 0.57，95% 可信区间（95% CrI）为 0.39–0.76。这表明，本次Meta分析所研究的干预措施总体效应中等。</p>
<p><strong>sigma？是否代表了个体水平的抽样误差？</strong></p>
<p>由于这是贝叶斯模型，输出中没有<strong>p 值</strong>。这个例子说明，即使不依赖经典的显著性检验，我们也可以作出合理推断。<strong>贝叶斯Meta分析的一个优势是，可以对待估参数进行概率建模</strong>，而频率学派的Meta分析无法做到这一点。<strong><em>贝叶斯模型不仅估计感兴趣的参数，还为 τ² 和 μ 生成完整的后验分布</em></strong>。用 <code>posterior_samples</code> 函数就能方便地提取后验样本。</p>
<div class="r-example">
{% highlight r %}
post.samples <- posterior_samples(m.brm, c("^b", "^sd"))
names(post.samples)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>[1] "b_Intercept"          "sd_Author__Intercept"</samp></pre>
</div>
<p>得到的数据框有两列。<code>b_Intercept</code> 是合并效应量的后验样本，<code>sd_Author_Intercept</code> 是研究间异质性 τ 的后验样本。为了让列名更直观，我们将它们分别重命名为 <code>smd</code> 和 <code>tau</code>。</p>
<div class="r-example">
{% highlight r %}
names(post.samples) <- c("smd", "tau")
{% endhighlight %}
</div>
<p>使用 <code>post.samples</code> 的数据样本，我们现在可以生成<strong>后验分布</strong>的密度图。我们使用 <code>{ggplot2}</code> 包进行绘图：</p>
<div class="r-example">
{% highlight r %}
ggplot(aes(x = smd), data = post.samples) +
  geom_density(fill = "lightblue",                # set the color
               color = "lightblue", alpha = 0.7) +
  geom_point(y = 0,                               # add point at mean
             x = mean(post.samples$smd)) +
  labs(x = expression(italic(SMD)),
       y = element_blank()) +
  theme_minimal()

ggplot(aes(x = tau), data = post.samples) +
  geom_density(fill = "lightgreen",               # set the color
               color = "lightgreen", alpha = 0.7) +
  geom_point(y = 0,
             x = mean(post.samples$tau)) +        # add point at mean
  labs(x = expression(tau),
       y = element_blank()) +
  theme_minimal()
{% endhighlight %}
</div>
<figure><a href="/images/bayesian-meta-analysis/posterior_plot%203.png"><img src="/images/bayesian-meta-analysis/posterior_plot%203.png" width="3600" height="1050" style="width:min(100%,749px)" alt="标准化均数差与异质性标准差的后验分布" loading="lazy"></a></figure>
<p>我们看到后验分布遵循单峰分布，大致为正态分布，在\(\mu\)和\(\tau\)的估计值附近达到峰值。</p>
<p>贝叶斯方法为我们感兴趣的参数创建了实际的抽样分布，这意味着我们可以精确计算 μ 或 τ 大于或小于某个特定值的概率。假设我们从既往文献中得知，如果干预效应的标准化均数差（SMD）低于 0.30，就不再具有实际意义。<strong><em>因此，我们可以根据模型计算本次Meta分析中真实总体效应小于 SMD = 0.30 的概率</em></strong> （SMCID的验证）。</p>
<p>这可以通过查看经验累积分布函数（ECDF）来实现。ECDF允许我们选择一个特定值X，并根据提供的数据返回某个值x小于X的概率。在我们的例子中，μ的后验分布的ECDF如下图所示：</p>
<div class="r-example">
{% highlight r %}
smd.ecdf <- ecdf(post.samples$smd)
smd.ecdf(0.3)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>&gt; [1] 0.002125</samp></pre>
</div>
<figure><a href="/images/bayesian-meta-analysis/P_smd_0.3.png"><img src="/images/bayesian-meta-analysis/P_smd_0.3.png" width="2400" height="1800" style="width:min(100%,749px)" alt="合并效应小于 0.30 的后验概率" loading="lazy"></a></figure>
<p>我们看到，合并效应小于 0.30 的概率很低，仅为 0.21%。假设这一阈值（0.3）适用，那么本次Meta分析得到的干预总体效应很可能具有实际意义。<span class="marginal">（可以确定标准化临床最小差异（smcid），然后使用贝叶后验概率计算小于这个值的概率是多少，如果非常小（例如0.002），可以证明我们的结果是有临床意义的）。</span></p>

<h3 id="generating-a-forest-plot"><span id="1334generating-a-forest-plot"></span><span class="section-number">13.3.4</span> <a class="chapter-link" href="https://doing-meta.guide/bayesian-ma#generating-a-forest-plot">Generating a Forest Plot</a><a class="anchor" href="#generating-a-forest-plot" aria-label="链接到 13.3.4 Generating a Forest Plot"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>正如您所看到的，贝叶斯模型允许我们提取其抽样后验分布（即一项研究的多次抽样的分布）。这对于直接评估模型中特定值的概率非常有帮助。我们还可以利用这一特性创建<strong>增强的森林图</strong>（第 6 章），森林图不仅信息量大，而且赏心悦目：</p>
<p>遗憾的是，目前还没有仍在维护的 R 包可以直接根据 {brms} 模型生成森林图。不过，我们可以用 <code>{tidybayes}</code> 包（Kay 2020）中的函数自行绘制。下面先加载这个包和其他几个 R 包。</p>
<div class="r-example">
{% highlight r %}
library(tidybayes)
library(dplyr)
library(ggplot2)
library(ggridges)
library(glue)
library(stringr)
library(forcats)
{% endhighlight %}
</div>
<p>生成森林图前要先准备数据。特别是，<strong>我们需要单独提取每项研究的后验分布（因为森林图也展示各项研究的效应量）</strong>。为此，可以使用 {tidybayes} 包中的 <code>spread_draws</code> 函数。该函数需要三个输入参数，即拟合好的 {brms} 模型、用作结果索引的随机效应因子，以及要提取的参数（这里为 <code>b_Intercept</code>，因为我们要提取固定项，即效应量）。</p>
<p>使用管道运算符，我们可以直接处理输出结果。使用 {dplyr} 中的 <code>mutate</code> 函数，我们将合并效应量 <code>b_Intercept</code> 加到每项研究的估计偏差上（<strong>即我们想估计的固定效应加上研究间异质性（每个研究或者每个研究的每次取样与总体mu的偏差），对同一研究的截距不停抽样，并考虑到研究的异质性是在该群体中随机抽取的，最后展示抽样的结果，即密度曲线</strong>），从而计算出每项研究的效应量。我们将结果保存为 <code>study.draws</code>。</p>
<div class="r-example">
{% highlight r %}
study.draws <- spread_draws(m.brm, r_Author[Author,], b_Intercept) %>%
  mutate(b_Intercept = r_Author + b_Intercept)
{% endhighlight %}
</div>
<p>接下来，用类似的方法生成合并效应的分布（森林图通常在最后一行显示合并效应）。为此，稍作调整，去掉前面代码中的第二个参数，只提取合并效应。调用 <code>mutate</code> 只是为了添加一列 <code>"Author"</code>。我们将结果保存为 <code>pooled.effect.draws</code>。</p>
<div class="r-example">
{% highlight r %}
pooled.effect.draws <- spread_draws(m.brm, b_Intercept) %>%
  mutate(Author = "Pooled Effect")
{% endhighlight %}
</div>
<p>接下来，将 <code>study.draws</code> 和 <code>pooled.effect.draws</code> 合并为一个数据框。然后再次使用管道，先调用 <code>ungroup</code>，再用 <code>mutate</code> 清理研究标签（将句点替换为空格），并按效应量从高到低重新排列研究这一因子的水平。这样就得到了绘图所需的数据，我们将其保存为 <code>forest.data</code>。</p>
<div class="r-example">
{% highlight r %}
forest.data <- bind_rows(study.draws,
                         pooled.effect.draws) %>%
  ungroup() %>%
  mutate(Author = str_replace_all(Author, "[.]", " ")) %>%
  mutate(Author = reorder(Author, b_Intercept))
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp># A tibble: 152,000 × 6
# Groups:   Author [19]
# Author      r_Author .chain .iteration .draw b_Intercept
# &lt;chr&gt;          &lt;dbl&gt;  &lt;int&gt;      &lt;int&gt; &lt;int&gt;       &lt;dbl&gt;
#   1 Call.et.al.   0.231       1          1     1       0.786
# 2 Call.et.al.  -0.0303      1          2     2       0.548
# 3 Call.et.al.   0.144       1          3     3       0.694
# 4 Call.et.al.  -0.0408      1          4     4       0.646
# 5 Call.et.al.  -0.0732      1          5     5       0.517
# 6 Call.et.al.   0.0305      1          6     6       0.528
# 7 Call.et.al.  -0.0985      1          7     7       0.455
# 8 Call.et.al.   0.213       1          8     8       0.800
# 9 Call.et.al.   0.179       1          9     9       0.723
# 10 Call.et.al.   0.0439      1         10    10       0.673
# ℹ 151,990 more rows
# ℹ Use `print(n = ...)` to see more rows</samp></pre>
</div>
<p>最后，森林图还应显示每项研究的效应量（SMD 和可信区间）。为此，我们将新生成的 <code>forest.data</code> 数据集按 <code>Author</code> 分组，<strong><em>然后使用 <code>mean_qi</code> 函数计算这些值</em></strong>。我们将输出保存为 <code>forest.data.summary</code>。<br />
<code>mean_qi(b_Intercept)</code>这是 <code>{tidybayes}</code> 包的函数：<code>mean_qi()</code> 会对每组的 <code>b_Intercept</code> 进行：</p>
<ul>
<li><strong>mean()</strong>：后验分布的平均值</li>
<li><strong>qi()</strong>：计算后验的<strong>credible interval</strong>（默认是 95%，即 2.5% ~ 97.5%）</li>
</ul>
<div class="r-example">
{% highlight r %}
forest.data.summary <- group_by(forest.data, Author) %>%
  mean_qi(b_Intercept)
{% endhighlight %}
</div>
<p>现在我们准备使用<code>{ggplot2}</code>包生成森林图。生成该图的代码如下所示：</p>
<div class="r-example">
{% highlight r %}
forest.data.summary <- group_by(forest.data, Author) %>%
  mean_qi(b_Intercept)

ggplot(aes(b_Intercept,
           relevel(Author, "Pooled Effect",
                   after = Inf)),
       data = forest.data) +

  # Add vertical lines for pooled effect and CI
  geom_vline(xintercept = fixef(m.brm)[1, 1],
             color = "grey", size = 1) +
  geom_vline(xintercept = fixef(m.brm)[1, 3:4],
             color = "grey", linetype = 2) +
  geom_vline(xintercept = 0, color = "black",
             size = 1) +

  # Add densities
  geom_density_ridges(fill = "darkgray",
                      rel_min_height = 0.01,
                      col = NA, scale = 1,
                      alpha = 0.8) +
  geom_pointintervalh(data = forest.data.summary,
                      size = 1) +

  # Add text and labels
  geom_text(data = mutate_if(forest.data.summary,
                             is.numeric, round, 2),
            aes(label = glue("{b_Intercept} [{.lower}, {.upper}] "),
                x = Inf), hjust = "inward") +
  labs(x = "Standardized Mean Difference", # summary measure
       y = element_blank()) +
  theme_bw()
{% endhighlight %}
</div>
<figure><a href="/images/bayesian-meta-analysis/Pasted%20image%2020251116231904.png"><img src="/images/bayesian-meta-analysis/Pasted%20image%2020251116231904.png" width="894" height="933" style="width:min(100%,749px)" alt="各研究与合并效应的后验分布森林图" loading="lazy"></a></figure>
<p>需要注意的是，新版本的tidybayes已经不支持 <code>geom_pointintervaljh</code>，需要指定为 <code>geom_pointinterval</code>，并设置：</p>
<div class="r-example">
{% highlight r %}
geom_pointinterval(data = forest.data.summary,
                     aes(xmin = .lower, xmax = .upper),
                     size = 1)
{% endhighlight %}
</div>
<p>完整绘图代码如下：</p>
<div class="r-example">
{% highlight r %}
ggplot(aes(b_Intercept,
           relevel(Author, "Pooled Effect",
                   after = Inf)),
       data = forest.data) +

  # Add vertical lines for pooled effect and CI
  geom_vline(xintercept = fixef(m.brm)[1, 1],
             color = "grey", size = 1) +
  geom_vline(xintercept = fixef(m.brm)[1, 3:4],
             color = "grey", linetype = 2) +
  geom_vline(xintercept = 0, color = "black",
             size = 1) +

  # Add densities
  geom_density_ridges(fill = "darkgray",
                      rel_min_height = 0.01,
                      col = NA, scale = 1,
                      alpha = 0.8) +
  geom_pointinterval(data = forest.data.summary,
                     aes(xmin = .lower, xmax = .upper),
                     size = 1) +

  # Add text and labels
  geom_text(data = mutate_if(forest.data.summary,
                             is.numeric, round, 2),
            aes(label = glue("{b_Intercept} [{.lower}, {.upper}] "),
                x = Inf), hjust = "inward") +
  labs(x = "Standardized Mean Difference", # summary measure
       y = element_blank()) +
  theme_bw()
{% endhighlight %}
</div>
<aside class="boxinfo">
<p><strong>观测效应量与基于模型的效应量</strong></p>
<p>这里有一点非常重要。森林图展示的是贝叶斯模型对各项研究“真实”效应量（\({\theta}_k\)）的估计值，并非原始研究的观测效应量（TE，例如DanitzOrsillo的原始TE为1.7911700，估计后为1.05）。森林图中的点对应于用 <code>ranef</code> 提取随机效应时看到的各项研究的估计值，只是 <code>ranef</code> 给出的是相对于合并效应的偏差。<br />
对于效应量很大的研究（如离群研究“DanitzOrsillo”和“Shapiro et al.”），我们还会发现，基于模型的效应量比最初的观测效应量更接近总体效应 \(\hat\mu\)。<br />
这种向均值收缩的现象是具有共同总体分布的层次模型（如Meta分析中的随机效应模型）的典型特征。在估计过程中，贝叶斯模型利用本次Meta分析中全部 K 个效应量共同估计的真实效应量总体分布，为单项研究 k 的效应补充信息。这种“借力”使效应量极端的研究结果向均值靠拢（Lunn et al. 2012，第 10.1 节）。对于提供信息较少（即标准误较大）的研究，这种现象更明显。</p>
</aside>
<aside class="boxinfo">
<p><strong>为什么会发生 shrinkage？——“借力（borrowing of strength）”</strong></p>
<ul>
<li>单看某一篇研究：如果它样本量很小 / 标准误很大，它自己的信息其实很“虚”，非常不稳定。</li>
<li>贝叶斯分层模型不会“完全相信”这一篇的 yₖ，而是做了一个折中：</li>
<li>\(\hat{\theta}_k\approx w⋅yk+(1−wk)⋅μ\)</li>
<li>wₖ：一个权重，取决于 σₖ² 和 τ²</li>
<li>如果这个研究非常不精确（σₖ 很大），wₖ 就变小，说明：</li>
<li>“我们少信一点这篇自己的数据，多信一点整体 meta 分析得出的分布”</li>
<li>这就是所谓 <strong>“borrowing of strength（借力）”</strong>：单个研究的信息被“其它研究的整体分布”所补充、修正。</li>
<li>即让效力更强的研究稀释一下误差比较大的研究，往回也就是往均值的方向拉一些。</li>
</ul>
</aside>

<h2 id="questions-answers-12"><span id="134-questions--answers"></span><span class="section-number">13.4</span> <a class="chapter-link" href="https://doing-meta.guide/bayesian-ma#questions-answers-12">Questions &amp; Answers</a><a class="anchor" href="#questions-answers-12" aria-label="链接到 13.4 Questions &amp; Answers"><i class="fas fa-link" aria-hidden="true"></i></a></h2>

<h2 id="summary-12"><span id="135summary"></span><span class="section-number">13.5</span> <a class="chapter-link" href="https://doing-meta.guide/bayesian-ma#summary-12">Summary</a><a class="anchor" href="#summary-12" aria-label="链接到 13.5 Summary"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<ul>
<li>贝叶斯Meta分析基于贝叶斯层次模型。该模型的核心原则与“传统的”随机效应模型相同（即抽样误差，研究间异质性），区别在于我们要为 μ 和 τ² 指定先验分布（无信息先验、弱信息先验或信息先验）。</li>
<li>在贝叶斯Meta分析模型中，采用弱信息先验通常是个好主意。这类先验表示我们倾向于认为某些取值比其他取值更可信，但这种倾向并不强。</li>
<li>可以用<strong>半柯西分布</strong>为研究间异质性方差 \(\tau^2\) 指定先验分布。半柯西分布只在正值范围内定义，而且尾部较厚，因此特别适合这一用途。它可以表示 \(\tau^2\) 取极大值的可能性较低，但仍有可能。</li>
<li>拟合贝叶斯Meta分析模型时，有两点很重要。(1) 始终检查迭代次数是否足以使模型收敛（例如检查 \(\hat{R}\) 值）。(2) 使用不同的先验设定进行敏感性分析，评估这些设定对结果的影响。</li>
</ul>

<h2 id="resources"><span id="14-有不懂的你就看这里"></span>14 有不懂的你就看这里<a class="anchor" href="#resources" aria-label="链接到 14 有不懂的你就看这里"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<ol>
<li><a href="https://solomonkurz.netlify.app/blog/bayesian-meta-analysis/">Bayesian meta-analysis in brms | A. Solomon Kurz</a>（Bayesian meta-analysis in brms 笔记）</li>
<li><a href="https://doing-meta.guide/bayesian-ma#fitting-the-model">Chapter 13 Bayesian Meta-Analysis | Doing Meta-Analysis in R</a></li>
<li><a href="https://chatgpt.com/c/69168707-3c84-832e-ac17-732409bed2a4">LaTeX 代码</a></li>
<li><a href="https://cran.r-project.org/web/packages/brms/brms.pdf?utm_source=chatgpt.com">brms: Bayesian Regression Models using 'Stan'</a></li>
</ol>

<h2 id="further-reading"><span id="15-借鉴文献"></span>15 借鉴文献<a class="anchor" href="#further-reading" aria-label="链接到 15 借鉴文献"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<ol>
<li><a href="https://www.nature.com/articles/s44271-024-00124-2">和DwR的教程很相似的部分，绘制了总体效应量 和 研究间异质性，以及研究内的异质性的后验分布，考虑到了效应量间的异质性（三水平层次模型）；计算了累计概率曲线；研究效应量提取也可借鉴</a>
<ul>
<li><a href="/files/bayesian-meta-analysis/%E8%B4%9D%E5%8F%B6%E6%96%AF%E8%8C%83%E6%96%87.pdf">原文PDF</a></li>
</ul>
</li>
</ol>
<figure><a href="/images/bayesian-meta-analysis/Pasted%20image%2020251117014856.png"><img src="/images/bayesian-meta-analysis/Pasted%20image%2020251117014856.png" width="2109" height="1086" style="width:min(100%,749px)" alt="参考文献中的贝叶斯Meta分析示例" loading="lazy"></a></figure>
<ol start="2">
<li>Advanced Bayesian Multilevel Modeling with the R Package brms</li>
</ol>
<p class="note-tag">#meta</p>
<p>原文：<em>A systematic review and Bayesian metaanalysis provide evidence for an effect of acute physical activity on cognition in young adults</em></p>
<section class="chapter-notes" role="doc-endnotes" aria-label="脚注">
<ol><li id="fn:1">The ﬁnal level of the model contained <strong>weakly informative priors</strong>. A standard normal prior was used for the pooled effect, while the prior for <strong>τ2 was a Half-Cauchy distribution with location and scale parameters set to 0 and 0.5</strong>, respectively. <a href="#fnref:1" role="doc-backlink" aria-label="返回脚注 1 的引用处">↩</a></li></ol>
</section>
<footer class="page__meta">{% include page__taxonomy.html %}</footer>
</div>
