---
title: "Meta回归"
chapter: 8
date: 2026-04-17
permalink: /reading-notes/dmar-note-08/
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
<li><a class="nav-link" href="#the-metareg-model"><span>8.1</span>Meta回归模型</a>
<ul>
<li><a class="nav-link" href="#meta-regression-with-a-categorical-predictor"><span>8.1.1</span>使用分类预测变量的Meta回归</a></li>
<li><a class="nav-link" href="#metareg-continuous"><span>8.1.2</span>使用连续预测变量的Meta回归</a></li>
<li><a class="nav-link" href="#metareg-model-fit"><span>8.1.3</span>评估模型拟合</a></li>
</ul>
</li>
<li><a class="nav-link" href="#metareg-R"><span>8.2</span>在 R 中开展Meta回归</a></li>
<li><a class="nav-link" href="#multiple-metareg"><span>8.3</span>多元Meta回归</a>
<ul>
<li><a class="nav-link" href="#interact"><span>8.3.1</span>交互作用</a></li>
<li><a class="nav-link" href="#limits-metareg"><span>8.3.2</span>多元Meta回归的常见陷阱</a>
<ul>
<li><a class="nav-link" href="#overfitting-seeing-a-signal-where-there-is-none"><span>8.3.2.1</span>过拟合为何会让我们误以为存在信号</a></li>
<li><a class="nav-link" href="#multi-collinearity"><span>8.3.2.2</span>多重共线性</a></li>
<li><a class="nav-link" href="#model-fitting-approaches"><span>8.3.2.3</span>模型拟合方法</a></li>
</ul>
</li>
<li><a class="nav-link" href="#multiple-metareg-R"><span>8.3.3</span>在 R 中开展多元Meta回归</a>
<ul>
<li><a class="nav-link" href="#checking-for-multi-collinearity"><span>8.3.3.1</span>检查多重共线性</a></li>
<li><a class="nav-link" href="#fitting-a-multiple-meta-regression-model"><span>8.3.3.2</span>拟合多元Meta回归模型</a></li>
<li><a class="nav-link" href="#modeling-interactions"><span>8.3.3.3</span>对交互作用建模</a></li>
<li><a class="nav-link" href="#permutation-test"><span>8.3.3.4</span>置换检验</a></li>
<li><a class="nav-link" href="#multimodel-inference"><span>8.3.3.5</span>多模型推断</a></li>
</ul>
</li>
</ul>
</li>
<li><a class="nav-link" href="#questions-answers-7"><span>8.4</span>问题与答案</a></li>
<li><a class="nav-link" href="#summary-7"><span>8.5</span>小结</a></li>
<li><a class="nav-link" href="#notes">脚注与原书引用</a></li>
</ul>
</details>
</nav>

<div class="dmar-text" itemprop="text" markdown="0">
<blockquote id="sec-8"><p id="8-元回归">原书第 8 章 · <a href="https://doing-meta.guide/metareg.html" lang="en">Meta-Regression</a></p></blockquote>
<figure><a href="/assets/reading-notes/dmar-note-08/airplanes.jpg"><img src="/assets/reading-notes/dmar-note-08/airplanes.jpg" width="3342" height="1338" style="width:min(100%,749px)" alt="第 8 章题图，空中的飞机"></a></figure>
<p>上一章中，我们为Meta分析的“工具箱”增添了一种新方法——亚组分析。我们已经了解到，亚组分析把关注的重点从寻找一个总体效应转向探究数据中的异质性模式及其成因。</p>
<p>我们还提到，亚组分析是<strong>Meta回归</strong>（meta-regression）的一种特殊形式。你很可能早就听说过“回归”这个术语。回归分析是最常见的统计方法之一，广泛应用于各个学科。最简单的回归模型尝试用某个变量 \(x\) 的值来预测另一个变量 \(y\) 的值。回归模型通常基于个体或样本层面的数据，对每个个体或样本都测量了 \(x\) 和 \(y\) 的值。</p>
<p>在Meta回归中，我们将这一思路应用于<strong>整项研究</strong>。变量 \(x\) 表示研究特征，例如研究开展的年份。Meta回归模型根据这些信息预测 \(y\)，即该研究的效应量。不过，将效应量作为被预测变量，会使问题稍微复杂一些。</p>
<p>在第 <a href="https://doing-meta.guide/effects#what-is-es">3.1</a> 节中，我们已经了解到，观测效应量 \(\hat\theta\) 作为研究真实效应的估计量，其<strong>精确度</strong>取决于标准误。在“常规”Meta分析中，我们通过赋予各项研究不同的权重来考虑这一点。在Meta回归中，我们同样要确保模型更加重视抽样误差较小的研究，因为我们可以假定这些研究的估计值更接近“真实值”。</p>
<p>为此，Meta回归假定一个<strong>混合效应模型</strong>（mixed-effects model）。该模型考虑到，抽样误差和研究间异质性会使各项研究的观测效应偏离真实总体效应。更重要的是，它还使用一个或多个变量 \(x\) 来预测真实效应量之间的差异。上一章已经提到，亚组分析同样基于混合效应模型。本章将进一步讨论亚组分析与Meta回归为何有着如此密切的内在联系。</p>
<p>尽管Meta回归有其自身的局限，但它可以成为Meta分析中非常有力的工具，而且用途十分广泛。例如，<strong>多元Meta回归</strong>（multiple meta-regression）允许我们同时纳入多个预测变量及其交互作用。因此，本章后半部分还将介绍多元Meta回归，以及如何使用 <em>R</em> 开展这类分析。</p>

<h2 id="the-metareg-model"><span id="81-元回归模型"></span><span id="sec-81"></span><span class="section-number">8.1</span> Meta回归模型<a class="anchor" href="#the-metareg-model" aria-label="链接到 8.1 Meta回归模型"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>过去，你可能已经用原始研究数据做过回归分析，其中的分析单位是参与者。在Meta分析中，我们通常无法获得每位参与者的个体数据，只能使用汇总结果。因此，Meta回归必须使用<strong>研究层面</strong>的预测变量。</p>
<p>这也意味着，尽管Meta分析的样本量通常远大于单项原始研究的样本量，可供分析的数据点仍可能太少，以至于Meta回归难以发挥实际作用。在第 <a href="https://doing-meta.guide/subgroup#limits-subgroup">7.2</a> 节中，我们已经讨论过，当 \(K&lt;\) 10 时，开展亚组分析往往没有多大意义。Borenstein及其同事<span class="citation">（<a href="https://doing-meta.guide/references#ref-borenstein2011introduction">2011，第 20 章</a>）</span> 指出，这一经验准则也可用于Meta回归模型，但不应将其视为硬性规定。</p>
<p>在常规回归中，我们希望用<strong>预测变量</strong>（或<strong>协变量</strong>）\(x_i\) 及其回归系数 \(\beta\)，估计个体 \(i\) 的 \(y_i\) 值。标准回归方程可写成以下形式。</p>
<div class="formula" id="eq:mr1">\[
\hat{y_i} = \beta_0 + \beta_1x_i
\tag{8.1}
\]</div>
<p>在Meta回归中，我们要预测的变量 \(y\) 是观测效应量 \(\hat\theta_k\)，其中下标 \(k\) 表示研究。<strong>Meta回归</strong>的公式与常规回归模型的公式相似。</p>
<div class="formula" id="eq:mr2">\[
\hat\theta_k = \theta + \beta x_{k} + \epsilon_k+\zeta_k
\tag{8.2}
\]</div>
<p>请注意，这个公式多了两项，分别是 \(\epsilon_k\) 和 \(\zeta_k\)。随机效应模型的方程中也有这两项（见第 <a href="https://doing-meta.guide/pooling-es#rem">4.1.2</a> 节），它们表示两类相互独立的误差。第一项 \(\epsilon_k\) 是抽样误差，研究的效应量会因此偏离其真实效应。</p>
<p>第二项误差 \(\zeta_k\) 表明，即使是研究的真实效应量，也只是从一个总体效应量分布中抽取的。这意味着数据中存在研究间异质性，我们用异质性方差 \(\tau^2\) 来刻画这种异质性。</p>
<p>由于上述方程既包含<strong>固定</strong>效应（系数 \(\beta\)），也包含<strong>随机</strong>效应（\(\zeta_k\)），Meta回归所用的模型通常称为<strong>混合效应模型</strong>。从概念上看，它与我们在第 <a href="https://doing-meta.guide/subgroup#comparing-the-subgroup-effects">7.1.2</a> 节解释亚组分析原理时介绍的混合效应模型完全相同。</p>

<h3 id="meta-regression-with-a-categorical-predictor"><span id="811-带分类预测变量的元回归"></span><span id="sec-811"></span><span class="section-number">8.1.1</span> 使用分类预测变量的Meta回归<a class="anchor" href="#meta-regression-with-a-categorical-predictor" aria-label="链接到 8.1.1 使用分类预测变量的Meta回归"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>正如前面所说，亚组分析就是使用分类预测变量的Meta回归。这类分类变量可以通过<strong>哑变量编码</strong>（dummy-coding）纳入模型，下面给出一个例子。</p>
<div class="formula" id="eq:mr3">\[
  D_g=\begin{cases}
    0: &amp; \text{亚组 A}\\
    1: &amp; \text{亚组 B}
  \end{cases}
  \tag{8.3}
\]</div>
<p>要把亚组分析写成Meta回归的形式，只需将协变量 \(x_k\) 替换为 \(D_g\)。</p>
<div class="formula" id="eq:mr4">\[
\hat\theta_k = \theta + \beta D_g +\epsilon_k+\zeta_k.
\tag{8.4}
\]</div>
<p>要理解这个公式，我们需要从左向右读。与所有统计模型一样，Meta回归模型旨在解释观测数据是如何产生的。在本例中，观测数据就是观测效应量 \(\hat\theta_k\)，它来自我们在Meta分析中纳入的某项研究 \(k\)。上述公式就像一份配方，告诉我们产生这个观测效应需要哪些“原料”。</p>
<p>首先是 \(\theta\)，它在回归模型中充当<strong>截距</strong>。\(\theta\) 的值等于亚组 A 的真实总体效应量。要理解原因，需要看看下一种“原料”——\(\beta D_g\) 项。该项中的 \(\beta\) 表示亚组 B 相对于亚组 A 的效应量差异 \(\theta_{\Delta}\)。我们将 \(\beta\) 与 \(D_g\) 相乘。后者只能取 0 或 1，取决于研究属于亚组 A（\(D_g = 0\)）还是亚组 B（\(D_g = 1\)）。</p>
<p>任何数乘以零都等于零，所以当研究属于亚组 A 时，\(\beta D_g\) 项就从方程中消失了。当 \(D_g=1\) 时，乘数为 1，\(\beta\) 会保留在方程中，与 \(\theta\) 相加便得到亚组 B 的总体效应量。用哑变量作预测变量，实际上就是将<strong>两个</strong>公式合并为<strong>一个</strong>。分别写出两个亚组的公式后，这一点就一目了然了。</p>
<div class="formula" id="eq:mr5">\[
  D_g=\begin{cases}
    0: &amp; \text{$\hat\theta_k = \theta_A + \epsilon_k+\zeta_k$}\\
    1: &amp; \text{$\hat\theta_k = \theta_A + \theta_{\Delta} +\epsilon_k+\zeta_k$}
  \end{cases}
  \tag{8.5}
\]</div>
<p>这样写就能更清楚地看出，公式中实际包含两个模型，一个用于亚组 A，另一个用于亚组 B。两者的主要区别在于，第二个亚组的效应会随 \(\beta\) 的取值向上或向下“平移”（在上式中，我们将其记作 \(\theta_{\Delta}\)）。</p>
<figure id="fig:subgroups2"><a href="/assets/reading-notes/dmar-note-08/subgroups2_sep.png"><img src="/assets/reading-notes/dmar-note-08/subgroups2_sep.png" width="1060" height="506" style="width:min(100%,524px)" alt="以分类变量区分亚组 A 与亚组 B 的回归模型" loading="lazy"></a><figcaption>图 8.1　使用分类预测变量的Meta回归（亚组分析）。</figcaption></figure>
<p>由此可见，亚组分析与普通回归的原理相同，都使用某个变量 \(x\) 来预测 \(y\) 的值，也就是本例中研究的效应量。特殊之处在于，\(\beta x_k\) 不连续变化。我们根据研究是否属于某个亚组，决定是否在预测值上加一个固定值。这个固定值 \(\beta\) 就是两个亚组之间效应量差异的估计值。</p>

<h3 id="metareg-continuous"><span id="812-带连续预测变量的元回归"></span><span id="sec-812"></span><span class="section-number">8.1.2</span> 使用连续预测变量的Meta回归<a class="anchor" href="#metareg-continuous" aria-label="链接到 8.1.2 使用连续预测变量的Meta回归"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>不过，人们谈到“Meta回归”时，通常想到的是使用<strong>连续</strong>变量作为预测变量的模型。这就回到了公式 <a href="#eq:mr2">(8.2)</a> 所示的一般Meta回归公式。这里仍然使用前面讨论过的回归项，但它们的作用略有不同。\(\theta\) 仍表示截距，此时它代表 \(x = 0\) 时的预测效应量。</p>
<p>我们在截距上再加上 \(\beta x_k\) 项。这一项体现了<strong>回归斜率</strong>。连续变量 \(x\) 与<strong>回归权重</strong> \(\beta\) 相乘，使预测效应随协变量取值的不同而降低或升高。</p>
<p>Meta回归模型的目标是找到合适的 \(\theta\) 和 \(\beta\) 值，使各项研究的<strong>预测</strong>效应量与<strong>真实</strong>效应量之间的差异最小（见图 <a href="#fig:subgroups3">8.2</a>）。</p>
<figure id="fig:subgroups3"><a href="/assets/reading-notes/dmar-note-08/subgroups3_sep.png"><img src="/assets/reading-notes/dmar-note-08/subgroups3_sep.png" width="1060" height="771" style="width:min(100%,524px)" alt="四项研究的真实效应、观测效应与回归线" loading="lazy"></a><figcaption>图 8.2　使用连续预测变量、包含四项研究的Meta回归。</figcaption></figure>
<p>仔细观察Meta回归公式可以发现，其中包含两类项。有些项带下标 \(k\)，另一些则没有。下标 \(k\) 表示该值会因研究而<strong>变化</strong>。如果某一项不带下标 \(k\)，就表示它在所有研究中保持不变。</p>
<figure><a href="/assets/reading-notes/dmar-note-08/metareg_form_sep.png"><img src="/assets/reading-notes/dmar-note-08/metareg_form_sep.png" width="1060" height="724" style="width:min(100%,337px)" alt="Meta回归公式中的固定参数与随研究而变化的项" loading="lazy"></a></figure>
<p>在Meta回归中，\(\theta\) 和 \(\beta\) 都是不变的，即固定的。这揭示了Meta回归的一项重要作用。它根据预测变量和观测效应的变异，尝试从数据中“提炼”出一种潜在的<strong>固定模式</strong>，用一条<strong>回归线</strong>来表示。如果Meta回归模型与数据拟合良好，就可以用估计得到的参数 \(\theta\) 和 \(\beta\) 来预测模型<strong>从未见过</strong>的研究的效应量，前提是我们知道该研究的 \(x\) 值。</p>
<p>因此，Meta回归同时考虑抽样误差 \(\epsilon_k\) 和研究间异质性 \(\zeta_k\)，力求找到一个具有良好<strong>泛化能力</strong>的模型。这样的模型既适用于观测效应量，也适用于所有可能的目标研究所构成的“总体”。</p>

<h3 id="metareg-model-fit"><span id="813-模型拟合的评估"></span><span id="sec-813"></span><span class="section-number">8.1.3</span> 评估模型拟合<a class="anchor" href="#metareg-model-fit" aria-label="链接到 8.1.3 评估模型拟合"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>Meta回归模型的一个重要特点是，它可以被视为我们用于合并效应量的“常规”随机效应模型的扩展。随机效应模型其实就是一个<strong>不含斜率项</strong>的Meta回归模型。由于没有斜率，随机效应模型对每项研究的预测值都<strong>相同</strong>，即合并效应量 \(\mu\) 的估计值。这个值等于截距。</p>
<p>因此，Meta回归计算的第一步与随机效应Meta分析非常相似。我们先估计研究间异质性 \(\tau^2\)，采用第 <a href="https://doing-meta.guide/pooling-es#tau-estimators">4.1.2.1</a> 节介绍的方法之一（如DerSimonian-Laird法或REML法），再估计固定权重 \(\theta\) 和 \(\beta\)。普通线性回归模型使用<strong>普通最小二乘法</strong>（ordinary least squares, OLS）寻找与数据拟合最佳的回归线。Meta回归则使用一种称为<strong>加权最小二乘法</strong>（weighted least squares, WLS）的修正方法，确保标准误较小的研究获得较高权重。</p>
<p>找到最优解后，我们就可以检查新加入的回归项能否解释效应量的部分异质性。如果Meta回归模型与数据拟合良好，真实效应量偏离回归线的程度应该小于其偏离合并效应 \(\hat\mu\) 的程度。在这种情况下，预测变量 \(x\) 就<strong>解释</strong>了Meta分析中的部分异质性方差。</p>
<figure><a href="/assets/reading-notes/dmar-note-08/rem_mem_sep.png"><img src="/assets/reading-notes/dmar-note-08/rem_mem_sep.png" width="1060" height="435" style="width:min(100%,749px)" alt="随机效应模型与混合效应模型中异质性的比较" loading="lazy"></a></figure>
<p>因此，我们可以根据Meta回归模型解释了多少异质性方差来评估模型的拟合程度。混合效应模型中纳入的预测变量应尽量减小<strong>残余</strong>异质性方差，即未解释的异质性方差，记作 \(\tau^2_{\text{unexplained}}\)。</p>
<p>在回归分析中，通常使用 \(R^2\) 指标来量化模型所解释的变异占总变异的百分比。Meta回归也可以计算一个类似的指标 \(R^2_{*}\)。这里加上星号，是为了表明Meta回归中的 \(R^2\) 与常规回归所用的指标略有不同，因为我们关注的是<strong>真实效应量</strong>，而非常规回归中的观测数据点。\(R^2_*\) 的计算公式如下。</p>
<div class="formula" id="eq:mr6">\[
R^2_* = 1- \frac{\hat\tau^2_{\text{unexplained}}}{\hat\tau^2_{\text{(total)}}}
\tag{8.6}
\]</div>
<p>计算 \(R^2_*\) 时，我们将纳入Meta回归斜率后仍无法解释的残余异质性方差，除以最初在Meta分析中得到的总异质性方差。用 1 减去这一比值，就得到预测变量所解释的研究间异质性比例，可用百分比表示。</p>
<p>\(R^2_*\) 还可以换一种方式表述。它表示与最初的随机效应合并模型相比，混合效应模型使异质性方差<strong>降低</strong>的百分比。由此可以得到下面的公式。</p>
<div class="formula" id="eq:mr7">\[
R^2_* =  \frac{\hat\tau^2_{\text{REM}}-\hat\tau^2_{\text{MEM}}}{\hat\tau^2_{\text{REM}}}
\tag{8.7}
\]</div>
<p>在这个公式中，\(\hat\tau^2_{\text{REM}}\) 表示随机效应合并模型中的研究间异质性方差，\(\hat\tau^2_{\text{MEM}}\) 表示混合效应Meta回归模型中的残余方差，即相对于真实效应量的“预测误差”。</p>
<p>通常，我们既关心回归模型解释了多少异质性，也关心预测变量 \(x\) 的回归权重是否具有统计学显著性。如果结果显著，就可以较有把握地认为，\(x\) 与研究的效应量有关。常规回归和Meta回归通常都采用<strong>Wald型检验</strong>来评估回归权重的统计学显著性。计算检验统计量 \(z\) 时，用 \(\beta\) 的估计值除以其标准误。</p>
<div class="formula" id="eq:mr8">\[
z = \frac{\hat\beta}{SE_{\hat\beta}}
\tag{8.8}
\]</div>
<p>在 \(\beta = 0\) 这一零假设下，\(z\) 统计量服从标准正态分布。因此，我们可以计算相应的 \(p\) 值，并据此判断预测变量的回归权重是否具有统计学显著性。</p>
<p>除了基于 \(z\) 统计量的检验，还有其他方法可以评估预测变量的统计学显著性。与常规Meta分析模型一样，我们还可以使用Knapp-Hartung校正，从而得到基于 \(t\) 分布的检验统计量（见第 <a href="https://doing-meta.guide/pooling-es#knapp-hartung">4.1.2.2</a> 节）。正如前面所学，通常建议使用Knapp-Hartung法，因为它可以降低出现假阳性结果的风险。</p>

<h2 id="metareg-R"><span id="82-在-r-中进行元回归"></span><span id="sec-82"></span><span class="section-number">8.2</span> 在 <em>R</em> 中开展Meta回归<a class="anchor" href="#metareg-R" aria-label="链接到 8.2 在 R 中开展Meta回归"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p><strong>{meta}</strong> 包提供了 <code>metareg</code> 函数，可用于开展Meta回归。<code>metareg</code> 函数只需要输入一个 <strong>{meta}</strong> Meta分析对象和一个协变量的名称。</p>
<p>在本例中，我们将再次使用Meta分析对象 <code>m.gen</code>，该对象是根据 <code>ThirdWave</code> 数据集构建的（见第 <a href="https://doing-meta.guide/pooling-es#pre-calculated-es">4.2.1</a> 节）。我们希望通过Meta回归检验研究的<strong>发表年份</strong>能否预测其效应量。默认情况下，<code>ThirdWave</code> 数据集中没有记录发表年份的变量，因此需要新建一个 <code>numeric</code> 变量来存储这些信息。只需按照各项研究在 <code>ThirdWave</code> 数据集中出现的顺序，将所有研究的发表年份连接起来，并将这个变量命名为 <code>year</code><sup id="fnref34"><a href="#fn34" role="doc-noteref" aria-label="脚注 34">34</a></sup>。</p>
<div class="r-example">
{% highlight r %}
year <- c(2014, 1998, 2010, 1999, 2005, 2014,
          2019, 2010, 1982, 2020, 1978, 2001,
          2018, 2002, 2009, 2011, 2011, 2013)
{% endhighlight %}
</div>
<p>现在，运行Meta回归所需的信息已经齐全。在 <code>metareg</code> 函数中，我们将Meta分析对象 <code>m.gen</code> 作为第一个参数，将预测变量 <code>year</code> 作为第二个参数，并将结果保存为 <code>m.gen.reg</code>。</p>
<div class="r-example">
{% highlight r %}
m.gen.reg <- metareg(m.gen, ~year)
{% endhighlight %}
</div>
<p>现在来看结果。</p>
<div class="r-example">
{% highlight r %}
m.gen.reg
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## Mixed-Effects Model (k = 18; tau^2 estimator: REML)
##
## tau^2 (estimated amount of residual heterogeneity):     0.019 (SE = 0.023)
## tau (square root of estimated tau^2 value):             0.1371
## I^2 (residual heterogeneity / unaccounted variability): 29.26%
## H^2 (unaccounted variability / sampling variability):   1.41
## R^2 (amount of heterogeneity accounted for):            77.08%
##
## Test for Residual Heterogeneity:
## QE(df = 16) = 27.8273, p-val = 0.0332
##
## Test of Moderators (coefficient 2):
## F(df1 = 1, df2 = 16) = 9.3755, p-val = 0.0075
##
## Model Results:
##
##         estimate     se   tval   pval    ci.lb    ci.ub
## intrcpt   -36.15  11.98  -3.01  0.008  -61.551  -10.758  **
## year        0.01   0.00   3.06  0.007    0.005    0.031  **
##
## ---
## Signif. codes:  0 ‘***’ 0.001 ‘**’ 0.01 ‘*’ 0.05 ‘.’ 0.1 ‘ ’ 1</samp></pre>
</div>
<p>下面逐项解读输出结果。第一行表明，我们已经按预期对数据拟合了混合效应模型。随后几行详细说明了模型解释了多少异质性。可以看到，残余异质性方差，即预测变量未能解释的方差，估计为 \(\hat\tau^2_{\text{unexplained}}=\) 0.019。</p>
<p>输出还提供了一个相当于 \(I^2\) 的指标。它表明，纳入预测变量后，数据中 29.26% 的变异可归因于剩余的研究间异质性。在常规随机效应Meta分析模型中，我们得到的 \(I^2\) 为 63%。这意味着该预测变量能够解释相当一部分真实效应量之间的差异。</p>
<p>这部分输出的最后一行给出了 \(R^2_*\) 的值，本例为 77%。这意味着发表年份可以解释真实效应量之间 77% 的差异，这一比例相当可观。</p>
<p>接下来是残余异质性检验（<code>Test for Residual Heterogeneity</code>），本质上就是前面介绍过的 \(Q\) 检验（见第 <a href="https://doing-meta.guide/heterogeneity#cochran-q">5.1.1</a> 节）。不过，此处检验的是预测变量未能解释的异质性是否具有统计学显著性。结果显示，残余异质性有统计学意义（\(p\) = 0.03）。但我们已经了解 \(Q\) 检验的局限（见第 <a href="https://doing-meta.guide/heterogeneity#cochran-q">5.1.1</a> 节），因此不应过度依赖这一结果。</p>
<p>下一部分是调节变量检验（<code>Test of Moderators</code>）。该检验的结果同样有统计学意义（\(p\) = 0.0075），说明在本例中，发表年份与研究效应量之间存在统计学显著的关联。</p>
<p>最后一部分更详细地给出了回归系数的估计结果。第一行是截距（<code>intrcpt</code>）的结果，它表示预测变量发表年份为零时的期望效应量（本例为 Hedges’ \(g\)）。在本例中，这种情境多少有些牵强，因为它表示一项在公元 0 年开展的研究的预测效应为 \(\hat{g}=\) -36.15。这再次提醒我们，好的统计模型无须完美再现现实，只要<strong>有用</strong>就好。</p>
<p>我们主要关注第二行的系数。模型估计的 <code>year</code> 回归权重为 0.01。这意味着发表年份每增加一年，研究的效应量 \(g\) 预计增加 0.01。因此，可以说在本例中，发表年份越晚，研究的效应量越大。该回归系数的 95% 置信区间为 0.005 至 0.031，表明这一效应具有统计学显著性。</p>
<p>值得注意的是，输出还给出了每个回归系数对应的 \(t\) 统计量（<code>tval</code>）。这说明模型使用了Knapp-Hartung法来计算置信区间和 \(p\) 值。由于最初的Meta分析模型也使用了这一校正，<code>metareg</code> 在此处自动沿用了该方法。否则，输出中就会提供 \(z\) 值和Wald型置信区间。</p>
<p><strong>{meta}</strong> 包提供的 <code>bubble</code> 函数可以将Meta回归结果可视化。该函数生成一幅<strong>气泡图</strong>（bubble plot），展示估计得到的回归斜率和每项研究的效应量。气泡大小表示研究权重，气泡越大，研究权重越高。</p>
<p>要绘制气泡图，只需将Meta回归对象传入 <code>bubble</code> 函数。由于我们还希望显示研究标签，因此将 <code>studlab</code> 设为 <code>TRUE</code>。</p>
<div class="r-example">
{% highlight r %}
bubble(m.gen.reg, studlab = TRUE)
{% endhighlight %}
</div>
<figure><a href="/assets/reading-notes/dmar-note-08/bubble-1.png"><img src="/assets/reading-notes/dmar-note-08/bubble-1.png" width="1536" height="1344" style="width:min(100%,449px)" alt="以发表年份为预测变量的Meta回归气泡图" loading="lazy"></a></figure>
<p>为使内容完整，我们还可以尝试在Meta回归框架下重复上一章的亚组分析（见第 <a href="https://doing-meta.guide/subgroup#subgroup-R">7.3</a> 节），即将偏倚风险评估结果作为分类预测变量。由于 <code>RiskOfBias</code> 变量已包含在 <code>ThirdWave</code> 数据集中，无须再将这些信息保存到单独的对象中。只需再次运行 <code>metareg</code> 函数，这次将 <code>RiskOfBias</code> 作为第二个参数。</p>
<div class="r-example">
{% highlight r %}
metareg(m.gen, RiskOfBias)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [...]
## R^2 (amount of heterogeneity accounted for):            15.66%
##
## Test for Residual Heterogeneity:
## QE(df = 16) = 39.3084, p-val = 0.0010
##
## Test of Moderators (coefficient 2):
## F(df1 = 1, df2 = 16) = 2.5066, p-val = 0.1329
##
## Model Results:
##
##               estimate    se   tval    pval  ci.lb ci.ub
## intrcpt           0.76  0.15   5.00  0.0001   0.44  1.09  ***
## RiskOfBiaslow    -0.29  0.18  -1.58  0.1329  -0.69  0.10
## [...]</samp></pre>
</div>
<p>输出显示，偏倚风险模型的 \(R^2_*\) 为 15.66%，明显低于以 <code>year</code> 为预测变量的模型所对应的值。与之前的结果一致，偏倚风险对效应量的预测作用未达到统计学显著性（\(p\) = 0.13）。</p>
<p>在 <code>Model Results</code> 下可以看到，<code>metareg</code> 已自动将 <code>RiskOfBias</code> 转换为哑变量。截距估计值表示“高偏倚风险”亚组的合并效应，为 \(g\)=0.76。<strong>低</strong>偏倚风险研究相对于高偏倚风险研究的回归系数估计值为 -0.29。</p>
<p>要得到低偏倚风险亚组的效应量，我们需要将回归权重加到截距上，即 \(g=\) 0.76 - 0.29 \(\approx\) 0.47。两个亚组的效应量估计值与假定各亚组共用同一个 \(\tau^2\) 估计值时的亚组分析结果完全一致。</p>

<h2 id="multiple-metareg"><span id="83-多元元回归"></span><span id="sec-83"></span><span class="section-number">8.3</span> 多元Meta回归<a class="anchor" href="#multiple-metareg" aria-label="链接到 8.3 多元Meta回归"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>此前，我们只考虑了在Meta回归模型中使用<strong>一个</strong>预测变量 \(\beta x_k\) 的情形。在前面的示例中，我们检验了研究的效应量是否取决于其发表年份。现在，假设所报告的效应量还取决于刊载该研究的学术期刊的<strong>声誉</strong>。我们推测，在声誉较高的期刊上发表的研究可能会报告更大的效应。这可能是因为声誉卓著的期刊筛选稿件时更严格，主要发表具有“突破性”发现的研究。</p>
<p>另一方面，也可能是声誉良好的期刊通常发表<strong>质量更高</strong>的研究。也许与更大效应量相关的仅仅是更高的研究质量。因此，要检验期刊声誉是否确实与更大的效应相关，就必须排除研究质量的<strong>混杂</strong>作用，因为声誉较高的期刊更可能发表高质量证据。也就是说，在考察期刊声誉与效应量之间的关系时，必须<strong>控制</strong>研究质量。</p>
<p>我们可以用<strong>多元Meta回归</strong>来回答这个问题和许多其他研究问题。多元Meta回归同时使用多个预测变量来解释效应的变异。为此，我们需要对前面的Meta回归公式（见公式 <a href="#eq:mr2">(8.2)</a>）作如下修改。</p>
<div class="formula" id="eq:mr10">\[
\hat \theta_k = \theta + \beta_1x_{1k} + ... + \beta_nx_{nk} + \epsilon_k + \zeta_k
\tag{8.9}
\]</div>
<p>该公式表明，可以在Meta回归模型中再添加 \(n-1\) 个预测变量 \(x\)，从而将其转化为多元Meta回归。公式中的三个点表示，理论上可以加入任意数量的预测变量。然而，实际情况通常更为复杂。下文将讨论多元Meta回归中的若干重要陷阱，以及如何构建稳健且可信的模型。在此之前，我们先来看看多元Meta回归的另一项重要特征，即<strong>交互作用</strong>。</p>

<h3 id="interact"><span id="831-交互作用"></span><span id="sec-831"></span><span class="section-number">8.3.1</span> 交互作用<a class="anchor" href="#interact" aria-label="链接到 8.3.1 交互作用"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>此前，在包含多个预测变量 \(x_1, x_2, \dots x_n\) 的模型中，我们只考虑过将各预测变量分别与相应的回归权重 \(\beta\) 相乘，再将各项相加的情形。不过，多元Meta回归模型除了能描述这类<strong>加性</strong>关系，还可以对预测变量之间的<strong>交互作用</strong>建模。交互作用是指，一个预测变量（如 \(x_1\)）与估计效应量之间的<strong>关系</strong>会随另一个协变量（如 \(x_2\)）取值的不同而<strong>改变</strong>。</p>
<p>假设我们希望对研究的发表年份（\(x_1\)）和研究质量（\(x_2\)）这两个预测变量与效应量的关联进行建模。研究质量的编码如下。</p>
<div class="formula" id="eq:mr11">\[
  x_2=\begin{cases}
    0: &amp; \text{低}\\
    1: &amp; \text{中等}\\
    2: &amp; \text{高}
  \end{cases}
  \tag{8.10}
\]</div>
<p>如果假定发表年份与研究质量之间不存在交互作用，就可以分别为 \(x_1\) 和 \(x_2\) 赋予回归权重 \(\beta\)，再将两个加权项<strong>相加</strong>，得到如下Meta回归模型。</p>
<div class="formula" id="eq:mr12">\[
\hat \theta_k = \theta + \beta_1x_{1k} + \beta_2x_{2k} + \epsilon_k + \zeta_k
\tag{8.11}
\]</div>
<p>但如果 \(x_1\) 与 \(x_2\) 之间的关系更加复杂，会怎样呢？与前面的示例一样，研究发表得越晚，效应可能越大。但并非所有研究都遵循这一趋势。也许这种增长在高质量研究中最为明显，而低质量研究的结果随时间推移基本保持不变。效应量（\(\hat\theta_k\)）、发表年份（\(x_1\)）与研究质量（\(x_2\)）之间的这种假定关系可以用下图表示。</p>
<figure><a href="/assets/reading-notes/dmar-note-08/metareg2_col_sep.png"><img src="/assets/reading-notes/dmar-note-08/metareg2_col_sep.png" width="1060" height="627" style="width:min(100%,449px)" alt="不同研究质量下发表年份与效应量的关系" loading="lazy"></a></figure>
<p>这张图展示了一个典型的交互作用。可以看到，回归线的斜率取决于另一个预测变量的取值。高质量研究的回归线很陡，表明发表年份与效应之间的关联很强。低质量研究的回归线则几乎水平，表明发表年份与结果之间几乎没有关联，甚至可能略呈负相关。</p>
<p>这个例子体现了对交互作用建模的一项优势。我们可以检验某个预测变量的作用在所有研究中是否相同，还是会受到另一项研究特征的调节。</p>
<p>要通过Meta回归评估交互作用，需要在模型中加入一个<strong>交互项</strong>。在本例中，我们引入第三个回归权重 \(\beta_3\)，用它来衡量我们想要检验的交互作用 \(x_{1k}x_{2k}\)。由此得到以下公式。</p>
<div class="formula" id="eq:mr13">\[
\hat \theta_k = \theta + \beta_1x_{1k} + \beta_2x_{2k} + \beta_3x_{1k}x_{2k}+ \epsilon_k + \zeta_k
\tag{8.12}
\]</div>
<p>虽然线性多元Meta回归模型仅由这些简单的项构成，但其应用十分广泛。不过，在开始使用 <em>R</em> 拟合多元Meta回归之前，应先了解这类模型的局限与陷阱。</p>

<h3 id="limits-metareg"><span id="832-多元元回归中的常见陷阱"></span><span id="sec-832"></span><span class="section-number">8.3.2</span> 多元Meta回归的常见陷阱<a class="anchor" href="#limits-metareg" aria-label="链接到 8.3.2 多元Meta回归的常见陷阱"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>多元Meta回归在使用得当时非常有用，但也有若干注意事项。有学者认为，研究者在实践中经常误用或误解（多元）Meta回归，导致结果的效度较低<span class="citation">（<a href="https://doing-meta.guide/references#ref-higgins2004controlling">JPT Higgins and Thompson 2004</a>）</span>。拟合多元Meta回归模型时必须牢记一些要点，下面将逐一说明。</p>

<h4 id="overfitting-seeing-a-signal-where-there-is-none"><span id="8321-过拟合在并不存在信号的地方看见信号"></span><span id="sec-8321"></span><span class="section-number">8.3.2.1</span> 过拟合为何会让我们误以为存在信号<a class="anchor" href="#overfitting-seeing-a-signal-where-there-is-none" aria-label="链接到 8.3.2.1 过拟合为何会让我们误以为存在信号"><i class="fas fa-link" aria-hidden="true"></i></a></h4>
<p>要更好地理解（多元）Meta回归模型的风险，必须先理解<strong>过拟合</strong>（overfitting）的概念。当统计模型与数据拟合得<strong>过于</strong>紧密时，就会发生过拟合。这意味着模型能够很好地预测<strong>当前</strong>数据，却很难准确预测<strong>未来</strong>数据。</p>
<p>当模型把数据中实际源于随机噪声的某些变异误当成真实“信号”时，就会出现这种情况<span class="citation">（<a href="https://doing-meta.guide/references#ref-iniesta2016machine">Iniesta, Stahl, and McGuffin 2016</a>）</span>。这样一来，模型就会产生<strong>假阳性</strong>结果，识别出实际并不存在的关系。</p>
<figure id="fig:overfitting"><a href="/assets/reading-notes/dmar-note-08/overfitting_col_sep.png"><img src="/assets/reading-notes/dmar-note-08/overfitting_col_sep.png" width="1060" height="495" style="width:min(100%,599px)" alt="过拟合与稳健拟合模型对新数据的预测" loading="lazy"></a><figcaption>图 8.3　过拟合模型与稳健拟合模型的预测结果对比。</figcaption></figure>
<p>回归分析采用普通最小二乘法或最大似然估计等<strong>优化</strong>技术来拟合模型。正如前文所述，Meta回归也不例外，它使用普通最小二乘法的加权形式（见第 <a href="#metareg-model-fit">8.1.3</a> 节）。</p>
<p>然而，这种“贪婪”的优化方式使回归方法容易出现过拟合<span class="citation">（<a href="https://doing-meta.guide/references#ref-gigerenzer2004mindless">Gigerenzer 2004</a>）</span>。遗憾的是，从常规回归转向Meta回归后，拟合出的模型不够稳健的风险更高。这主要有以下几个原因<span class="citation">（<a href="https://doing-meta.guide/references#ref-higgins2004controlling">JPT Higgins and Thompson 2004</a>）</span>。</p>
<ol>
  <li>Meta回归中的数据点通常较少，因为只能使用纳入研究的汇总信息。</li>
  <li>Meta分析旨在全面概括所有可得证据，因此我们没有额外的数据可用来“检验”回归模型对新数据的预测表现。</li>
  <li>在Meta回归中，我们必须考虑效应量可能存在的异质性。设想有两项研究，它们的效应量不同，置信区间也不重叠。此时，只要某个变量在两项研究中的取值不同，就可能成为解释效应量差异的候选因素。然而，这些解释大多很可能只是反映了虚假关联。</li>
  <li>在Meta回归中，尤其是在多元Meta回归中，研究者很容易随意“试探”各种预测变量。为了解释数据中的异质性，我们可以检验许多Meta回归模型，不断增加或删除预测变量。这种做法很有诱惑力，在实践中也很常见，因为Meta分析研究者希望解释效应量为何不同<span class="citation">（<a href="https://doing-meta.guide/references#ref-higgins2002statistical">J. Higgins et al. 2002</a>）</span>。然而，研究表明，这种做法会大幅增加得出虚假结果的风险。我们可以不断修改模型，直到找到一个具有统计学显著性的模型。这样的模型很可能已经过拟合，主要拟合的是统计噪声。</li>
</ol>
<p>为避免构建Meta回归模型时假阳性率过高，研究者提出了以下建议。</p>
<ul>
  <li>尽量减少所考察的预测变量数量。在多元Meta回归中，这体现为<strong>简约性</strong>（parsimony）原则。评估Meta回归模型的拟合时，应优先选择用<strong>较少</strong>的预测变量就能获得<strong>良好</strong>拟合的模型。Akaike信息准则和贝叶斯信息准则等指标可以帮助做出这类判断。后面的实操示例将展示如何解释这些指标。</li>
  <li>预测变量的选择应基于我们希望在Meta分析中回答的、预先界定且具有科学意义的问题。关键是要在分析计划（见第 <a href="https://doing-meta.guide/intro#analysis-plan">1.4.2</a> 节）中事先说明Meta回归模型将纳入哪些预测变量或预测变量组合。即使最终决定进行一项分析计划中未提及的Meta回归，也并非不可接受。不过，应当在Meta分析报告中如实说明，我们是在查看数据<strong>之后</strong>才决定拟合该模型的。</li>
  <li>当研究数量较少时（这种情况很常见），若要检验某个预测变量的作用是否具有统计学显著性，应使用Knapp-Hartung校正，以获得更稳健的估计。</li>

  <li>可以使用<strong>置换</strong>（permutation）评估模型在重抽样数据中的稳健性。后文将详细介绍该方法。</li>
</ul>

<h4 id="multi-collinearity"><span id="8322-多重共线性"></span><span id="sec-8322"></span><span class="section-number">8.3.2.2</span> 多重共线性<a class="anchor" href="#multi-collinearity" aria-label="链接到 8.3.2.2 多重共线性"><i class="fas fa-link" aria-hidden="true"></i></a></h4>
<p><strong>多重共线性</strong>（multi-collinearity）是指，利用回归模型中的某个预测变量，可以相当准确地预测模型中的一个或多个其他预测变量<span class="citation">（<a href="https://doing-meta.guide/references#ref-mansfiled1982detecting">Mansfield and Helms 1982</a>）</span>。这通常意味着模型中有两个或多个高度相关的自变量。</p>
<p>多重共线性的多数危害都与过拟合有关。高度共线性可能导致预测变量系数的估计值 \(\hat\beta\) 表现不稳定，数据稍有变动，估计值就可能大幅变化。它还会限制模型能够解释的方差大小，在本例中即 \(R^2_*\)。</p>
<p>多重共线性在Meta回归中很常见<span class="citation">（<a href="https://doing-meta.guide/references#ref-berlin1994advantages">Berlin and Antman 1994</a>）</span>。虽然多元回归可以处理程度较低的共线性，但仍应检查高度相关的预测变量，并在必要时加以控制。目前还没有统一的标准，能明确判定是否存在多重共线性。</p>
<p>一种粗略但通常有效的方法，是在拟合模型之前检查预测变量之间是否存在很高的相关性（即 \(r \geq\) 0.8）。随后可用两种方法减轻多重共线性。（1）删除其中一个信息几乎重复的预测变量。（2）尝试将这些预测变量合并为一个变量。</p>

<h4 id="model-fitting-approaches"><span id="8323-模型拟合方法"></span><span id="sec-8323"></span><span class="section-number">8.3.2.3</span> 模型拟合方法<a class="anchor" href="#model-fitting-approaches" aria-label="链接到 8.3.2.3 模型拟合方法"><i class="fas fa-link" aria-hidden="true"></i></a></h4>
<p>构建多元Meta回归模型时，可以采用不同方法选择和纳入预测变量。下面介绍最重要的几种方法及其优缺点。</p>
<ul>
  <li><strong>强制进入法</strong>（Forced entry）。强制进入法将所有相关预测变量同时纳入回归模型。对 <em>R</em> 中的大多数函数而言，这是默认设置。虽然通常推荐使用这种方法，但仍应依据理论事先确定要纳入哪些预测变量。</li>
  <li><strong>层次法</strong>（Hierarchical）。层次多元回归（hierarchical multiple regression）是指根据明确的科学依据，分步将预测变量纳入回归模型。首先，按照重要性顺序，只纳入既往研究中已发现与效应量差异相关的预测变量。随后再加入新的预测变量，探索这些变量能否解释已知预测变量尚未捕捉到的异质性。</li>

  <li><strong>逐步法</strong>（Step-wise）。逐步进入（step-wise entry）是指将变量或预测变量逐一加入模型。乍看之下，这与层次回归很相似，但二者存在关键区别。逐步回归根据<strong>统计准则</strong>选择预测变量。在称为<strong>前向选择</strong>（forward selection）的过程中，首先选用能解释数据中最多变异的变量作为预测变量。然后对剩余变量重复这一过程，每次选择能解释最多剩余变异的变量。另一种过程称为<strong>后向选择</strong>（backward selection），先将所有变量作为预测变量纳入模型，再依据预先设定的统计准则依次删除。大量文献不建议使用逐步法<span class="citation">（<a href="https://doing-meta.guide/references#ref-chatfield1995model">Chatfield 1995</a>，<a href="https://doing-meta.guide/references#ref-whittingham2006we">Whittingham et al. 2006</a>）</span>。回顾前面介绍的多元回归常见陷阱便可看出，这些方法很容易产生过拟合模型和虚假发现。尽管如此，逐步法在实践中仍被频繁使用，因此有必要了解这些方法。如果确实使用逐步法，建议主要将其用于探索性目的，并牢记该过程的局限。</li>

  <li><strong>多模型推断</strong>（Multi-model inference）。逐步法试图逐步构建一个能解释最多方差的“最佳”模型。多模型推断的做法不同，它对<strong>所有</strong>可能的预测变量组合分别建模。这意味着我们要建立多个不同的Meta回归模型，再逐一评估，从而全面考察各种预测变量组合及其表现。我们常常发现，许多不同的模型设定都能获得良好拟合。随后，可以汇总各预测变量在包含它的模型中的系数估计，以判断这些变量的总体重要性。</li>
</ul>

<h3 id="multiple-metareg-R"><span id="833-在-r-中进行多元元回归"></span><span id="sec-833"></span><span class="section-number">8.3.3</span> 在 <em>R</em> 中开展多元Meta回归<a class="anchor" href="#multiple-metareg-R" aria-label="链接到 8.3.3 在 R 中开展多元Meta回归"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>了解了上述内容，现在可以用 <em>R</em> 拟合第一个多元Meta回归模型了。接下来的示例中，我们将首次从 <strong>{meta}</strong> 包转向 <strong>{metafor}</strong> 包<span class="citation">（<a href="https://doing-meta.guide/references#ref-urviecht">Viechtbauer 2010</a>）</span>。这个R包为Meta分析提供了丰富的高级功能，还有出色的文档<sup id="fnref35"><a href="#fn35" role="doc-noteref" aria-label="脚注 35">35</a></sup>。开始之前，请确保已安装并加载 <strong>{metafor}</strong>。</p>
<div class="r-example">
{% highlight r %}
library(metafor)
{% endhighlight %}
</div>
<p>在实操示例中，我们将使用 <code>MVRegressionData</code> 数据集。这是一个为了演示而模拟的“玩具”数据集。</p>
<aside class="boxdmetar">
<p><strong>“MVRegressionData”数据集</strong></p>
<p><code>MVRegressionData</code> 数据集直接包含在 <strong>{dmetar}</strong> 包中。如果已安装并加载 <strong>{dmetar}</strong>，运行 <code>data(MVRegressionData)</code> 会自动将该数据集保存到 <em>R</em> 环境中，随后即可使用。如果尚未安装 <strong>{dmetar}</strong>，可以将该数据集以 <em>.rda</em> 文件的形式<a href="https://www.protectlab.org/meta-analysis-in-r/data/MVRegressionData.rda">下载</a>到本地，将其保存到工作目录，然后在RStudio窗口中单击该文件完成导入。</p>
</aside>
<p>我们先来看看数据框的结构。</p>
<div class="r-example">
{% highlight r %}
library(tidyverse)
library(dmetar)
data(MVRegressionData)

glimpse(MVRegressionData)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## Rows: 36
## Columns: 6
## $ yi         &lt;dbl&gt; 0.09437543, 0.09981923, 0.16931607, 0.17511107, 0.27301641,…
## $ sei        &lt;dbl&gt; 0.1959031, 0.1918510, 0.1193179, 0.1161592, 0.1646946, 0.17…
## $ reputation &lt;dbl&gt; -11, 0, -11, 4, -10, -9, -8, -8, -8, 0, -5, -5, -4, -4, -3,…
## $ quality    &lt;dbl&gt; 6, 9, 5, 9, 2, 10, 6, 3, 10, 3, 1, 5, 10, 2, 1, 2, 4, 1, 8,…
## $ pubyear    &lt;dbl&gt; -0.85475360, -0.75277184, -0.66048349, -0.56304843, -0.4308…
## $ continent  &lt;fct&gt; 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1,…</samp></pre>
</div>
<p>可以看到，数据集中有六个变量。<code>yi</code> 和 <code>sei</code> 列分别存储各项研究的效应量和标准误，与前面使用的 <code>TE</code> 和 <code>seTE</code> 列相对应。这些变量名沿用了 <strong>{metafor}</strong> 的标准记法。<code>yi</code> 表示希望在（Meta）回归中预测的观测效应量 \(y_i\)，<code>sei</code> 则表示 \(SE_i\)，即研究 \(i\) 的标准误。</p>
<p>其余四个变量是Meta回归使用的预测变量。首先是 <code>reputation</code>，即刊载该研究的期刊经均值中心化后的<strong>影响因子</strong>。影响因子量化期刊文章被引用的频率，我们将其作为期刊声誉的代理指标。</p>
<p>其余三个变量中，<code>quality</code> 表示研究质量，评分范围为 0 至 10 分。<code>pubyear</code> 表示经过中心化和标准化处理的发表年份。<code>continent</code> 表示研究开展所在的大洲。除 <code>continent</code> 外，这些变量均为连续变量。后者是分类变量，有欧洲（Europe）和北美洲（North America）两个水平。</p>

<h4 id="checking-for-multi-collinearity"><span id="8331-检查多重共线性"></span><span id="sec-8331"></span><span class="section-number">8.3.3.1</span> 检查多重共线性<a class="anchor" href="#checking-for-multi-collinearity" aria-label="链接到 8.3.3.1 检查多重共线性"><i class="fas fa-link" aria-hidden="true"></i></a></h4>
<p>如前所述，为确保Meta回归系数估计稳健，我们必须检查预测变量之间是否存在多重共线性。要快速查看这些变量之间是否高度相关，可以用以下方法计算所有连续变量的<strong>相关矩阵</strong>。这里使用的是 <code>cor</code> 函数。</p>
<div class="r-example">
{% highlight r %}
MVRegressionData[,c("reputation", "quality", "pubyear")] %>% cor()
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>##            reputation    quality    pubyear
## reputation  1.0000000  0.3015694  0.3346594
## quality     0.3015694  1.0000000 -0.1551123
## pubyear     0.3346594 -0.1551123  1.0000000</samp></pre>
</div>
<p><strong>{PerformanceAnalytics}</strong> 包<span class="citation">（<a href="https://doing-meta.guide/references#ref-perfanalytics">Peterson and Carl 2020</a>）</span> 提供了 <code>chart.Correlation</code> 函数，可以用来绘制相关矩阵图。请先安装 <code>PerformanceAnalytics</code> 包，然后运行以下代码。</p>
<div class="r-example">
{% highlight r %}
library(PerformanceAnalytics)

MVRegressionData[,c("reputation", "quality", "pubyear")] %>%
  chart.Correlation()
{% endhighlight %}
</div>
<figure><a href="/assets/reading-notes/dmar-note-08/unnamed-chunk-199-1.png"><img src="/assets/reading-notes/dmar-note-08/unnamed-chunk-199-1.png" width="960" height="960" style="width:min(100%,449px)" alt="期刊声誉、研究质量和发表年份的相关矩阵" loading="lazy"></a></figure>
<p>可以看到，这些变量之间确实存在相关性，但相关程度可能还不足以让我们排除其中某个变量。</p>

<h4 id="fitting-a-multiple-meta-regression-model"><span id="8332-拟合多元元回归模型"></span><span id="sec-8332"></span><span class="section-number">8.3.3.2</span> 拟合多元Meta回归模型<a class="anchor" href="#fitting-a-multiple-meta-regression-model" aria-label="链接到 8.3.3.2 拟合多元Meta回归模型"><i class="fas fa-link" aria-hidden="true"></i></a></h4>
<p>现在，我们可以用 <strong>{metafor}</strong> 拟合第一个Meta回归模型了。前面我们想探究的是，较高的期刊声誉能否预测更大的效应量，还是说这种表面上的关联仅仅源于高声誉期刊发表的研究质量更高。</p>
<p>假设我们已经从既往研究等途径充分了解到，研究质量能够预测其效应量。在这种情况下，采用层次回归就很合理。我们先纳入已知的预测变量 <code>quality</code>，再检验 <code>reputation</code> 能否在此基础上进一步解释异质性。如果确实如此，就可以说，即使<strong>控制</strong>了高声誉期刊发表的研究通常质量更高这一因素，期刊声誉仍与更大的效应相关。</p>
<p>为此，我们使用 <code>rma</code> 函数。这是 <strong>{metafor}</strong> 包中用于开展随机效应Meta分析的函数。加入调节变量后，模型就扩展为混合效应Meta回归模型。<code>rma</code> 函数可以接受大量参数，运行 <code>?rma</code> 即可在 <em>R</em> 控制台中查看。不过，通常只需要指定其中的几个参数。</p>
<ul>
  <li><strong><code>yi</code></strong>。数据框中存储每项研究效应量的列。</li>
  <li><strong><code>sei</code></strong>。数据框中存储每项研究效应量标准误的列。</li>
  <li><strong><code>data</code></strong>。包含全部Meta分析数据的数据框名称。</li>
  <li><strong><code>method</code></strong>。要使用的 \(\tau^2\) 估计量。该参数可用的代码与 <strong>{meta}</strong> 中相同，例如 <code>"REML"</code> 表示限制性最大似然。建议使用 <code>"ML"</code>，以便后续比较不同的Meta回归模型。</li>
  <li><strong><code>mods</code></strong>。该参数用于定义Meta回归模型。首先用 <code>~</code>（波浪号）指定模型，然后加入希望纳入的预测变量，并用 <code>+</code> 分隔（如 <code>variable1 + variable2</code>）。两个变量之间的交互作用用星号表示（如 <code>variable1 * variable2</code>）。</li>
  <li><strong><code>test</code></strong>。用于检验回归系数的方法。可选择 <code>"z"</code>（默认值）和 <code>"knha"</code>（Knapp-Hartung法）。</li>
</ul>
<p>首先仅使用 <code>quality</code> 作为预测变量开展Meta回归。将结果保存到名为 <code>m.qual</code> 的对象中，然后查看输出。</p>
<div class="r-example">
{% highlight r %}
m.qual <- rma(yi = yi,
              sei = sei,
              data = MVRegressionData,
              method = "ML",
              mods = ~ quality,
              test = "knha")

m.qual
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## Mixed-Effects Model (k = 36; tau^2 estimator: ML)
##
## tau^2 (estimated amount of residual heterogeneity):     0.066 (SE = 0.023)
## tau (square root of estimated tau^2 value):             0.2583
## I^2 (residual heterogeneity / unaccounted variability): 60.04%
## H^2 (unaccounted variability / sampling variability):   2.50
## R^2 (amount of heterogeneity accounted for):            7.37%
##
## Test for Residual Heterogeneity:
## QE(df = 34) = 88.6130, p-val &lt; .0001
##
## Test of Moderators (coefficient 2):
## F(df1 = 1, df2 = 34) = 3.5330, p-val = 0.0688
##
## Model Results:
##
##          estimate      se    tval    pval    ci.lb   ci.ub
## intrcpt    0.3429  0.1354  2.5318  0.0161   0.0677  0.6181  *
## quality    0.0356  0.0189  1.8796  0.0688  -0.0029  0.0740  .
##
## ---
## Signif. codes:  0 ‘***’ 0.001 ‘**’ 0.01 ‘*’ 0.05 ‘.’ 0.1 ‘ ’ 1</samp></pre>
</div>
<p>在输出中，预测变量 <code>quality</code> 的结果列在 <code>Model Results</code> 下。回归权重未达到统计学显著性（\(p=\) 0.069），但在趋势水平上显著（\(p&lt;\) 0.1）。总体而言，模型解释了 \(R^2_*=\) 7.37% 的异质性。</p>
<p>接下来，我们看看加入预测变量 <code>reputation</code> 后会发生什么。将 <code>+ reputation</code> 添加到 <code>mods</code> 参数的公式中，这次把输出保存为 <code>m.qual.rep</code>。</p>
<div class="r-example">
{% highlight r %}
m.qual.rep <- rma(yi = yi,
                  sei = sei,
                  data = MVRegressionData,
                  method = "ML",
                  mods = ~ quality + reputation,
                  test = "knha")

m.qual.rep
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## Mixed-Effects Model (k = 36; tau^2 estimator: ML)
##
## tau^2 (estimated amount of residual heterogeneity):     0.0238 (SE = 0.01)
## tau (square root of estimated tau^2 value):             0.1543
## I^2 (residual heterogeneity / unaccounted variability): 34.62%
## H^2 (unaccounted variability / sampling variability):   1.53
## R^2 (amount of heterogeneity accounted for):            66.95%
##
## Test for Residual Heterogeneity:
## QE(df = 33) = 58.3042, p-val = 0.0042
##
## Test of Moderators (coefficients 2:3):
## F(df1 = 2, df2 = 33) = 12.2476, p-val = 0.0001
##
## Model Results:
##
##             estimate      se    tval    pval    ci.lb   ci.ub
## intrcpt       0.5005  0.1090  4.5927  &lt;.0001   0.2788  0.7222  ***
## quality       0.0110  0.0151  0.7312  0.4698  -0.0197  0.0417
## reputation    0.0343  0.0075  4.5435  &lt;.0001   0.0189  0.0496  ***
##
## ---
## Signif. codes:  0 ‘***’ 0.001 ‘**’ 0.01 ‘*’ 0.05 ‘.’ 0.1 ‘ ’ 1</samp></pre>
</div>
<p>此时，<code>Model Results</code> 部分新增一行，显示预测变量 <code>reputation</code> 的结果。模型估计的回归权重为 0.034，具有高度统计学显著性（\(p\) &lt; 0.001）。</p>
<p>还可以看到，Meta回归模型整体解释了相当一部分异质性，具体为 \(R^2_*\) = 66.95%。这意味着，即使控制研究质量，期刊声誉仍与更大的效应量相关。</p>
<p>第二个模型的拟合是否确实优于第一个模型？我们可以把两个模型传给 <code>anova</code> 函数来评估。需要注意，之所以能这样比较，是因为这两个混合效应模型都使用了最大似然（<code>"ML"</code>）拟合，未采用限制性最大似然（<code>"REML"</code>）。</p>
<div class="r-example">
{% highlight r %}
anova(m.qual, m.qual.rep)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>##         df   AIC   BIC  AICc logLik   LRT   pval    QE tau^2    R^2
## Full     4 19.86 26.19 21.15  -5.93              58.30  0.03
## Reduced  3 36.98 41.73 37.73 -15.49 19.11 &lt;.0001 88.61  0.06 48.32% </samp></pre>
</div>
<p>该函数执行模型检验，并提供若干统计量，用于评估 <code>m.qual.rep</code> 的拟合是否优于 <code>m.qual</code>。这里比较的是完整模型 <code>m.qual.rep</code> 和简化模型，前者同时包含 <code>quality</code> 和 <code>reputation</code>，后者仅包含 <code>quality</code>。</p>
<p><code>anova</code> 函数执行<strong>似然比检验</strong>（likelihood ratio test），结果显示在 <code>LRT</code> 列中。该检验高度显著（\(\chi^2_1=\) 19.11，\(p&lt;\) 0.001），说明完整模型的拟合确实更好。</p>
<p><code>AICc</code> 列报告了另一个重要统计量，即经过小样本校正的Akaike信息准则（AIC）。如前所述，AICc会对包含更多预测变量的复杂模型施加惩罚，以避免过拟合。</p>
<p>需要注意，AIC值越低，模型表现越好。输出显示，尽管完整模型包含更多参数，其AIC值（AICc = 21.15）仍优于简化模型（AICc = 37.73）。这些结果共同表明，多元回归模型确实与数据拟合良好。</p>

<h4 id="modeling-interactions"><span id="8333-建模交互作用"></span><span id="sec-8333"></span><span class="section-number">8.3.3.3</span> 对交互作用建模<a class="anchor" href="#modeling-interactions" aria-label="链接到 8.3.3.3 对交互作用建模"><i class="fas fa-link" aria-hidden="true"></i></a></h4>
<p>假设我们想对另外两个预测变量 <code>pubyear</code>（发表年份）和 <code>continent</code>（研究所在洲）之间的交互作用建模。我们假定，在欧洲和北美洲开展的研究中，发表年份与效应量之间的关系有所不同。要用 <code>rma</code> 函数在模型中体现这一假设，需要用 <code>*</code> 连接 <code>mods</code> 参数中的这两个预测变量。由于这次不打算用 <code>anova</code> 函数直接比较模型，我们采用 <code>"REML"</code>（限制性最大似然）来估计 \(\tau^2\)。</p>
<p>为便于解释结果，我们先给 <code>MVRegressionData</code> 中的 <code>continent</code> 变量添加因子标签，再拟合模型。</p>
<div class="r-example">
{% highlight r %}
# Add factor labels to 'continent'
# 0 = Europe
# 1 = North America
levels(MVRegressionData$continent) = c("Europe", "North America")

# Fit the meta-regression model
m.qual.rep.int <- rma(yi = yi,
                      sei = sei,
                      data = MVRegressionData,
                      method = "REML",
                      mods = ~ pubyear * continent,
                      test = "knha")

m.qual.rep.int
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## Mixed-Effects Model (k = 36; tau^2 estimator: REML)
##
## tau^2 (estimated amount of residual heterogeneity):     0 (SE = 0.01)
## tau (square root of estimated tau^2 value):             0
## I^2 (residual heterogeneity / unaccounted variability): 0.00%
## H^2 (unaccounted variability / sampling variability):   1.00
## R^2 (amount of heterogeneity accounted for):            100.00%
##
## Test for Residual Heterogeneity:
## QE(df = 32) = 24.8408, p-val = 0.8124
##
## Test of Moderators (coefficients 2:4):
## F(df1 = 3, df2 = 32) = 28.7778, p-val &lt; .0001
##
## Model Results:
##
##                       estimate    se  tval    pval  ci.lb ci.ub
## intrcpt                    0.38  0.04  9.24  &lt;.0001   0.30  0.47  ***
## pubyear                    0.16  0.08  2.01  0.0520  -0.00  0.33    .
## continentNorth America     0.39  0.06  6.05  &lt;.0001   0.26  0.53  ***
## pubyear:continent          0.63  0.12  4.97  &lt;.0001   0.37  0.89  ***
##    North America
## [...]</samp></pre>
</div>
<p>最后一行 <code>pubyear:continentNorth America</code> 给出了交互项的系数。请注意，<strong>{metafor}</strong> 会自动把交互项以及 <code>pubyear</code> 和 <code>continent</code> 这两个“普通”的低阶预测变量一并纳入模型。这也是拟合交互作用模型时的规范做法。</p>
<p>还要注意，<code>continent</code> 是一个因子，<code>rma</code> 因而将其识别为采用哑变量编码的预测变量，并以“Europe”（\(D_g\) = 0）为参照组，将“North America”与之比较。交互项的系数为正（0.63），且具有高度统计学显著性（\(p&lt;\) 0.001）。</p>
<p>在这组模拟数据中，近年来效应量有所增加，而且在北美洲开展的研究中，这一趋势更为明显。我们还可以看到，拟合的模型解释了全部异质性（\(R^2_*\) = 100%）。</p>
<p>这是因为本例使用的是为演示而模拟的数据。实际研究中，我们几乎不可能解释数据中的全部异质性。如果在真实数据中得到这样的结果，反而应当警惕模型可能出现了过拟合。</p>

<h4 id="permutation-test"><span id="8334-置换检验"></span><span id="sec-8334"></span><span class="section-number">8.3.3.4</span> 置换检验<a class="anchor" href="#permutation-test" aria-label="链接到 8.3.3.4 置换检验"><i class="fas fa-link" aria-hidden="true"></i></a></h4>
<p><strong>置换</strong>（permutation）是一种数学运算。我们从一个由数字或其他对象组成的集合中逐一取出元素，排成一个序列。如果这些数字原本已有一定顺序，置换就相当于重新排列，也就是<strong>打乱</strong>数据的顺序。</p>
<p>例如，假设集合 \(S\) 包含三个数字，即 \(S=\{1,2,3 \}\)。这个集合的一种可能置换是 \((2,1,3)\)，另一种是 \((3,2,1)\)。两种置换结果都包含原来的三个数字，只是排列顺序不同。</p>
<p>我们还可以利用置换进行<strong>置换检验</strong>（permutation test），这是一种重抽样方法。概括而言，重抽样方法从同一来源或同一数据生成过程中抽取略有不同的样本，用这些样本来验证统计模型的稳健性<span class="citation">（<a href="https://doing-meta.guide/references#ref-good2013permutation">Good 2013，第 3.1 节</a>）</span>。这样，我们就能更好地判断，模型系数究竟捕捉到了数据背后的真实规律，还是因为模型过拟合而将统计噪声误当成了规律。</p>
<p>使用置换检验时，我们无须另外留出一个“测试”数据集，来评估Meta回归模型对未见过的效应量的预测表现。基于这一点和其他一些原因，有研究建议用置换检验评估Meta回归模型的稳健性<span class="citation">（<a href="https://doing-meta.guide/references#ref-higgins2004controlling">JPT Higgins and Thompson 2004</a>）</span>。</p>
<p>这里不深入讨论如何对Meta回归模型进行置换检验。关键在于，先对原始数据集进行所有可能的置换，或从中随机选取大量置换，再根据各次置换得到的检验统计量重新计算模型的 \(p\) 值。</p>
<p>我们关心的是，在所有置换中，检验统计量<strong>大于或等于</strong>原始检验统计量的情况<strong>出现得有多频繁</strong>。例如，在 1000 个置换数据集中，如果有 50 个数据集的检验统计量大于或等于原始值，那么检验的 \(p\) 值就是 \(p\) = 0.05。</p>
<p>要对Meta回归模型进行置换检验，可以使用 <strong>{metafor}</strong> 内置的 <code>permutest</code> 函数。下面以前面拟合的 <code>m.qual.rep</code> 模型为例，重新计算检验结果。我们只需向 <code>permutest</code> 函数传入 <code>rma</code> 对象。请注意，置换检验的计算量很大，尤其是在数据集较大时，因此函数运行可能需要一些时间。</p>
<div class="r-example">
{% highlight r %}
permutest(m.qual.rep)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## Test of Moderators (coefficients 2:3):
## F(df1 = 2, df2 = 33) = 12.7844, p-val* = 0.0010
##
## Model Results:
##
##             estimate      se    tval   pval*    ci.lb   ci.ub
## intrcpt       0.4964  0.1096  4.5316  0.2240   0.2736  0.7193
## quality       0.0130  0.0152  0.8531  0.3640  -0.0179  0.0438
## reputation    0.0350  0.0076  4.5964  0.0010   0.0195  0.0505  ***
##
## ---
## Signif. codes:  0 ‘***’ 0.001 ‘**’ 0.01 ‘*’ 0.05 ‘.’ 0.1 ‘ ’ 1</samp></pre>
</div>
<p>我们再次看到熟悉的输出格式，其中列出了所有预测变量的结果。查看 <code>pval*</code> 列可以看到，期刊声誉（<code>reputation</code>）这个预测变量的 \(p\) 值从 \(p\) &lt; 0.001 变为 \(p_*\) = 0.001。结果仍具有高度统计学显著性，说明该预测变量的效应较为稳健。</p>
<p>有研究建议，每次报告Meta回归模型的结果之前都应进行这种置换检验<span class="citation">（<a href="https://doing-meta.guide/references#ref-higgins2004controlling">JPT Higgins and Thompson 2004</a>）</span>。</p>
<aside class="boximportant">
<p><strong>小型数据集中的置换检验</strong></p>
<p>请注意，当模型纳入的研究数 \(K\) 太少时，置换检验无法达到常用的统计学显著性阈值（即 \(p\) &lt; 0.05）。</p>
<p>对于Meta回归模型，只有当 \(K\) &gt; 4 时，用 <code>permutest</code> 进行的置换检验才有可能达到统计学显著性<span class="citation"><span class="citation">（<a href="https://doing-meta.guide/references#ref-viechtbauer2015comparison">Viechtbauer et al. 2015</a>）</span></span>。</p>
</aside>

<h4 id="multimodel-inference"><span id="8335-多模型推断"></span><span id="sec-8335"></span><span class="section-number">8.3.3.5</span> 多模型推断<a class="anchor" href="#multimodel-inference" aria-label="链接到 8.3.3.5 多模型推断"><i class="fas fa-link" aria-hidden="true"></i></a></h4>
<p>前面提到过，我们还可以尝试为所有可能的预测变量组合分别拟合模型，这一过程称为<strong>多模型推断</strong>（multi-model inference）。这样既能考察哪种预测变量组合拟合得最好，也能了解总体上哪些预测变量最重要。我们可以用 <code>multimodel.inference</code> 函数进行多模型推断<sup id="fnref36"><a href="#fn36" role="doc-noteref" aria-label="脚注 36">36</a></sup>。</p>
<aside class="boxdmetar">
<p><strong>“multimodel.inference”函数</strong></p>
<p><code>multimodel.inference</code> 函数包含在 <strong>{dmetar}</strong> 包中。在计算机上安装并加载 <strong>{dmetar}</strong> 后，即可使用该函数。如果<strong>尚未</strong>安装 <strong>{dmetar}</strong>，请按以下步骤操作。</p>
<ol>
  <li>在线查看该函数的<a href="https://raw.githubusercontent.com/MathiasHarrer/dmetar/master/R/mreg.multimodel.inference.R">源代码</a>。</li>
  <li>将完整的源代码复制并粘贴到控制台（RStudio 左下角的窗格），然后按下 Enter 键，让 <em>R</em> “学会”这个函数。</li>
  <li>确保已安装并加载 <strong>{metafor}</strong>、<strong>{ggplot2}</strong> 和 <strong>{MuMIn}</strong> 包。</li>
</ol>
</aside>
<p>使用该函数时，需要指定以下参数。</p>
<ul>
  <li><strong><code>TE</code></strong> 指每项研究的效应量。必须提供数据集中效应量所在列的列名，并用引号括起来，例如 <code>TE = "effectsize"</code>。</li>
  <li><strong><code>seTE</code></strong> 指效应量的标准误。必须提供数据集中标准误所在列的列名，同样用引号括起来，例如 <code>seTE = "se"</code>。</li>
  <li><strong><code>data</code></strong> 是一个包含效应量、标准误和Meta回归预测变量的数据框。</li>
  <li><strong><code>predictors</code></strong> 是由各预测变量名称组成的字符向量，用于指定多模型推断中要使用的预测变量。这些名称必须与传给 <code>data</code> 的数据框中的列名完全一致。</li>
  <li><strong><code>method</code></strong> 指定合并效应量时使用的Meta分析模型。<code>"FE"</code> 表示固定效应模型。采用随机效应模型时，有多种选项可供选择，例如 <code>"DL"</code>、<code>"SJ"</code>、<code>"ML"</code> 或 <code>"REML"</code>。如果使用 <code>"FE"</code>，<code>test</code> 参数会自动设为 <code>"z"</code>，因为 Knapp-Hartung法不适用于固定效应模型。默认值为 <code>"REML"</code>。</li>
  <li><strong><code>test</code></strong> 指定计算检验统计量和置信区间的方法。默认值为 <code>"knha"</code>，即使用 Knapp-Hartung校正。将该参数设为 <code>"z"</code>，即可进行常规的 Wald型检验。</li>
  <li><strong><code>eval.criterion</code></strong> 指定评价拟合模型的准则。可选值有 <code>"AICc"</code>（默认值，即经小样本校正的 Akaike 信息准则）、<code>"AIC"</code>（Akaike 信息准则）和 <code>"BIC"</code>（贝叶斯信息准则）。</li>
  <li><strong><code>interaction</code></strong> 设为 <code>FALSE</code>（默认值）时，不考虑预测变量之间的交互作用。设为 <code>TRUE</code> 时，则对所有交互作用建模。</li>
</ul>
<p>现在，我们使用 <code>MVRegressionData</code> 数据集中的所有预测变量进行多模型推断，但<strong>不纳入</strong>交互作用。请注意，运行 <code>multimodel.inference</code> 函数可能需要一些时间，尤其是在预测变量较多时。</p>
<div class="r-example">
{% highlight r %}
multimodel.inference(TE = "yi",
                     seTE = "sei",
                     data = MVRegressionData,
                     predictors = c("pubyear", "quality",
                                    "reputation", "continent"),
                     interaction = FALSE)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## Multimodel Inference: Final Results
## --------------------------
##  - Number of fitted models: 16
##  - Full formula: ~ pubyear + quality + reputation + continent
##  - Coefficient significance test: knha
##  - Interactions modeled: no
##  - Evaluation criterion: AICc
##
##
## Best 5 Models
## --------------------------
## [...]
##    (Intrc) cntnn  pubyr   qulty   rpttn df logLik AICc delta weight
## 12       +     + 0.3533         0.02160  5  2.981  6.0  0.00  0.536
## 16       +     + 0.4028 0.02210 0.01754  6  4.071  6.8  0.72  0.375
## 8        +     + 0.4948 0.03574          5  0.646 10.7  4.67  0.052
## 11       +       0.2957         0.02725  4 -1.750 12.8  6.75  0.018
## 15       +       0.3547 0.02666 0.02296  5 -0.395 12.8  6.75  0.018
## Models ranked by AICc(x)
##
##
## Multimodel Inference Coefficients
## --------------------------
##                          Estimate  Std. Error   z value  Pr(&gt;|z|)
## intrcpt                0.38614661 0.106983583 3.6094006 0.0003069
## continentNorth America 0.24743836 0.083113174 2.9771256 0.0029096
## pubyear                0.37816796 0.083045572 4.5537402 0.0000053
## reputation             0.01899347 0.007420427 2.5596198 0.0104787
## quality                0.01060060 0.014321158 0.7402055 0.4591753
##
##
## Predictor Importance
## --------------------------
##        model importance
## 1    pubyear  0.9988339
## 2  continent  0.9621839
## 3 reputation  0.9428750
## 4    quality  0.4432826</samp></pre>
</div>
<figure><a href="/assets/reading-notes/dmar-note-08/mmi-plot.png"><img src="/assets/reading-notes/dmar-note-08/mmi-plot.png" width="1152" height="384" style="width:min(100%,524px)" alt="多模型推断中各预测变量的模型平均重要性" loading="lazy"></a></figure>
<p>输出中包含大量信息，我们来逐步解读。</p>
<ul>
  <li><strong><code>Multimodel Inference: Final Results</code></strong> 这部分输出列出了所拟合模型的详细信息。可以看到，所有 \(2^4 = 16\) 个可能的模型都已拟合。该函数使用经校正的 AIC（<code>aicc</code>）比较模型。</li>
  <li><strong><code>Best 5 Models</code></strong> 这里列出了 AICc 最低的五个模型，按 AICc 从低到高排列。表中各列表示预测变量，各行表示模型。单元格中的数字（权重）或 <code>+</code> 号（用于分类预测变量）表示模型纳入了相应的预测变量或交互项。单元格留空则表示模型未纳入该预测变量。结果显示，<code>TE ~ 1 + continent + pubyear + reputation</code> 拟合得最好（AICc = 6.0），但其他几种预测变量组合的 AICc 与这个值十分接近，因而很难断言哪个模型才是“最佳”模型。不过，排名前五的模型都包含预测变量 <code>pubyear</code>，提示该变量可能特别重要。</li>
  <li><strong><code>Multimodel Inference Coefficients</code></strong> 这里列出了每个预测变量的系数，汇总了所有包含该变量的模型中的估计结果。<code>pubyear</code> 的系数估计值最大（\(\hat\beta\) = 0.378），进一步印证了前面的发现。将 <code>Std.Error</code> 中的值乘以 1.96，再从 <code>Estimate</code> 中的值减去或加上这一乘积，即可得到近似置信区间的下限和上限。</li>
  <li><strong>模型平均预测变量重要性图</strong>展示了各预测变量在所有模型中的平均重要性。我们再次看到，<code>pubyear</code> 是最重要的预测变量，其后依次为 <code>reputation</code>、<code>continent</code> 和 <code>quality</code>。</li>
</ul>
<aside class="boxinfo">
<p><strong>多模型推断的局限</strong></p>
<p>这个例子说明，多模型推断有助于我们全面了解哪些变量对预测效应量的差异较为重要。</p>
<p>多模型推断虽然能避免逐步回归的一些问题，但仍应将其视为一种<strong>探索性</strong>方法。如果我们事先不了解所研究领域中预测变量与效应量之间的关系，就可以考虑使用这种方法。</p>
<p>如果决定根据多模型推断的结果构建Meta回归模型，务必在报告中明确说明这一点。这是因为模型依据样本的统计特征构建，缺乏<strong>先验</strong>假设作为建模依据。</p>
</aside>

<h2 id="questions-answers-7"><span id="84-问答"></span><span id="sec-84"></span><span class="section-number">8.4</span> 问题与答案<a class="anchor" href="#questions-answers-7" aria-label="链接到 8.4 问题与答案"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<aside class="boxinfo">
<p><strong>检验你的知识！</strong></p>
<ol>
  <li>原始研究中使用的常规回归分析与Meta回归有何区别？</li>

  <li>亚组分析与Meta回归密切相关。如何调整Meta回归公式，使其适用于亚组数据？</li>

  <li>Meta回归采用什么方法赋予各项研究不同的权重？</li>

  <li>与数据拟合良好的Meta回归模型具有哪些特征？可以用哪个指标来评估？</li>

  <li>用Meta回归方法进行亚组分析时，我们假定各亚组的 \(\tau^2\) 分别估计，还是共用同一个值？</li>

  <li>（多元）Meta回归有哪些局限与陷阱？</li>

  <li>请列举两种有助于提高（多元）Meta回归模型稳健性的方法，并说明原因。</li>
</ol>
<p><strong>这些问题的答案见本书末尾的<a href="https://bookdown.org/MathiasHarrer/Doing_Meta_Analysis_in_R/qanda.html#qanda8">附录 A</a>。</strong></p>
</aside>

<h2 id="summary-7"><span id="85-小结"></span><span id="sec-85"></span><span class="section-number">8.5</span> 小结<a class="anchor" href="#summary-7" aria-label="链接到 8.5 小结"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<ul>
  <li>Meta回归将常规回归方法应用于研究层面的数据。亚组分析可以视为Meta回归的一种特殊情形，模型使用分类预测变量，各亚组共用一个 \(\tau^2\) 估计值。</li>
  <li>Meta回归模型旨在<strong>解释</strong>数据中真实效应量之间的全部或部分差异，即研究间异质性方差 \(\tau^2\)。模型拟合良好时，真实效应偏离回归线的程度应小于它们最初偏离合并效应的程度。此时，未能解释的异质性，也就是残余异质性，就会较小。\(R^2_*\) 指标反映了这一点，它表示模型所解释的异质性方差占全部异质性方差的百分比。</li>
  <li><strong>多元Meta回归</strong>在同一个Meta回归模型中使用两个或更多预测变量。通过引入交互项，还可以检验一个变量的预测作用是否随另一个变量的取值而改变。</li>
  <li>（多元）Meta回归虽然用途广泛，却也<strong>并非</strong>毫无限制。多元Meta回归很容易导致模型<strong>过拟合</strong>，把随机噪声误当作真实关系来拟合。预测变量之间的多重共线性也可能影响模型的效度。</li>
  <li>有多种方法可以确保Meta回归模型的稳健性。例如，只拟合有<strong>预先确定</strong>的理论依据的模型，或进行置换检验。多模型推断可以作为一种探索性方法，帮助我们发现可能重要的预测变量，并据此提出有待未来研究检验的假设。</li>
</ul>

<h2 id="notes">脚注与原书引用<a class="anchor" href="#notes" aria-label="链接到脚注与原书引用"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<section class="chapter-notes" role="doc-endnotes" aria-label="原书脚注">
<ol start="34">
<li id="fn34">本例中的发表年份均为虚构，仅用于演示。 <a href="#fnref34" role="doc-backlink" aria-label="返回脚注 34 的引用处">↩</a></li>
<li id="fn35">实际上，<strong>{meta}</strong> 包的函数在开展Meta回归时，内部也会调用 <strong>{metafor}</strong> 包。 <a href="#fnref35" role="doc-backlink" aria-label="返回脚注 35 的引用处">↩</a></li>
<li id="fn36">如需进一步了解这个问题，可以参阅 Wolfgang Viechtbauer 为 <strong>{metafor}</strong> 编写的<a href="https://www.metafor-project.org/doku.php/tips:model_selection_with_glmulti_and_mumin">专题文档（vignette）</a>。 <a href="#fnref36" role="doc-backlink" aria-label="返回脚注 36 的引用处">↩</a></li>
</ol>
<p><a href="https://doing-meta.guide/citing-this-guide-1">原书推荐引用</a></p>
<p lang="en">Harrer, M., Cuijpers, P., Furukawa, T. A., &amp; Ebert, D. D. (2021). <em>Doing Meta-Analysis with R: A Hands-On Guide.</em> Boca Raton, FL and London: Chapman &amp; Hall/CRC Press. ISBN 978-0-367-61007-4.</p>
</section>
<footer class="page__meta">{% include page__taxonomy.html %}</footer>
</div>
