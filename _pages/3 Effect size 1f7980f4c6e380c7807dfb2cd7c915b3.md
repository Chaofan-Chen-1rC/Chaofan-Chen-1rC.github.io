---
title: "Effect Size"
date: 2025-05-28
permalink: /reading-notes/dmar-note-05/
tags:
  - meta-analysis
  - R
  - reading notes
  - doing-meta-analysis-in-r
layout: default
---

<div id="main" role="main" markdown="0">
{% include sidebar.html %}
<link rel="stylesheet" href="/assets/reading-notes/dmar-note-01/welcome.css">
<link rel="stylesheet" href="/assets/reading-notes/dmar-note-05/effect-size.css">
<article class="page dmar-page" id="effects" itemscope itemtype="http://schema.org/CreativeWork" lang="zh-CN">
<div class="page__inner-wrap">
<header class="dmar-text">
  <div>
    <h1 itemprop="headline">{{ page.title }}</h1>
    <p class="page__date"><strong><i aria-hidden="true" class="fa fa-fw fa-calendar"></i> Published:</strong> <time itemprop="datePublished" datetime="{{ page.date | date_to_xmlschema }}">{{ page.date | date: "%B %d, %Y" }}</time></p>
  </div>
  <svg viewBox="0 -9 244 105" role="img" aria-label="两条分布曲线的均值相距一个标准差">
    <path d="M2 90H242" stroke="currentColor" opacity=".35"/>
    <path id="density" d="M3 89.3C14 88.6 26 87.1 37 81.2S60 63.7 71 50.6S94 25 105 25S128 37.5 139 50.6S162 75.3 173 81.2S196 88.6 207 89.3" fill="currentColor" fill-opacity=".1" stroke="currentColor" stroke-width="2"/>
    <use href="#density" x="34" class="second"/>
    <path d="M105 21V90M139 21V90" stroke="currentColor" stroke-dasharray="3 3"/>
    <path d="M105 16H139M109 13L105 16L109 19M135 13L139 16L135 19" fill="none" stroke="currentColor"/>
    <text x="122" y="11" font-size="13" text-anchor="middle" fill="currentColor">1 SD</text>
  </svg>
</header>

<nav id="toc" aria-label="本页内容">
<details open>
<summary>本页内容</summary>
<ul id="markdown-toc">
<li><a class="nav-link" href="#1-effect-size" id="markdown-toc-1-效应量基础"><span>1</span>效应量基础</a>
<ul>
<li><a class="nav-link" href="#estimates" id="markdown-toc-11-真实效应量与观测效应量"><span>1.1</span>真实效应量与观测效应量</a></li>
<li><a class="nav-link" href="#sampling-error" id="markdown-toc-12-抽样误差与权重"><span>1.2</span>抽样误差与权重</a></li>
<li><a class="nav-link" href="#standard-error" id="markdown-toc-13-标准误se的计算"><span>1.3</span>标准误的计算</a></li>
<li><a class="nav-link" href="#standard-deviation" id="markdown-toc-14-标准差sd的计算步骤"><span>1.4</span>标准差的计算步骤</a></li>
<li><a class="nav-link" href="#sample-size" id="markdown-toc-15-样本量与标准误的关系"><span>1.5</span>样本量与标准误的关系</a></li>
</ul>
</li>
<li><a class="nav-link" href="#2-between-group-mean-difference" id="markdown-toc-2-组间均值差-md"><span>2</span>组间均值差（MD）</a>
<ul>
<li><a class="nav-link" href="#md" id="markdown-toc-21-md的定义"><span>2.1</span>MD 的定义</a></li>
<li><a class="nav-link" href="#change-scores" id="markdown-toc-22-前后测差值与差值标准差"><span>2.2</span>前后测差值与标准差</a></li>
<li><a class="nav-link" href="#md-data" id="markdown-toc-23-md所需数据"><span>2.3</span>MD 所需数据</a></li>
</ul>
</li>
<li><a class="nav-link" href="#3-between-group-standardized-mean-difference" id="markdown-toc-3-组间标准化均值差-smd"><span>3</span>组间标准化均值差（SMD）</a>
<ul>
<li><a class="nav-link" href="#smd" id="markdown-toc-31-smd的定义与解释"><span>3.1</span>SMD 的定义与解释</a></li>
<li><a class="nav-link" href="#smd-se" id="markdown-toc-32-smd的标准误"><span>3.2</span>SMD 的标准误</a></li>
<li><a class="nav-link" href="#smd-example" id="markdown-toc-33-smd手算与r结果"><span>3.3</span>SMD 手算与 R 结果</a></li>
<li><a class="nav-link" href="#smd-data" id="markdown-toc-34-smd所需数据"><span>3.4</span>SMD 所需数据</a></li>
</ul>
</li>
<li><a class="nav-link" href="#effect-size-correction" id="markdown-toc-4-效应量校正"><span>4</span>效应量校正</a>
<ul>
<li><a class="nav-link" href="#hedges-g" id="markdown-toc-41-小样本偏差与hedges-g"><span>4.1</span>小样本偏差与 Hedges’ g</a></li>
</ul>
</li>
<li><a class="nav-link" href="#the-unit-of-analysis-problem" id="markdown-toc-5-分析单位问题"><span>5</span>分析单位问题</a></li>
<li><a class="nav-link" href="#summary" id="markdown-toc-6-小结"><span>6</span>小结</a></li>
</ul>
</details>
</nav>

<div class="dmar-text" itemprop="text">
<blockquote>
  <p>Meta 分析以独立的原始研究为基本单位。</p>
  <p lang="en">In meta-analyses, studies instead of individuals become the fundamental units of our analysis.</p>
</blockquote>

<h2 id="1-effect-size"><span id="1-效应量基础">1</span> 效应量基础<a class="anchor" href="#1-effect-size" aria-label="链接到效应量基础"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>每项研究会提供一个或多个效应量。我们的目的是先计算每项研究的效应量，再将它们合并。效应量的选择会影响 Meta 分析的结果和可解释性。</p>
<dl>
  <dt>可比性</dt><dd>单位不同时，使用 SMD 进行标准化。</dd>
  <dt>可计算性</dt><dd>提供样本量、均值和标准差。</dd>
  <dt>可靠性</dt><dd>用这些数据计算标准误（SE）。</dd>
  <dt>可解释性</dt><dd>选择合适的效应量，并解释它的含义。</dd>
</dl>

<h3 id="estimates"><span id="11-真实效应量与观测效应量">1.1</span> 真实效应量与观测效应量<a class="anchor" href="#estimates" aria-label="链接到真实效应量与观测效应量"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>用 \(\theta\) 表示真实效应量（true effect size），\(\theta_k\) 表示第 \(k\) 项研究的真实效应量。</p>
<p>我们在发表的研究中看到的是<strong>观测效应量</strong>（observed effect size）。它只是对真实效应量的估计。我们通常在符号上加一个“帽子”（hat）来表示估计值，写作 \(\hat{\theta}_k\)。</p>
<p>为什么 \(\hat{\theta}_k\) 和 \(\theta_k\) 会不同？两者之间的差异来自<strong>抽样误差</strong>（sampling error），用 \(\epsilon_k\) 表示。</p>
<div class="equation-key">
  \[\hat{\theta}_k = \theta_k + \epsilon_k\]
  <p>观测效应量 = 真实效应量 + 抽样误差</p>
</div>
<p>我们希望 \(\hat{\theta}_k\) 尽可能接近 \(\theta_k\)，也就是希望 \(\epsilon_k\) 尽可能接近零。在其他条件相同的情况下，抽样误差越小，对真实效应量的估计就越精确。</p>

<h3 id="sampling-error"><span id="12-抽样误差与权重">1.2</span> 抽样误差与权重<a class="anchor" href="#sampling-error" aria-label="链接到抽样误差与权重"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>为什么有些研究的权重更大？可以从两个方面去想。</p>
<ol>
  <li>标准误越小，估计越精确。</li>
  <li>其他条件相同时，样本量越大，标准误越小。</li>
</ol>
<p>再看方差、标准差和均值标准误之间的关系。</p>
<dl class="notation">
  <dt>方差</dt><dd>\(\mathrm{Var} = \mathrm{SD}^2\)</dd>
  <dt>标准差</dt><dd>\(\mathrm{SD} = \sqrt{\mathrm{Var}}\)</dd>
  <dt>均值标准误</dt><dd>\(\mathrm{SE} = \mathrm{SD} / \sqrt{n}\)</dd>
</dl>
<aside>
  <p>Meta 分析考虑了对 \(\theta_k\) 估计的精确度。我们给估计<strong>更精确</strong>的研究<strong>更大的权重</strong>（<a href="https://bookdown.org/MathiasHarrer/Doing_Meta_Analysis_in_R/references.html#ref-hedges2014statistical">L. Hedges and Olkin 2014</a>）。</p>
</aside>

<h3 id="standard-error"><span id="13-标准误se的计算">1.3</span> 标准误（SE）的计算<a class="anchor" href="#standard-error" aria-label="链接到标准误（SE）的计算"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>我们通常不知道总体的真实效应量，也无法直接知道一次抽样的误差有多大。可以借助统计理论，用标准误（standard error）来衡量估计的精确度。以均值为例，提取标准差 \(SD\) 和样本量 \(n\) 即可计算均值的标准误。</p>
\[
  SE = \frac{SD}{\sqrt{n}}
\]
<p><strong>标准误是抽样分布的标准差</strong>，所以标准误的平方就是抽样分布的方差。</p>
<p><a href="https://www.notion.so/SD-1f9980f4c6e3801e88c2c715d72b6ac2?pvs=21">SD 的计算</a></p>

<h3 id="standard-deviation"><span id="14-标准差sd的计算步骤">1.4</span> 标准差（SD）的计算步骤<a class="anchor" href="#standard-deviation" aria-label="链接到标准差（SD）的计算步骤"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<h4>1. 计算平均值</h4>
<p>以 \(2,\,4,\,6,\,8,\,10\) 这五个数为例。按总体标准差公式计算，先求均值 \(\mu\)。</p>
\[
  SD = \sqrt{\frac{1}{N}\sum_{i=1}^{N}(x_i-\mu)^2}
\]
<p>这五个数的总和为 \(2+4+6+8+10=30\)，\(N=5\)。</p>
\[
  \mu = \frac{1}{N}\sum_{i=1}^{N}x_i = \frac{30}{5} = 6
\]
<h4>2. 计算每个数据点与平均值的差</h4>
<p>对每个数据点 \(x_i\)，计算它与平均值的差 \(x_i-\mu\)。例如，数据点 2 与平均值 6 之间的差是 \(2-6=-4\)。对其他数据点也做同样的计算。</p>
<h4>3. 将每个差值平方</h4>
<p>直接求和会让正负差值相互抵消。将差值平方，得到 \((x_i-\mu)^2\)。</p>
<table aria-label="各数据点的离均差与平方">
  <thead><tr><th scope="col">数据点 \(x_i\)</th><th scope="col">差值 \(x_i-\mu\)</th><th scope="col">平方 \((x_i-\mu)^2\)</th></tr></thead>
  <tbody>
    <tr><td>2</td><td>\(2-6=-4\)</td><td>\((-4)^2=16\)</td></tr>
    <tr><td>4</td><td>\(4-6=-2\)</td><td>\((-2)^2=4\)</td></tr>
    <tr><td>6</td><td>\(6-6=0\)</td><td>\(0^2=0\)</td></tr>
    <tr><td>8</td><td>\(8-6=2\)</td><td>\(2^2=4\)</td></tr>
    <tr><td>10</td><td>\(10-6=4\)</td><td>\(4^2=16\)</td></tr>
  </tbody>
</table>
<h4 id="4-求平方差异的平均值">4. 求平方差的平均值</h4>
<p>将所有平方差加起来，\(16+4+0+4+16=40\)。再除以数据个数 \(N\)，得到方差（variance）\(\frac{40}{5}=8\)。</p>
<h4 id="5-取平方根">5. 取平方根</h4>
<p>最后，对方差取平方根，得到标准差。</p>
\[
  SD = \sqrt{8} \approx 2.83
\]
<p id="总结"><strong>小结</strong>　先求均值，再求各点与均值的差，将差值平方后求平均，最后开平方。计算样本标准差时可以使用<strong>贝塞尔校正</strong>。</p>
<h4><a href="https://www.notion.so/SE-1f8980f4c6e38092a27ad24d5e734dce?pvs=21">SE 的计算</a></h4>
<p>沿用上面的例子，标准差约为 2.83，\(n=5\)。代入公式可得</p>
\[
  SE = \frac{2.83}{\sqrt{5}} \approx 1.266
\]

<h3 id="sample-size"><span id="15-样本量与标准误的关系">1.5</span> 样本量与标准误的关系<a class="anchor" href="#sample-size" aria-label="链接到样本量与标准误的关系"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>现在我们在 R 中使用 <code>rnorm</code> 函数，从一个已知均值和标准差的正态总体中随机抽样。</p>
<p lang="en">The <code>rnorm</code> function has a random component, so to make results reproducible, we have to set a <strong>seed</strong> first.</p>
{% highlight r %}
set.seed(123)
sample <- rnorm(n = 50, mean = 10, sd = 2)
mean(sample)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>[1] 10.06881</samp></pre>
<p>样本均值已经非常接近预设的总体均值 10 了。我们用 <code>rnorm</code> 创建了一个均值为 10、标准差为 2 的 “perfect world”，这次抽取了 50 个观测值。再把样本量增加至 500，看看样本均值 \(\bar{x}\) 围绕总体均值 \(\mu\) 的波动会怎样变化。</p>
<p lang="en">In the formula, we can see that the standard error of the mean depends on the sample size of a study. When \(n\) becomes larger, the standard error becomes smaller, meaning that a study’s estimate of the true population mean becomes more precise.</p>
\[
  SE = \frac{s}{\sqrt{n}}
\]
<p lang="en">To exemplify this relationship, we conducted another simulation. Again, we used the <code>rnorm</code> function, and assumed a true population mean of \(\mu = 10\) and that \(\sigma = 2\). But this time, we varied the sample size from \(n=2\) to \(n=500\). For each simulation, we calculated both the mean and the standard error using formula 3.2.</p>
<figure>
  <a class="plots" href="/_pages/image-1.png" aria-label="查看样本量模拟图原图">
    <img src="/_pages/image-1.png" width="672" height="480" alt="样本量增加时，样本均值在 10 附近的波动变小">
    <img src="/_pages/image-1.png" width="672" height="480" alt="样本量增加时，均值的标准误逐渐减小">
  </a>
  <figcaption>图 1　样本量从 2 增至 500 时，样本均值和标准误的变化。</figcaption>
</figure>
<p>我们可以看到，随着样本量的增加，样本均值愈发接近真实均值 10，标准误也越来越小。</p>
<aside>
  <ul>
    <li>观测效应量和真实效应量之间的差异来自抽样误差。</li>
    <li>加权分析中，样本量更大、标准误更小的研究通常获得更大的权重。</li>
  </ul>
</aside>

<h2 id="2-between-group-mean-difference"><span id="2-组间均值差-md">2</span> 组间均值差（MD）<a class="anchor" href="#2-between-group-mean-difference" aria-label="链接到组间均值差（MD）"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>在实验或干预类研究中，通常设置两组或以上进行比较。如果想知道组间差异有多大，可以使用<strong>组间均值差</strong>（between-group mean difference）。</p>

<h3 id="md"><span id="21-md的定义">2.1</span> MD 的定义<a class="anchor" href="#md" aria-label="链接到MD 的定义"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>\(MD_{\text{between}}\) 是两个独立组之间原始的、未标准化的均值差。它常用于对照试验或其他类型的实验研究。第 1 组的均值减去第 2 组的均值，就得到组间均值差。</p>
\[
  MD_{\text{between}} = \bar{x}_1 - \bar{x}_2
\]
<aside>
  <p>使用 MD 时，各研究需要用相同的量尺测量同一结局。</p>
  <p lang="en">In meta-analyses, mean differences can only be used when <strong>all</strong> the studies measured the outcome of interest on <strong>exactly</strong> the same scale. Weight, for example, is nearly always measured in kilograms in scientific research; and in diabetology, the HbA1c value is commonly used to measure the blood sugar.</p>
</aside>
<p>用合并标准差计算均值差的标准误 \(SE_{MD_{\text{between}}}\)，公式如下。</p>
\[
  SE_{MD_{\text{between}}} = s_{\text{pooled}}\sqrt{\frac{1}{n_1}+\frac{1}{n_2}}
\]
<p lang="en">In the formula, \(n_1\) represents the sample size in group 1, \(n_2\) the sample size in group 2, and \(s_{\text{pooled}}\) is the pooled standard deviation of both groups. Using the standard deviations of group 1 (\(s_1\)) and group 2 (\(s_2\)), the value of \(s_{\text{pooled}}\) can be calculated as follows.</p>
\[
  s_{\text{pooled}} = \sqrt{\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{(n_1-1)+(n_2-1)}}
\]

<h3 id="change-scores"><span id="22-前后测差值与差值标准差">2.2</span> 前后测差值与差值标准差<a class="anchor" href="#change-scores" aria-label="链接到前后测差值与差值标准差"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>考虑到基线差异，也可以取前后测的差值进行组间比较。每组的平均变化量用后测均值减去前测均值。</p>
\[
  \bar{D} = \bar{X}_{\text{post}} - \bar{X}_{\text{pre}}
\]
<p>然后是差值的 SD。差值标准差不能简单地用两个 SD 相减，需要考虑前后测之间的<strong>相关性</strong>（correlation）。</p>
<div class="wide-equation">
\[
  SD_{\bar{D}} = \sqrt{SD_{\text{pre}}^2+SD_{\text{post}}^2-2r\,SD_{\text{pre}}\,SD_{\text{post}}}
\]
</div>
<ul>
  <li>默认 \(r=0.5\)。</li>
  <li>或使用多个 \(r\) 值（如 0.3、0.5、0.7）做稳健性分析。</li>
  <li>找到同时汇报前测、后测和差值标准差的原始研究，计算 \(r\)。</li>
</ul>
<h4>用 R 计算组间均值差和标准误</h4>
<p><strong>第一步</strong>　先模拟数据。</p>
{% highlight r %}
# Generate two random variables with different population means
set.seed(123)
x1 <- rnorm(n = 20, mean = 10, sd = 3)
x2 <- rnorm(n = 20, mean = 15, sd = 3)

# Calculate values we need for the formulas
s1 <- sd(x1)
s2 <- sd(x2)
n1 <- 20
n2 <- 20
{% endhighlight %}
<p><strong>第二步</strong>　<span lang="en">With this data at hand, we can proceed to the core part, in which we calculate the mean difference and its standard error using the formulae we showed before.</span></p>
{% highlight r %}
# Calculate the mean difference
MD <- mean(x1) - mean(x2)
MD
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>[1] -4.421357</samp></pre>
{% highlight r %}
# Calculate s_pooled
s_pooled <- sqrt(
  (((n1-1)*s1^2) + ((n2-1)*s2^2))/
    ((n1-1)+(n2-1))
)

# Calculate the standard error
se <- s_pooled*sqrt((1/n1)+(1/n2))
se
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>[1] 0.8577262</samp></pre>

<h3 id="md-data"><span id="23-md所需数据">2.3</span> MD 所需数据<a class="anchor" href="#md-data" aria-label="链接到MD 所需数据"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>看起来很复杂对吗？但不需要过度担心，你只需要在数据中准备好下面几列。</p>
<table>
  <thead><tr><th scope="col">指标</th><th scope="col">实验组</th><th scope="col">对照组</th></tr></thead>
  <tbody>
    <tr><th scope="row">样本量</th><td><code>n.e</code></td><td><code>n.c</code></td></tr>
    <tr><th scope="row">均值</th><td><code>mean.e</code></td><td><code>mean.c</code></td></tr>
    <tr><th scope="row">标准差</th><td><code>sd.e</code></td><td><code>sd.c</code></td></tr>
  </tbody>
</table>

<h2 id="3-between-group-standardized-mean-difference"><span id="3-组间标准化均值差-smd">3</span> 组间标准化均值差（SMD）<a class="anchor" href="#3-between-group-standardized-mean-difference" aria-label="链接到组间标准化均值差（SMD）"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>计算组间标准化均值差（between-group standardized mean difference）时，先计算 Cohen’s <i>d</i>，再校正为 Hedges’ <i>g</i>。在 <code>meta</code> 和 <code>metafor</code> 中都可以完成这两步。</p>

<h3 id="smd"><span id="31-smd的定义与解释">3.1</span> SMD 的定义与解释<a class="anchor" href="#smd" aria-label="链接到SMD 的定义与解释"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>这里用的未校正 SMD 也称为 <strong>Cohen’s <i>d</i></strong>。用两组均值之差除以合并标准差 \(S_{\text{pooled}}\)，即可得到</p>
\[
  SMD_{\text{between}} = \frac{\bar{x}_1-\bar{x}_2}{S_{\text{pooled}}}
\]
<p lang="en">This is a standard way to represent effect sizes in meta-analyses, making results more interpretable and comparable across studies.</p>
<p>即使研究之间测量同一结局的单位不同，SMD 也可以将效应量标准化，使各项研究的结果更便于比较和解释。</p>
<aside>
  <p><strong>计算 SMCID 很重要</strong></p>
  <p lang="en">For depression treatment, even effects as small as \(SMD_{\text{between}}=0.24\) can have a clinically important impact on the lives of patients (<a href="https://bookdown.org/MathiasHarrer/Doing_Meta_Analysis_in_R/references.html#ref-cuijpers2014threshold">Pim Cuijpers et al. 2014</a>).</p>
</aside>
<figure>
  <a href="/_pages/image-3.png" aria-label="查看标准化均值差示意图原图"><img src="/_pages/image-3.png" width="2544" height="1217" alt="两组具有相同的标准差，两条分布曲线的中心间距为一个合并标准差"></a>
  <figcaption>图 2　\(SMD_{\text{between}}=1\) 表示两组均值相差一个合并标准差。</figcaption>
</figure>
<p>标准化使平均差的大小更容易评估。标准化均值差通常使用 Cohen（1988）的惯例来解释。</p>
<table aria-label="Cohen 对标准化均值差大小的解释">
  <thead><tr><th scope="col">SMD 的大小</th><th scope="col">效应大小</th></tr></thead>
  <tbody>
    <tr><td>≈ 0.20</td><td>小</td></tr>
    <tr><td>≈ 0.50</td><td>中等</td></tr>
    <tr><td>≈ 0.80</td><td>大</td></tr>
  </tbody>
</table>

<h3 id="smd-se"><span id="32-smd的标准误">3.2</span> SMD 的标准误<a class="anchor" href="#smd-se" aria-label="链接到SMD 的标准误"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p lang="en">The <strong>SE</strong> of \(SMD_{\text{between}}\) can be calculated using this formula (<a href="https://bookdown.org/MathiasHarrer/Doing_Meta_Analysis_in_R/references.html#ref-borenstein2011introduction">Borenstein et al. 2011</a>).</p>
\[
  SE_{SMD_{\text{between}}} = \sqrt{\frac{n_1+n_2}{n_1 n_2}+\frac{SMD_{\text{between}}^2}{2(n_1+n_2)}}
\]
<p>到这里，我们已经知道如何计算 \(SMD_{\text{between}}\) 和 \(SE_{SMD_{\text{between}}}\)。有了各项研究的标准化均值差和相应的标准误，计算出各自的 <code>yi</code> 和 <code>vi</code> 后，就可以进行效应量合并了。</p>

<h3 id="smd-example"><span id="33-smd手算与r结果">3.3</span> SMD 手算与 R 结果<a class="anchor" href="#smd-example" aria-label="链接到SMD 手算与 R 结果"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>是时候在 R 中试一试了。</p>
{% highlight r %}
# Load esc package
library(esc)

# Define the data we need to calculate SMD/d
# This is just some example data that we made up
grp1m <- 50   # mean of group 1
grp2m <- 60   # mean of group 2
grp1sd <- 10  # sd of group 1
grp2sd <- 10  # sd of group 2
grp1n <- 100  # n of group1
grp2n <- 100  # n of group2

# Calculate effect size
esc_mean_sd(
  grp1m = grp1m, grp2m = grp2m,
  grp1sd = grp1sd, grp2sd = grp2sd,
  grp1n = grp1n, grp2n = grp2n
)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>Effect Size Calculation for Meta Analysis
Conversion: mean and sd to effect size d
Effect Size:  -1.0000
Standard Error:   0.1500
[...]</samp></pre>
<h4>1. 整理两组原始数据</h4>
<p>让我理清楚计算的过程。这里提供了两组的原始数据。在实际研究中，可能需要先计算每组前后测的均值差，以及差值对应的标准差。</p>
<table aria-label="手算 SMD 所用的两组原始数据">
  <thead><tr><th scope="col">组别</th><th scope="col">样本量 <i>n</i></th><th scope="col">均值 <i>m</i></th><th scope="col">标准差 <i>sd</i></th></tr></thead>
  <tbody>
    <tr><th scope="row">组 1</th><td>100</td><td>50</td><td>10</td></tr>
    <tr><th scope="row">组 2</th><td>100</td><td>60</td><td>10</td></tr>
  </tbody>
</table>
<h4>2. 计算合并标准差</h4>
<p>根据效应量的计算公式，需要先求出未知的合并标准差。</p>
\[
  SMD_{\text{between}} = \frac{\bar{x}_1 - \bar{x}_2}{SD_{\text{pooled}}}
\]
\[
  s_{\text{pooled}} = \sqrt{\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{(n_1-1)+(n_2-1)}}
\]
<p>代入两组的数据，逐步化简。</p>
\[
  \begin{aligned}
  s_{\text{pooled}} &= \sqrt{\frac{(100-1)10^2+(100-1)10^2}{(100-1)+(100-1)}} \\[5pt]
                    &= \sqrt{\frac{99\cdot100+99\cdot100}{99+99}} \\[5pt]
                    &= \sqrt{\frac{19800}{198}} \\[5pt]
                    &= \sqrt{100} = 10
  \end{aligned}
\]
<h4>3. 计算标准化均值差</h4>
\[
  \begin{aligned}
  SMD_{\text{between}} &= \frac{\bar{x}_1-\bar{x}_2}{s_{\text{pooled}}} \\[4pt]
                       &= \frac{50-60}{10} = -1.0
  \end{aligned}
\]
<h4>4. 计算标准误</h4>
\[
  SE_{SMD_{\text{between}}} = \sqrt{\frac{n_1+n_2}{n_1 n_2}+\frac{SMD_{\text{between}}^2}{2(n_1+n_2)}}
\]
\[
  \begin{aligned}
  SE_{SMD_{\text{between}}} &= \sqrt{\frac{200}{100\cdot100}+\frac{1^2}{2\cdot200}} \\[5pt]
                            &= \sqrt{\frac{200}{10000}+\frac{1}{400}} \\[5pt]
                            &= \sqrt{0.02+0.0025} \\[3pt]
                            &= \sqrt{0.0225}=0.15
  \end{aligned}
\]
<h4>5. 构建 95% 置信区间</h4>
\[
  \begin{aligned}
  95\%\,\mathrm{CI} &= \hat{\theta}\pm1.96\cdot SE_{\text{SMD}_{\text{between}}} \\
                 &= -1.0\pm1.96\cdot0.15 \\
                 &= (-1.294,\,-0.706)
  \end{aligned}
\]
<table aria-label="手算结果汇总">
  <thead><tr><th scope="col">指标</th><th scope="col">手算结果</th></tr></thead>
  <tbody>
    <tr><td>合并标准差 \(S_{\text{pooled}}\)</td><td>10</td></tr>
    <tr><td>Cohen’s <i>d</i></td><td>−1.00</td></tr>
    <tr><td>标准误（SE）</td><td>0.15</td></tr>
    <tr><td>95% CI</td><td>(−1.29, −0.71)</td></tr>
  </tbody>
</table>
<p>手算结果和 R 的输出结果保持一致。</p>
<pre class="output" aria-label="R 输出"><samp>Effect Size Calculation for Meta Analysis
Conversion: mean and sd to effect size d
Effect Size:  -1.0000
Standard Error:   0.1500
Lower CI:  -1.2940
Upper CI:  -0.7060
[...]</samp></pre>
<aside>
  <p><strong>如何解释结果？</strong></p>
  <p>注意所选的效应量是越低越好（lower is better），还是越高越好（higher is better）。如果方向不统一，会导致严重的错误。</p>
</aside>

<h3 id="smd-data"><span id="34-smd所需数据">3.4</span> SMD 所需数据<a class="anchor" href="#smd-data" aria-label="链接到SMD 所需数据"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>计算 \(SMD_{\text{between}}\) 和 \(SE_{SMD_{\text{between}}}\) 所需的数据，与计算 \(MD_{\text{between}}\) 和 \(SE_{MD_{\text{between}}}\) 所需的数据一致。</p>
<table>
  <thead><tr><th scope="col">指标</th><th scope="col">实验组</th><th scope="col">对照组</th></tr></thead>
  <tbody>
    <tr><th scope="row">样本量</th><td><code>n.e</code></td><td><code>n.c</code></td></tr>
    <tr><th scope="row">均值</th><td><code>mean.e</code></td><td><code>mean.c</code></td></tr>
    <tr><th scope="row">标准差</th><td><code>sd.e</code></td><td><code>sd.c</code></td></tr>
  </tbody>
</table>

<h2 id="effect-size-correction"><span id="4-效应量校正">4</span> 效应量校正<a class="anchor" href="#effect-size-correction" aria-label="链接到效应量校正"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>前面我们提到了观测效应量、真实效应量和抽样误差（sampling error）之间的关系。</p>
\[
  \hat{\theta}_k = \theta_k + \epsilon_k
\]
<p>抽样误差越接近零，观测效应量就越接近真实效应量。</p>
<p lang="en">In this chapter, we will cover <strong>three commonly used effect size correction procedures</strong>, and how we can implement them in <i>R</i>.</p>

<h3 id="hedges-g"><span id="41-小样本偏差与hedges-g">4.1</span> 小样本偏差与 Hedges’ g<a class="anchor" href="#hedges-g" aria-label="链接到小样本偏差与 Hedges’ g"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>样本量小时更容易观测到较大的效应量（特别是 \(n \le 20\)）。这种小样本偏差（small sample bias）意味着当研究的总样本量很小时，SMD 会系统地高估真实效应量的大小。所以需要对小样本偏差进行校正，将 <strong>Cohen’s <i>d</i></strong> 校正为 <strong>Hedges’ <i>g</i></strong>。</p>
\[
  g = \text{SMD}\times\left(1-\frac{3}{4N-9}\right)
\]
<p>注意，公式中的 \(N\) 和代码中的 <code>n</code> 都是总样本量（total sample size）。</p>
{% highlight r %}
SMD * (1 - 3 / (4 * n - 9) )
{% endhighlight %}
{% highlight r %}
# Load esc package
library(esc)

# Define uncorrected SMD and sample size n
SMD <- 0.5
n <- 30

# Convert to Hedges g
g <- hedges_g(SMD, n)
g
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>[1] 0.4864865</samp></pre>

<h2 id="the-unit-of-analysis-problem"><span id="5-分析单位问题">5</span> 分析单位问题<a class="anchor" href="#the-unit-of-analysis-problem" aria-label="链接到分析单位问题"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p lang="en">It is not uncommon that a study contributes <strong>more than one effect size</strong> to our meta-analysis.</p>
<ol>
  <li><span lang="en">A study included more than two groups.</span></li>
  <li><span lang="en">A study measured an outcome using two or more instruments.</span></li>
  <li>一项研究在多个时间点重复测量。</li>
</ol>
<p>如果多个处理组共用一个对照组，可以考虑以下方法。</p>
<ul>
  <li>构建方差–协方差矩阵（VCV）。</li>
  <li>使用稳健方差估计（RVE）处理。</li>
</ul>
<p lang="en">The best approach is to include data from all available instruments, and use meta-analytic models which can account for the fact that studies in our meta-analysis contribute more than one effect size. This can be achieved by <strong>“three-level” meta-analysis</strong> models, which we will examine in <a href="https://bookdown.org/MathiasHarrer/Doing_Meta_Analysis_in_R/multilevel-ma.html#multilevel-ma">Chapter 10</a>.</p>

<h2 id="summary"><span id="6-小结">6</span> 小结<a class="anchor" href="#summary" aria-label="链接到小结"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p lang="en"><strong>What criteria does an effect size metric have to fulfill to be usable for meta-analyses?</strong></p>
<p lang="en">It needs to be comparable, computable, reliable and interpretable.</p>
<ol>
  <li><strong>权重的确定</strong>　给予样本量大、标准误小的研究更大的权重。</li>
  <li><strong>效应量的计算</strong>　<a href="#md">组间均值差（MD）</a>、<a href="#smd">组间标准化均值差（SMD）</a>与<a href="#hedges-g">小样本校正</a>。</li>
</ol>
<p><a href="https://www.notion.so/VCV-201980f4c6e38031afd5ed434265658f?pvs=21">多个处理共用一个对照（方差–协方差矩阵的构建 VCV）</a></p>
<footer class="page__meta">{% include page__taxonomy.html %}</footer>
</div>
</div>
</article>
<script type="module">
  const wideScreen = window.matchMedia('(min-width: 768px)');
  const contents = document.querySelector('#effects #toc details');
  contents.open = wideScreen.matches;
  wideScreen.addEventListener('change', event => contents.open = event.matches);

  /* Keep a linked heading in view on rotation until the reader scrolls away. */
  const linkedHeading = () => document.querySelector('#effects :target')?.closest('h2,h3,h4');
  let atHeading = false;
  window.addEventListener('scroll', () => {
    const heading = linkedHeading();
    atHeading = heading && Math.abs(heading.getBoundingClientRect().top - parseFloat(getComputedStyle(heading).scrollMarginTop)) < 20;
  }, {passive:true});
  window.addEventListener('resize', () => {
    if (atHeading) requestAnimationFrame(() => linkedHeading()?.scrollIntoView());
  });
</script>
<script defer src="/assets/reading-notes/dmar-note-01/welcome.js"></script>
</div>
