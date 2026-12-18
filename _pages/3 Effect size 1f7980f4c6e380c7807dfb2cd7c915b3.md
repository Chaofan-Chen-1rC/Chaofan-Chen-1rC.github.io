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
<link rel="stylesheet" href="/assets/reading-notes/dmar-note-05/annotations.css">
<article class="page dmar-page" id="effects" itemscope itemtype="http://schema.org/CreativeWork" lang="zh-CN">
<div class="page__inner-wrap">
<header class="dmar-text">
  <div>
    <h1 itemprop="headline">3 {{ page.title }}</h1>
    <p class="page__date"><strong><i aria-hidden="true" class="fa fa-fw fa-calendar"></i> Published:</strong> <time itemprop="datePublished" datetime="{{ page.date | date_to_xmlschema }}">{{ page.date | date: "%B %d, %Y" }}</time></p>
  </div>
  <svg viewBox="0 -9 244 105" role="img" aria-label="两条分布曲线的均值相距一个标准差">
    <path d="M2 90H242" stroke="currentColor" opacity=".35"/>
    <path id="density" d="M3 89.3C14 88.6 26 87.1 37 81.2S60 63.7 71 50.6S94 25 105 25S128 37.5 139 50.6S162 75.3 173 81.2S196 88.6 207 89.3" fill="currentColor" fill-opacity=".1" stroke="currentColor" stroke-width="2"/>
    <use href="#density" x="34" class="second"/>
    <path d="M105 21V90M139 21V90" stroke="currentColor" stroke-dasharray="3 3"/>
    <path d="M105 16H139M109 13L105 16L109 19M135 13L139 16L135 19" fill="none" stroke="currentColor"/>
    <text x="122" y="11" font-size="18" text-anchor="middle" fill="currentColor">1 SD</text>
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
<aside class="byline">
  <p><span>Author:</span> <u>Chaofan Chen</u></p>
  <p><span>Date:</span> <u>2025-05-28 ~ 05-30</u></p>
</aside>
<blockquote><p><mark class="learned"><strong>紫色部分是原本不懂但是现在懂了。</strong></mark></p></blockquote>
<aside class="yellow">
  <p lang="en">In meta-analyses, studies instead of individuals become the fundamental units of our analysis.</p>
  <p>独立的原始研究而不是受试者成为分析的基本单位，即合并定量研究的数据。</p>
</aside>

<h2 id="1-effect-size"><span id="1-效应量基础">1</span> 效应量基础<a class="anchor" href="#1-effect-size" aria-label="链接到效应量基础"><i class="fas fa-link" aria-hidden="true"></i></a><small lang="en">Effect size</small></h2>
<p>每项研究会提供一个（多个）效应量，我们的目的是计算每个研究的效应量，并在后续将它们合并，注意，效应量的选择会影响meta分析的结果和可解释性。</p>
<ul>
  <li>可比性：当单位不同时，使用SMD进行标准化</li>
  <li>可计算型：提供n，mean，sd</li>
  <li>可靠性：同可计算性（计算standard error）</li>
  <li>可解释性：选择合适的效应量，并解释</li>
</ul>

<h3 id="estimates"><span id="11-真实效应量与观测效应量">1.1</span> 真实效应量与观测效应量<a class="anchor" href="#estimates" aria-label="链接到真实效应量与观测效应量"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p><code><strong>true effect size</strong></code> ：</p>
\[
  \theta
\]
<p>更精确的来说，\(\theta_k\) 代表第 <code><strong>k</strong></code> 个研究的 <code><strong>true effect size</strong></code> ：</p>
\[
  \theta_k
\]
<p>但是，真实的效应量与我们在发表的研究结果中发现的观察到的效应量并不相同。<code>观察到的效应量</code>只是对真实效应量的估计。</p>
<p>通常使用 <code><strong>hat(^)</strong></code> to clarify that the entity we refer to is only an <code><strong>estimate</strong></code>. The observed effect size in study k</p>
<p><strong>our estimate of the true effect size, can therefore be written as：</strong></p>
\[
  \hat{\theta}_k
\]
<p>But why does \(\hat{\theta}_k\) differ from \(\theta_k\)? because of the <code><strong>Sampling error</strong></code>, which can be symbolized as：</p>
\[
  \epsilon_k
\]
<p>Well, Put simply, \(\hat{\theta}_k\) is, therefore, the same as：</p>
<div class="equation-key">\[
  \hat{\theta}_k=\theta_k+ \epsilon_k
\]</div>
<ul>
  <li>我们希望 <code><strong>observed effect size</strong></code> 越接近 <code><strong>true effect size</strong></code> 越好，而 <code><strong>observed effect size</strong></code> 就是 <code><strong>true effect size + epsilon k</strong></code>，所以epsilon k越接近0越好。</li>
  <li>在所有条件相同的情况下，我们可以假设，拥有<strong>较小的标准误（SE）</strong>的研究将提供对真实效应量<strong>更精确的估计</strong>。</li>
</ul>

<h3 id="sampling-error"><span id="12-抽样误差与权重">1.2</span> 抽样误差与权重<a class="anchor" href="#sampling-error" aria-label="链接到抽样误差与权重"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>所以！权重越大是因为：</p>
<ol>
  <li>标准误（SE）越小</li>
  <li>其他条件相同，样本量越大（标准误越小）</li>
</ol>
<p>想想抽样误差用什么：sd，se和方差</p>
<figure>
  <a href="/_pages/image.png"><img src="/_pages/image.png" width="1019" height="374" alt="方差、标准差和标准误之间的关系。方差为标准差的平方，均值的标准误为标准差除以样本量的平方根。"></a>
</figure>
<aside class="red">
  <p>Meta-analysis 考虑了对 \(\theta_k\) 估计的精确度，所以我们给<strong>拥有更高精确度</strong>（更小的 SE）的效应量的研究<strong>更大的权重</strong>，因为这些研究提供了对 \(\theta_k\) 更精确的估计 (<a href="https://bookdown.org/MathiasHarrer/Doing_Meta_Analysis_in_R/references.html#ref-hedges2014statistical">L. Hedges and Olkin 2014</a>) </p>
</aside>

<h3 id="standard-error"><span id="13-标准误se的计算">1.3</span> 标准误（SE）的计算<a class="anchor" href="#standard-error" aria-label="链接到标准误（SE）的计算"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<ul>
  <li>因为我们通常不知道整个群体的 <code><strong>True effect size</strong></code>（测量误差也可能影响我们的观测效应量，重复抽样得到的观测效应量会形成一个分布，<code><strong>SE</strong></code> 越小的研究说明其对于真实值的估计越精确），所以这一次的抽样误差 \(\epsilon_k\) 也不知道，然而，我们可以用统计理论来估计抽样误差的大小。使用 <code><strong>standard error</strong></code>，以均值为例，计算公式如下：
\[
  SE = \frac{SD}{\sqrt{n}}
\]
 </li>
  <li><strong>标准误</strong>定义为<strong>抽样分布的标准差</strong>。<mark class="learned"><strong>所以标准误的平方就抽样分布的方差</strong></mark></li>
</ul>
<p>所以我们提取下述指标即可计算SE：</p>
<ul>
  <li><code><strong>SD</strong></code></li>
  <li><em><code><strong>n</strong></code></em></li>
</ul>
<p><a href="https://www.notion.so/SD-1f9980f4c6e3801e88c2c715d72b6ac2?pvs=21">SD的计算</a></p>

<h3 id="standard-deviation"><span id="14-标准差sd的计算步骤">1.4</span> 标准差（SD）的计算步骤<a class="anchor" href="#standard-deviation" aria-label="链接到标准差（SD）的计算步骤"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<h4>1. 计算公式：</h4>
\[
  SD = \sqrt{\frac{1}{N} \sum_{i=1}^{N} (x_i - \mu)^2}
\]
<p>根据计算公式，先求出未知项 <em><code><strong>μ</strong></code></em>，计算公式：</p>
\[
  \mu = \frac{1}{N} \sum_{i=1}^{N} x_i
\]
<p>假设我们有这些数据： 2，4，6，8，10</p>
<ul>
  <li>加起来： \(2+4+6+8+10=30\)</li>
  <li>数据个数： \(N=5\)</li>
  <li>平均值（<em>μ</em>）为：\(\mu=\frac{30}{5}=6\)</li>
</ul>
<h4>2. 每个数据点与平均值的差异：\((x_i-\mu)\)</h4>
<ul>
  <li>接下来，我们需要看每个数据点和平均值之间的差异。对于每个数据点 \(x_i\)，计算它与平均值的差：</li>
  <li>例如，对于数据点 2，它和平均值 6之间的差是：\(2-6=-4\)</li>
  <li>对其他数据点也做同样的计算，得到每个数据点和平均值的差异。</li>
</ul>
<h4>3. 差异的平方 \((x_i-\mu)^2\)</h4>
<p>将每个差异值平方。这样做是为了避免负值影响结果（因为如果不平方，负差异和正差异会抵消掉）例如：</p>
<ul>
  <li>对于 \(2-6=-4\)，平方后得到 \((-4)^2=16\)。</li>
  <li>对于 \(4-6=-2\)，平方后得到 \((-2)^2=4\)。</li>
  <li>对于 \(6-6=0\)，平方后得到 \(0^2=0\)。</li>
  <li>对于 \(8-6=2\)，平方后得到 \(2^2=4\)。</li>
  <li>对于 \(10-6=4\)，平方后得到 \(4^2=16\)。</li>
</ul>
<h4 id="4-求平方差异的平均值">4. <strong>求平方差异的平均值</strong></h4>
<p>将所有平方差异加起来，然后除以数据的数量 N。这个值叫做方差（Variance）。例如：</p>
<ul>
  <li>平方差异：\(16,4,0,4,16\)</li>
  <li>加起来：\(16+4+0+4+16=40\)</li>
  <li>方差就是：8</li>
  <li>\(\frac{40}{5} = 8\)</li>
</ul>
<h4 id="5-取平方根">5. <strong>取平方根</strong></h4>
<p>最后一步是取这个方差的平方根，得到标准差：</p>
\[
  SD = \sqrt{8} \approx 2.83
\]
<h4 id="总结">总结：</h4>
<p>标准差的计算过程是：</p>
<ol>
  <li>计算所有数据的平均值（均值）。</li>
  <li>计算每个数据点与平均值的差。</li>
  <li>将每个差值取平方。</li>
  <li>计算所有平方差的平均值（方差）。</li>
  <li>取方差的平方根，得到标准差。</li>
</ol>
<p>计算样本方差时可以使用<code><strong>贝塞尔校正</strong></code></p>
<p><a href="https://www.notion.so/SE-1f8980f4c6e38092a27ad24d5e734dce?pvs=21">SE的计算</a></p>
<p>把我们之前的这组数据看作总体，假设从中有放回地随机抽样：</p>
<ol>
  <li>总体标准差（\(\sigma\)）≈ 2.83</li>
  <li>样本数量（n） 是：n=5</li>
  <li>计算标准误（SE）：</li>
</ol>
\[
  SE \approx \frac{2.83}{\sqrt{5}} \approx 1.266
\]

<h3 id="sample-size"><span id="15-样本量与标准误的关系">1.5</span> 样本量与标准误的关系<a class="anchor" href="#sample-size" aria-label="链接到样本量与标准误的关系"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>现在，我们在R中使用 <code><strong>rnorm</strong></code> 函数，在一个已知分布的群体中（normality distribution）指定均值、标准差和N，随机抽取样本：</p>
<ol>
  <li>notable, The <code>rnorm</code> function has a random component, so to make results reproducible, we have to set a <strong>seed</strong> first.</li>
</ol>
<div class="r-example">
{% highlight r %}
set.seed(123)
sample <- rnorm(n = 50, mean = 10, sd = 2)
mean(sample)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>&gt; mean(sample)
[1] 10.06881</samp></pre>
</div>
<p>我们可以看到， 非常的接近预定的均值（10）了，因为我们使用rnorm创建了一个 “perfect world”，均值10，标准差为2，8–12 是均值上下一个标准差的范围，抽样并不限于这个范围。当我们抽取50个观测值时，这次的平均值也已经非常接近真实值了。根据中心极限定理，在独立同分布、方差有限的条件下，样本量足够大时，样本均值的抽样分布近似正态分布。我们把抽样数量增加至500，\(\bar{x}\) 会更集中在 <code><strong>μ</strong></code> 附近，但不保证每次都更接近 \(\mu\)。</p>
<ul>
  <li>In formula, we can see that the standard error of the mean depends on the sample size of a study. When \(n\) becomes larger, the standard error becomes smaller, meaning that a study’s estimate of the true population mean becomes more precise.</li>
</ul>
\[
  SE = \frac{s}{\sqrt{n}}
\]
<ul>
  <li>To exemplify this relationship, we conducted another simulation. Again, we used the \(rnorm\) function, and assumed a true population mean of μ=10 and that \(\sigma\) = 2. But this time, we varied the sample size, from <em><strong>n=2 to n=500</strong></em>. For each simulation, we calculated both the mean, and the standard error using formula 3.2.</li>
</ul>
<figure>
  <a class="plots" href="/_pages/image-1.png" aria-label="查看样本量模拟图原图">
    <img src="/_pages/image-1.png" width="672" height="480" alt="样本量增加时，样本均值在 10 附近的波动变小">
    <img src="/_pages/image-1.png" width="672" height="480" alt="样本量增加时，均值的标准误逐渐减小">
  </a>
</figure>
<p>我们可以看到，随着样本量的增加：</p>
<ul>
  <li><code>平均值愈发收敛，接近真实均值10</code></li>
  <li><code>标准误越来越小</code></li>
</ul>
<p>所以在其他条件相同时，我们给样本量更大的研究更大的权重，因为观测效应量的标准误更小，对真实效应量的估计更精确。</p>
<aside class="orange">
  <ul>
    <li>在这个简化模型中，观察到的效应量和真实的效应量之间的差异是由于抽样误差导致的。</li>
    <li>加权分析，对于样本量更大和标准误更小的研究赋予更大的权重。</li>
  </ul>
</aside>

<h2 id="2-between-group-mean-difference"><span id="2-组间均值差-md">2</span> 组间均值差（MD）<a class="anchor" href="#2-between-group-mean-difference" aria-label="链接到组间均值差（MD）"><i class="fas fa-link" aria-hidden="true"></i></a><small lang="en">Between-Group Mean Difference</small></h2>
<aside class="red">
  <p>在实验（干预）类研究中，通常设置两组（或以上）进行比较，我们想知道组间的差异量，可以使用<strong>Mean Difference</strong></p>
</aside>

<h3 id="md"><span id="21-md的定义">2.1</span> MD 的定义<a class="anchor" href="#md" aria-label="链接到MD 的定义"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p><strong>The between-group mean difference</strong> \(MD_{\text{between}}\) <strong> is defined as：</strong></p>
<ul>
  <li>两个独立组之间原始的、未标准化的均值差异。当一项研究至少包含两个组时，可以计算组间平均差异，这通常是在对照试验（或其他类型的实验研究）中出现的情况。</li>
  <li>同一结局指标测量单位时使用 <code>MD</code>：In meta-analyses, <mark>mean differences can only be used when <strong>all </strong>the studies measured the outcome of interest on <strong>exactly </strong>the same scale</mark>. Weight, for example, is nearly always measured in kilograms in scientific research; and in diabetology, the HbA1c value is commonly used to measure the blood sugar.</li>
</ul>
<p><strong>均值差定义为第1组的均值减去第2组的均值：</strong></p>
\[
  MD_{\text{between}} = \bar{x}_1 - \bar{x}_2
\]
<p>假设两组总体方差相等。The \(SE_{MD_{\text{between}}}\) 可以通过以下公式求得：</p>
\[
  SE_{MD_{\text{between}}} = s_{\text{pooled}} \sqrt{ \frac{1}{n_1} + \frac{1}{n_2} }
\]
<figure>
  <a href="/_pages/image-2.png"><img src="/_pages/image-2.png" width="1195" height="150" alt="In the formula, n₁ represents the sample size in group 1, n₂ the sample size in group 2, and s pooled is the pooled standard deviation of both groups. Using the standard deviations of group 1 (s₁) and group 2 (s₂), the value of s pooled can be calculated as follows:"></a>
</figure>
\[
  s_{\text{pooled}} = \sqrt{ \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{(n_1 - 1) + (n_2 - 1)} }
\]

<h3 id="change-scores"><span id="22-前后测差值与差值标准差">2.2</span> 前后测差值与差值标准差<a class="anchor" href="#change-scores" aria-label="链接到前后测差值与差值标准差"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<ul>
  <li>但一般来说，考虑到基线的差异，可以取前后测的差值进行组间比较：</li>
</ul>
<p>前后测差值的计算方法：</p>
\[
  \bar{D}=\bar{X}_{\text{post}}-\bar{X}_{\text{pre}}
\]
<p>这很简单对吗，然后是差值的SD：</p>
<p>差值标准差不能简单地用两个 SD 相减，需要考虑它们之间的<strong>相关性（correlation）</strong>，计算公式为：</p>
<div class="wide-equation">
\[
  SD_D = \sqrt{SD_{\text{pre}}^2+SD_{\text{post}}^2-2r\,SD_{\text{pre}}\,SD_{\text{post}}}
\]
</div>
<ul>
  <li>这里假设 r=0.5</li>
  <li>或使用多个 r（如 0.3, 0.5, 0.7）做稳健性分析</li>
  <li>找到同时汇报前后测和差值的sd的原始研究计算r</li>
</ul>
<h4><strong>现在我们用R计算一下：</strong></h4>
<ol>
  <li>先模拟数据</li>
</ol>
<div class="r-example">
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
</div>
<ol start="2">
  <li>With this data at hand, we can proceed to the core part, in which we calculate the mean difference and its standard error using the formulae we showed before:</li>
</ol>
<div class="r-example">
{% highlight r %}
# Calculate the mean difference
MD <- mean(x1) - mean(x2)
MD
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>&gt; MD
[1] -4.421357</samp></pre>
</div>
<div class="r-example">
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
<pre class="output" aria-label="R 输出"><samp>&gt; se
[1] 0.8577262</samp></pre>
</div>

<h3 id="md-data"><span id="23-md所需数据">2.3</span> MD 所需数据<a class="anchor" href="#md-data" aria-label="链接到MD 所需数据"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>看起来很复杂对吗？但不需要过度担心，你只需要在数据中准备好下面几列：</p>
<ul>
  <li><code><strong>n.e</strong></code>. The number of observations in the intervention/experimental group.</li>
  <li><code><strong>mean.e</strong></code>. The mean of the intervention/experimental group.</li>
  <li><code><strong>sd.e</strong></code>. The standard deviation in the intervention/experimental group.</li>
  <li><code><strong>n.c</strong></code>. The number of observations in the control group.</li>
  <li><code><strong>mean.c</strong></code>. The mean of the control group.</li>
  <li><code><strong>sd.c</strong></code>. The standard deviation in the control group.</li>
</ul>

<h2 id="3-between-group-standardized-mean-difference"><span id="3-组间标准化均值差-smd">3</span> 组间标准化均值差（SMD）<a class="anchor" href="#3-between-group-standardized-mean-difference" aria-label="链接到组间标准化均值差（SMD）"><i class="fas fa-link" aria-hidden="true"></i></a><small lang="en">Between-Group Standardized Mean Difference</small></h2>
<ol>
  <li>计算 Cohen’s d</li>
  <li>校正为 Hedges’ g</li>
  <li>可以轻松的在meta和metafor内完成</li>
</ol>

<h3 id="smd"><span id="31-smd的定义与解释">3.1</span> SMD 的定义与解释<a class="anchor" href="#smd" aria-label="链接到SMD 的定义与解释"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>这里未校正的 <code><strong>SMD</strong></code> 也称为 <code><strong>Cohen’s d</strong></code>（校正后为 Hedges’ <code><strong>g</strong></code>）, 通过两组之间的均值差 dividing 合并后的标准差即 \(S_{\text{pooled}}\) 获得：</p>
\[
  SMD_{\text{between}} = \frac{\bar{x}_1 - \bar{x}_2} {S_{\text{pooled}}}
\]
<p><code><strong>SMD</strong></code>：This is a standard way to represent effect sizes in meta-analyses, making results more interpretable and comparable across studies. 即使研究间对同一结局指标使用不同的单位，SMD也可以将研究的效应量标准化，使得研究间可比和结果可解释。</p>
<aside>
  <p><strong>计算SMCID很重要：</strong></p>
  <p lang="en">for depression treatment, even effects as small as \(SMD_{\text{between}}\) = 0.24 can have a clinically important impact on the lives of patients (<a href="https://bookdown.org/MathiasHarrer/Doing_Meta_Analysis_in_R/references.html#ref-cuijpers2014threshold">Pim Cuijpers et al. 2014</a>).</p>
</aside>
<p>\(\lvert SMD_{\text{between}}\rvert = 1\) 表示两组均值相差一个合并标准差：</p>
<figure>
  <a href="/_pages/image-3.png" aria-label="查看标准化均值差示意图原图"><img src="/_pages/image-3.png" width="2544" height="1217" alt="两组具有相同的标准差，两条分布曲线的中心间距为一个合并标准差"></a>
</figure>
<p>标准化使评估平均差的大小变得容易得多。标准化平均差异通常使用Cohen（1988）的惯例来解释：</p>
<table aria-label="Cohen 对标准化均值差大小的解释">
  <tbody>
    <tr><td><code class="shaded"><strong>SMD ≈ 0.20:</strong></code></td><td>🟢 <strong>效应小</strong></td></tr>
    <tr><td><code><strong>SMD ≈ 0.50:</strong></code></td><td>🟡 <strong>效应中等</strong></td></tr>
    <tr><td><code><strong>SMD ≈ 0.80:</strong></code></td><td>🔴 <strong>效应大</strong></td></tr>
  </tbody>
</table>

<h3 id="smd-se"><span id="32-smd的标准误">3.2</span> SMD 的标准误<a class="anchor" href="#smd-se" aria-label="链接到SMD 的标准误"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>The <code><strong>SE</strong></code> of \(SMD_{\text{between}}\) can be calculated using this formula (<a href="https://bookdown.org/MathiasHarrer/Doing_Meta_Analysis_in_R/references.html#ref-borenstein2011introduction">Borenstein et al. 2011</a>)：</p>
\[
  SE_{SMD_{\text{between}}} = \sqrt{\frac{n_1+n_2}{n_1 n_2}+\frac{SMD_{\text{between}}^2}{2(n_1+n_2)}}
\]
<p>所以到这里我们已经知道如何计算 \(SMD_{\text{between}}\) 和 \(SE_{SMD_{\text{between}}}\) ，这样每个研究的标准化均值差和相应的标准误已知，当每个研究都计算出相应的 \(yi\) 和 \(vi\) 后，就可以进行效应量合并了。</p>

<h3 id="smd-example"><span id="33-smd手算与r结果">3.3</span> SMD 手算与 R 结果<a class="anchor" href="#smd-example" aria-label="链接到SMD 手算与 R 结果"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>是时候在<code>R</code>中试一试：</p>
<div class="r-example">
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
esc_mean_sd(grp1m = grp1m, grp2m = grp2m,
            grp1sd = grp1sd, grp2sd = grp2sd,
            grp1n = grp1n, grp2n = grp2n)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>Effect Size Calculation for Meta Analysis
##
##      Conversion: mean and sd to effect size d
##     Effect Size:  -1.0000
##  Standard Error:   0.1500
##            [...]</samp></pre>
</div>
<p><strong>让我理清楚计算的过程：</strong></p>
<h4>1. 我提供了原始数据：</h4>
<p><strong>（在真实世界中可能需要先计算单个组的前后测均值差，以及前测后测差值的相应标准差）</strong></p>
<table aria-label="手算 SMD 所用的两组原始数据">
  <thead><tr><th scope="col">组别</th><th scope="col">样本量 <i>n</i></th><th scope="col">平均值 <i>m</i></th><th scope="col">标准差 <i>sd</i></th></tr></thead>
  <tbody>
    <tr><th scope="row">组 1</th><td>100</td><td>50</td><td>10</td></tr>
    <tr><th scope="row">组 2</th><td>100</td><td>60</td><td>10</td></tr>
  </tbody>
</table>
<h4>2. 效应量的计算公式是：</h4>
\[
  SMD_{\text{between}} = \frac{\bar{x}_1 - \bar{x}_2} {SD_{\text{pooled}}}
\]
<p>由于 \(S_{\text{pooled}}\) 是未知的，所以先计算，\(S_{\text{pooled}}\) 的计算公式：</p>
\[
  s_{\text{pooled}} = \sqrt{ \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{(n_1 - 1) + (n_2 - 1)} }
\]
<p>带入真实数据：</p>
<div class="wide-equation">
\[
  \begin{aligned}
  s_{\text{pooled}} &= \sqrt{\frac{(100-1)10^2+(100-1)10^2}{(100-1)+(100-1)}} \\[5pt]
                    &= \sqrt{\frac{(100-1)\cdot10^2+(100-1)\cdot10^2}{99+99}} \\[5pt]
                    &= \sqrt{\frac{99\cdot100+99\cdot100}{198}} \\[5pt]
                    &= \sqrt{\frac{19800}{198}} \\[5pt]
                    &= \sqrt{100} = 10
  \end{aligned}
\]
</div>
<h4>3. 已知 \(S_{\text{pooled}}\) 后，<span class="step-label">计算 \(SMD_{\text{between}}\)：</span></h4>
\[
  \begin{aligned}
  SMD_{\text{between}} &= \frac{\bar{x}_1-\bar{x}_2}{s_{\text{pooled}}} \\[4pt]
                       &= \frac{50-60}{10} = -1.0
  \end{aligned}
\]
<h4>4. 计算 <code><strong>SE</strong></code> :</h4>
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
<h4>5. 构建 <code><strong>95%CI</strong></code>：</h4>
\[
  \begin{aligned}
  95\%\,\mathrm{CI} &= \hat{\theta}\pm1.96\cdot SE_{\text{SMD}_{\text{between}}} \\
                 &= -1.0\pm1.96\cdot0.15 \\
                 &= (-1.294,\,-0.706)
  \end{aligned}
\]
<p>所以我们得到了：</p>
<table aria-label="手算结果汇总">
  <tbody>
    <tr class="shaded"><th scope="row">合并标准差 \(S_{\text{pooled}}\)</th><td>10</td></tr>
    <tr><th scope="row">Cohen’s <i>d</i></th><td>−1.00</td></tr>
    <tr class="shaded"><th scope="row">标准误（SE）</th><td>0.15</td></tr>
    <tr><th scope="row">95% CI</th><td>(−1.29, −0.71)</td></tr>
  </tbody>
</table>
<p>手算结果和R的输出结果保持一致。</p>
<div class="r-example">
<pre class="output" aria-label="R 输出"><samp>Effect Size Calculation for Meta Analysis
##     Conversion: mean and sd to effect size d
##     Effect Size:  -1.0000
##     Standard Error:   0.1500
##     Lower CI:  -1.2940
##     Upper CI:  -0.7060
##     [...]</samp></pre>
</div>
<aside class="yellow">
  <p><mark class="warning"><strong>如何解释结果？</strong></mark></p>
  <p>注意所选的效应量是Lower is better 还是Higher is better，如果不统一会导致严重的错误出现。</p>
</aside>

<h3 id="smd-data"><span id="34-smd所需数据">3.4</span> SMD 所需数据<a class="anchor" href="#smd-data" aria-label="链接到SMD 所需数据"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>计算 \(SMD_{\text{between}}\) 和 \(SE_{SMD_{\text{between}}}\) 所需的数据准备和上述的 \(MD_{\text{between}}\) 和 \(SE_{MD_{\text{between}}}\)一致：</p>
<ul>
  <li><code><strong>n.e</strong></code>. The number of observations in the intervention/experimental group.</li>
  <li><code><strong>mean.e</strong></code>. The mean of the intervention/experimental group.</li>
  <li><code><strong>sd.e</strong></code>. The standard deviation in the intervention/experimental group.</li>
  <li><code><strong>n.c</strong></code>. The number of observations in the control group.</li>
  <li><code><strong>mean.c</strong></code>. The mean of the control group.</li>
  <li><code><strong>sd.c</strong></code>. The standard deviation in the control group.</li>
</ul>

<h2 id="effect-size-correction"><span id="4-效应量校正">4</span> 效应量校正<a class="anchor" href="#effect-size-correction" aria-label="链接到效应量校正"><i class="fas fa-link" aria-hidden="true"></i></a><small lang="en">Effect Size Correction</small></h2>
\[
  \hat{\theta}_k = \theta_k + {\epsilon_k}
\]
<p>前面我们提到了：在这个简化模型中，估计效应量和真实效应量的差异仅来源于<code><strong>sampling error</strong></code>，根据公式可得抽样误差越接近0，观测效应量越收敛于真实效应量。</p>
<ul>
  <li><strong>In this chapter, we will cover :</strong>
    <ol>
      <li><strong>three commonly used effect size correction procedures</strong>,</li>
      <li>and <strong>how we can implement them in </strong><em><strong>R</strong></em>.</li>
    </ol></li>
</ul>

<h3 id="hedges-g"><span id="41-小样本偏差与hedges-g">4.1</span> 小样本偏差与 Hedges’ g<a class="anchor" href="#hedges-g" aria-label="链接到小样本偏差与 Hedges’ g"><i class="fas fa-link" aria-hidden="true"></i></a><small lang="en">3.4.1 Small Sample Bias</small></h3>
<p>观测到小样本更可能观测到大效应量（特别是\(n \le 20\) ），这种小样本偏差意味着当研究的总样本量很小时，未校正的 SMD 系统地高估了真实效应量的大小。所以需要对小样本偏倚进行校正，也就是将<code><strong>SMD/Cohen’s d</strong></code> 校正为 <code><strong>Hedges’ g</strong></code> ，校正计算公式如下：</p>
\[
  \text{Hedges’ } g \approx \text{SMD} \times \left(1-\frac{3}{4N-9}\right)
\]
<p>注意这里的 \(N\)（代码里的 \(n\)）是total sample size</p>
<div class="r-example">
{% highlight r %}
SMD * (1 - 3 / (4 * n - 9) )
{% endhighlight %}
</div>
<div class="r-example">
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
<pre class="output" aria-label="R 输出"><samp>## [1] 0.4864865</samp></pre>
</div>

<h2 id="the-unit-of-analysis-problem"><span id="5-分析单位问题">5</span> 分析单位问题<a class="anchor" href="#the-unit-of-analysis-problem" aria-label="链接到分析单位问题"><i class="fas fa-link" aria-hidden="true"></i></a><small lang="en">The Unit-of-Analysis Problem</small></h2>
<ul>
  <li>It is not uncommon that a study contributes <strong>more than one effect size</strong> to our meta-analysis.
    <ol>
      <li>a study included more than two groups, or that</li>
      <li>a study measured an outcome using two or more instruments.</li>
      <li>多个时间点的重复测量</li>
    </ol></li>
  <li>if 多个处理共用一个对照：
    <p>（1）方差-协方差矩阵的构建（VCV）</p>
    <p>（2）使用稳健方差估计（RVE）模型也可以处理</p></li>
  <li>The best approach is to include data from all available instruments, and use meta-analytic models which can account for the fact that studies in our meta-analysis contribute more than one effect size. This can be achieved by <strong>“three-level” meta-analysis</strong> models, which we will examine in Chapter <a href="https://bookdown.org/MathiasHarrer/Doing_Meta_Analysis_in_R/multilevel-ma.html#multilevel-ma">10</a>.</li>
  <li><strong>What criteria does an effect size metric have to fulfill to be usable for meta-analyses?</strong><p>It needs to be comparable, computable, reliable and interpretable.</p></li>
</ul>

<h2 id="summary"><span id="6-小结">6</span> 小结<a class="anchor" href="#summary" aria-label="链接到小结"><i class="fas fa-link" aria-hidden="true"></i></a><small lang="en">Summary</small></h2>
<ol>
  <li>权重的确定：给予样本量大和SE小的研究大权重。</li>
  <li>效应量的计算：</li>
</ol>
<p><a href="https://www.notion.so/VCV-201980f4c6e38031afd5ed434265658f?pvs=21">多个处理共用一个对照（方差-协方差矩阵的构建 VCV）</a></p>
<footer class="page__meta">{% include page__taxonomy.html %}</footer>
</div>
</div>
</article>
<script type="module">
  /* Rouge emits the same token for R names, calls and named arguments. */
  for (const name of document.querySelectorAll('#effects .highlight .n')) {
    const next = name.nextElementSibling;
    if (next?.textContent === '(') name.classList.add('nf');
    if (next?.nextElementSibling?.textContent === '=') {
      name.classList.add('argument');
      next.nextElementSibling.classList.add('argument');
    }
  }

  for (const code of document.querySelectorAll('#effects .r-example pre code')) {
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'copy-code far fa-clipboard';
    copy.title = copy.ariaLabel = '复制 R 代码';
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(code.textContent);
        copy.classList.replace('fa-clipboard', 'fa-check-circle');
        setTimeout(() => copy.classList.replace('fa-check-circle', 'fa-clipboard'), 1500);
      } catch {
        window.getSelection().selectAllChildren(code);
      }
    });
    code.closest('.r-example').append(copy);
  }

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
  const alignHeading = () => {
    if (atHeading) requestAnimationFrame(() => linkedHeading()?.scrollIntoView());
  };
  window.addEventListener('resize', alignHeading);
  window.addEventListener('load', async () => {
    if (!location.hash) return;
    await window.MathJax?.startup?.promise;
    await document.fonts.ready;
    requestAnimationFrame(() => linkedHeading()?.scrollIntoView({behavior:'instant'}));
  });
</script>
<script defer src="/assets/reading-notes/dmar-note-01/welcome.js"></script>
</div>
