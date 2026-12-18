---
title: "“多水平”Meta分析"
chapter: 10
date: 2026-04-18
permalink: /reading-notes/dmar-note-10/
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
<summary id="本页内容">本页内容</summary>
<ul id="markdown-toc">
<li><a class="nav-link" href="#multilevel-nature"><span>10.1</span>Meta分析的多水平结构</a></li>
<li><a class="nav-link" href="#multilevel-R"><span>10.2</span>在 R 中拟合三水平Meta分析模型</a>
<ul>
<li><a class="nav-link" href="#model-fitting"><span>10.2.1</span>模型拟合</a></li>
<li><a class="nav-link" href="#distribution-of-variance-across-levels"><span>10.2.2</span>方差在各水平上的分布</a></li>
<li><a class="nav-link" href="#comparing-models"><span>10.2.3</span>模型比较</a></li>
</ul>
</li>
<li><a class="nav-link" href="#three-level-subgroup"><span>10.3</span>三水平模型中的亚组分析</a></li>
<li><a class="nav-link" href="#rve"><span>10.4</span>稳健方差估计</a>
<ul>
<li><a class="nav-link" href="#sandwich"><span>10.4.1</span>三明治型方差估计量</a></li>
<li><a class="nav-link" href="#fit-rve"><span>10.4.2</span>使用稳健方差估计拟合 CHE 模型</a></li>
</ul>
</li>
<li><a class="nav-link" href="#cwb"><span>10.5</span>聚类 wild 自助法</a></li>
<li><a class="nav-link" href="#questions-answers-9"><span>10.6</span>问题与答案</a></li>
<li><a class="nav-link" href="#summary-9"><span>10.7</span>小结</a></li>
<li><a class="nav-link" href="#notes">脚注与原书引用</a></li>
</ul>
</details>
</nav>

<div class="dmar-text" itemprop="text" markdown="0">
<blockquote id="sec-10"><p id="10-多层次meta-分析">本页为 Mathias Harrer、Pim Cuijpers、Toshi A. Furukawa 和 David D. Ebert 所著 <em>Doing Meta-Analysis with R</em> 第 10 章 <a href="https://doing-meta.guide/multilevel-ma" lang="en">“Multilevel” Meta-Analysis</a> 的非官方中文翻译。</p></blockquote>
<figure><a href="/assets/reading-notes/dmar-note-10/multilevel_felder.jpg"><img src="/assets/reading-notes/dmar-note-10/multilevel_felder.jpg" width="3342" height="1338" style="width:min(100%,749px)" alt="田野的航拍图"></a></figure>
<p>欢迎来到“高级方法”部分。在本指南的上一部分，我们深入讨论了若干主题。在我们看来，这些主题与几乎每一项Meta分析都密切相关。有了这些基础，我们现在可以继续学习一些更高级的方法。</p>
<p>接下来介绍的方法，有的数学基础更为复杂，有的在 <em>R</em> 中实现起来更为困难，所以我们把它们称为“高级”方法。不过，只要你已经认真学完前面几章，就完全有能力理解并应用接下来要介绍的内容。其中许多主题都值得单独写成一本书，这里只能做个简要介绍。因此，我们也会在适当的地方提供一些文献，供你进一步阅读。</p>
<p>这一部分的第一章讨论的是“多水平”Meta分析。你也许会好奇，为什么要给“多水平”加上引号？把一项研究称为“多水平”Meta分析，似乎暗示着它与“标准”Meta分析相比有什么特别之处。</p>
<p>其实并非如此。任何Meta分析模型在合并研究结果时，都预设数据具有多水平结构<span class="citation">（<a href="https://doing-meta.guide/references#ref-pastor2018multilevel">Pastor and Lazowski 2018</a>）</span>。在前面几章中，我们已经在不知不觉间多次拟合过多水平Meta分析模型。</p>
<p>人们谈到多水平Meta分析时，通常指的是<strong>三水平Meta分析模型</strong>。这类模型确实与我们已经熟悉的固定效应模型和随机效应模型略有不同。因此，本章首先会说明为什么Meta分析本身就意味着数据具有多水平结构，以及如何把传统的Meta分析扩展为三水平模型。和以往一样，我们也会通过一个实操示例，看看如何在 <em>R</em> 中拟合这类模型。</p>

<h2 id="multilevel-nature"><span id="101-meta-分析的多层次本质"></span><span id="sec-101"></span><span class="section-number">10.1</span> Meta分析的多水平结构<a class="anchor" href="#multilevel-nature" aria-label="链接到 10.1 Meta分析的多水平结构"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>要理解为什么Meta分析本身就涉及多个水平，我们先回顾一下第 <a href="https://doing-meta.guide/pooling-es#rem">4.1.2</a> 节讨论过的随机效应模型公式。</p>
<div class="formula" id="eq:mlm1">\begin{equation}
\hat\theta_k = \mu + \epsilon_k + \zeta_k
\tag{10.1}
\end{equation}</div>
<p>我们已经讨论过，在随机效应模型中引入 \(\epsilon_k\) 和 \(\zeta_k\) 两项，是因为我们假定变异有两个来源。第一个来源是各项研究的抽样误差（\(\epsilon_k\)），它使效应量估计值偏离真实效应量 \(\theta_k\)。</p>
<p>第二项 \(\zeta_k\) 表示研究间异质性。之所以存在这种异质性，是因为研究 \(k\) 的真实效应量只是更高层次的<strong>真实效应量分布</strong>中的一个取值。该研究的真实效应量 \(\theta_k\) 就是从这个分布中抽取的。因此，在随机效应模型中，我们的目标是估计真实效应量分布的均值，记为 \(\mu\)。</p>
<p>两个误差项 \(\epsilon_k\) 和 \(\zeta_k\) 分别对应Meta分析数据中的两个水平，即“参与者”层面（第 1 水平）和“研究”层面（第 2 水平）。下方的图 <a href="#fig:multilevel1">10.1</a> 展示了这一结构。</p>
<figure id="fig:multilevel1"><a href="/assets/reading-notes/dmar-note-10/multilevel-model_col_sep.png"><img src="/assets/reading-notes/dmar-note-10/multilevel-model_col_sep.png" width="2502" height="816" style="width:min(100%,749px)" alt="传统随机效应模型中的参与者层面与研究层面" loading="lazy"></a><figcaption>图 10.1　传统随机效应模型的多水平结构。</figcaption></figure>
<p>最低的一个水平（第 1 水平）是参与者（视研究领域而定，也可以是患者、标本等）。这些参与者隶属于更大的单位，也就是纳入Meta分析的各项研究。这些研究构成了第 2 水平。</p>
<p>开展Meta分析时，我们拿到的第 1 水平数据通常已经“合并”过了。例如，论文作者提供的往往是所研究样本的均值和标准差，而非原始数据。第 2 水平，也就是研究层面的合并，则需要在Meta分析中完成。传统上，我们把这类数据称为<strong>嵌套</strong>数据。换句话说，参与者“嵌套”在各项研究中。</p>
<p>再来看公式 <a href="#eq:mlm1">(10.1)</a> 所表示的随机效应模型。这个公式已经隐含了Meta分析数据的多水平结构。为了更直观地看出这一点，我们把它拆成两个公式，分别对应两个水平。结果如下。</p>
<p><strong>第 1 水平（参与者）模型</strong></p>
<div class="formula" id="eq:mlm2">\begin{equation}
\hat\theta_k = \theta_k + \epsilon_k
\tag{10.2}
\end{equation}</div>
<p><strong>第 2 水平（研究）模型</strong></p>
<div class="formula" id="eq:mlm3">\begin{equation}
\theta_k = \mu + \zeta_k
\tag{10.3}
\end{equation}</div>
<p>你可能已经注意到，我们可以把第二个方程中 \(\theta_k\) 的表达式代入第一个方程。这样得到的公式与前面的随机效应模型公式完全相同。固定效应模型也可以写成这种形式，只需把 \(\zeta_k\) 设为零。可见，常规的Meta分析模型本身就具有多水平结构，因为我们假定数据中的参与者嵌套在研究之内。</p>
<p>由此可见，Meta分析天然具有多水平结构。为了更好地刻画生成数据的某些机制，我们还可以进一步扩展这一结构。这时就要用到<strong>三水平模型</strong><span class="citation">（<a href="https://doing-meta.guide/references#ref-cheung2014modeling">Cheung 2014</a>，<a href="https://doing-meta.guide/references#ref-assink2016fitting">Assink, Wibbelink, et al. 2016</a>）</span>。</p>
<p>在Meta分析中合并效应量时，统计独立性是一项核心假设。如果效应量之间存在依赖关系，也就是效应量彼此相关，就可能人为地降低异质性，从而导致假阳性结果。这类问题称为<strong>分析单位错误</strong>，我们之前已经讨论过（见第 <a href="https://doing-meta.guide/effects#unit-of-analysis">3.5.2</a> 节）。效应量之间的依赖关系可能有不同的来源<span class="citation">（<a href="https://doing-meta.guide/references#ref-cheung2014modeling">Cheung 2014</a>）</span>。</p>
<ul>
  <li><strong>原始研究的作者引入的依赖关系</strong>。例如，研究者可能在多个地点收集数据，将多种干预分别与同一个对照组进行比较，或者使用不同的问卷测量同一结局。在这些情况下，我们都可以认为研究报告的数据之间存在某种依赖关系。</li>
  <li><strong>Meta分析者自身引入的依赖关系</strong>。举例来说，假设有一项Meta分析关注某种心理机制，纳入的研究来自世界上不同的文化区域（如东亚和西欧）。视所研究的心理机制而定，同一文化区域内各项研究的结果可能比不同文化区域之间的研究结果更为相似。</li>
</ul>
<p>我们可以在Meta分析模型中加入第 3 水平，以考虑这类依赖关系。例如，建模时可以把用不同问卷得到的效应量视为嵌套在研究之内，也可以把研究视为嵌套在不同的文化区域之内。这样就形成了一个三水平Meta分析模型，如下图所示。</p>
<figure><a href="/assets/reading-notes/dmar-note-10/multilevel-model2_col_sep.png"><img src="/assets/reading-notes/dmar-note-10/multilevel-model2_col_sep.png" width="2526" height="1192" style="width:min(100%,749px)" alt="效应量、簇和总体平均效应构成的三水平模型" loading="lazy"></a></figure>
<p>可以看到，三水平模型中的合并分为三步。首先，研究者在各自的原始研究中“合并”各位参与者的结果，并报告汇总后的效应量。接下来，在第 2 水平上，这些效应量分别嵌套在若干个<strong>簇</strong>中，簇用 \(\kappa\) 表示。每个簇可以是单项研究（多个效应量嵌套在同一项研究中），也可以是由多项研究组成的亚组（多项研究嵌套在同一亚组中，每项研究只贡献一个效应量）。</p>
<p>最后，将各簇汇总后的效应合并起来，就得到总体真实效应量 \(\mu\)。从概念上看，这个平均效应与固定效应模型或随机效应模型中的合并真实效应 \(\mu\) 非常接近。不同之处在于，这里用来估计平均效应的模型明确考虑了数据中效应量之间的依赖关系。</p>
<p>我们可以沿用前面按水平列式的记法，写出三水平模型的公式。最大的变化是，现在需要把原来的两个方程扩展为三个。</p>
<p><strong>第 1 水平模型</strong></p>
<div class="formula" id="eq:mlm4">\begin{equation}
\hat\theta_{ij} = \theta_{ij} + \epsilon_{ij}
\tag{10.4}
\end{equation}</div>
<p><strong>第 2 水平模型</strong></p>
<div class="formula" id="eq:mlm5">\begin{equation}
\theta_{ij} = \kappa_{j} + \zeta_{(2)ij}
\tag{10.5}
\end{equation}</div>
<p><strong>第 3 水平模型</strong></p>
<div class="formula" id="eq:mlm6">\begin{equation}
\kappa_{j} = \mu + \zeta_{(3)j}
\tag{10.6}
\end{equation}</div>
<p>其中，\(\hat\theta_{ij}\) 是真实效应量 \(\theta_{ij}\) 的估计值。下标 \(ij\) 可以读作“某个效应量 \(i\) 嵌套在簇 \(j\) 中”。参数 \(\kappa_{j}\) 表示簇 \(j\) 内的平均效应量，\(\mu\) 表示总体平均效应。和前面一样，我们可以把这三个公式合并起来，将模型写成一行。</p>
<div class="formula" id="eq:mlm7">\begin{equation}
\hat\theta_{ij} = \mu + \zeta_{(2)ij} + \zeta_{(3)j} + \epsilon_{ij}
\tag{10.7}
\end{equation}</div>
<p>可以看到，与随机效应模型相比，这个公式现在包含<strong>两个</strong>异质性项。第一项 \(\zeta_{(2)ij}\) 表示第 2 水平的<strong>簇内</strong>异质性，也就是说，簇 \(j\) 内的<strong>真实</strong>效应量服从均值为 \(\kappa_j\) 的分布。第二项 \(\zeta_{(3)j}\) 表示第 3 水平的<strong>簇间</strong>异质性。因此，拟合三水平Meta分析模型时，仅估计一个异质性方差参数 \(\tau^2\) 还不够。我们需要估计两个 \(\tau^2\) 值，一个对应第 2 水平，另一个对应第 3 水平。</p>
<p><strong>{metafor}</strong> 包特别适合拟合三水平Meta分析模型。它采用（限制性）最大似然法来拟合这类模型。此前我们主要使用 <strong>{meta}</strong> 包中的函数开展Meta分析，因为这个包涉及的技术细节较少，更适合初学者。不过，正如我们在第 <a href="https://doing-meta.guide/metareg#multiple-metareg-R">8.3.3</a> 节看到的那样，只要数据整理得当，<strong>{metafor}</strong> 包也很容易使用。下一节我们将具体介绍如何借助 <strong>{metafor}</strong> 包在 <em>R</em> 中拟合三水平模型<sup id="fnref50"><a href="#fn50" role="doc-noteref" aria-label="脚注 50">50</a></sup>。</p>

<h2 id="multilevel-R"><span id="102-在-r-中拟合三层-meta-分析模型"></span><span id="sec-102"></span><span class="section-number">10.2</span> 在 <em>R</em> 中拟合三水平Meta分析模型<a class="anchor" href="#multilevel-R" aria-label="链接到 10.2 在 R 中拟合三水平Meta分析模型"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>如前所述，我们需要用 <strong>{metafor}</strong> 包来拟合三水平Meta分析模型。因此，第一步是从 R 包库中加载它。</p>
<div class="r-example">
{% highlight r %}
library(metafor)
{% endhighlight %}
</div>
<p>在实操示例中，我们将使用 <code>Chernobyl</code> 数据集。这个数据集是参照一项真实的Meta分析编制的。该研究考察了<a href="https://www.britannica.com/event/Chernobyl-disaster">1986 年切尔诺贝利核反应堆灾难</a>造成的电离辐射（“核沉降”）与人类突变率之间的相关性<span class="citation">（<a href="https://doing-meta.guide/references#ref-moller2015strong">Møller and Mousseau 2015</a>）</span>。</p>
<aside class="boxdmetar">
<p><strong>“Chernobyl”数据集</strong></p>
<p><code>Chernobyl</code> 数据集是 <strong>{dmetar}</strong> 包的一部分。如果你已经安装并从 R 包库中加载了 <strong>{dmetar}</strong>，运行 <code>data(Chernobyl)</code> 就会自动把该数据集保存到当前 <em>R</em> 环境中，之后即可直接使用。</p>
<p>如果你尚未安装 <strong>{dmetar}</strong>，可以从<a href="https://www.protectlab.org/meta-analysis-in-r/data/Chernobyl.rda">网上</a>下载该数据集的 <em>.rda</em> 文件，将其保存到工作目录中，然后在 RStudio 窗口中单击该文件将其导入。</p>
</aside>
<div class="r-example">
{% highlight r %}
# Load data set from 'dmetar'
library(dmetar)
data("Chernobyl")
{% endhighlight %}
</div>
<p>为了查看数据的基本结构，我们可以使用 <code>head</code> 函数。它会打印出刚刚加载到全局环境中的数据框的前六行。</p>
<div class="r-example">
{% highlight r %}
head(Chernobyl)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>##                       author  cor   n    z se.z var.z radiation es.id
## 1 Aghajanyan &amp; Suskov (2009) 0.20  91 0.20 0.10  0.01       low  id_1
## 2 Aghajanyan &amp; Suskov (2009) 0.26  91 0.27 0.10  0.01       low  id_2
## 3 Aghajanyan &amp; Suskov (2009) 0.20  92 0.20 0.10  0.01       low  id_3
## 4 Aghajanyan &amp; Suskov (2009) 0.26  92 0.27 0.10  0.01       low  id_4
## 5     Alexanin et al. (2010) 0.93 559 1.67 0.04  0.00       low  id_5
## 6     Alexanin et al. (2010) 0.44 559 0.47 0.04  0.00       low  id_6</samp></pre>
</div>
<p>这个数据集包含八列。第一列 <code>author</code> 显示研究名称。<code>cor</code> 列给出辐射暴露与突变率之间未经转换的相关系数，<code>n</code> 表示样本量。<code>z</code>、<code>se.z</code> 和 <code>var.z</code> 三列分别给出经 Fisher's \(z\) 转换的相关系数（第 <a href="https://doing-meta.guide/effects#pearson-cors">3.2.3.1</a> 节）及其标准误和方差。<code>radiation</code> 列用作调节变量，按总体辐射暴露水平将效应量分为低暴露和高暴露两个亚组。<code>es.id</code> 列为每个效应量（即数据框中的每一行）提供一个唯一的 ID。</p>
<p>这个数据集的特别之处在于，<code>author</code> 列中有重复的条目。这是因为该Meta分析中的大多数研究都贡献了不止一个观测效应量。有些研究采用多种方法测量突变，或选取了不同类型的研究对象（例如受到辐射暴露的父母及其子代），这都会使同一项研究产生多个效应量。</p>
<p>从这种结构可以清楚地看出，数据集中的效应量并不相互独立。它们呈嵌套结构，即多个效应量嵌套在同一项研究之内。因此，为了恰当地刻画数据中的这些依赖关系，可以考虑拟合三水平Meta分析模型。</p>

<h3 id="model-fitting"><span id="1021-模型拟合"></span><span id="sec-1021"></span><span class="section-number">10.2.1</span> 模型拟合<a class="anchor" href="#model-fitting" aria-label="链接到 10.2.1 模型拟合"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>我们可以使用 <strong>{metafor}</strong> 包中的 <code>rma.mv</code> 函数拟合三水平Meta分析模型。下面列出这个函数最重要的几个参数及其设置方法。</p>
<ul>
  <li><strong><code>yi</code></strong>。数据集中存放已计算效应量的列名。在本例中，这一列是 <code>z</code>，因为经 Fisher's \(z\) 转换的相关系数比“未经转换”的相关系数具有更好的数学性质。</li>
  <li><strong><code>V</code></strong>。数据集中存放效应量<strong>方差</strong>的列名。在本例中，这一列是 <code>var.z</code>。也可以使用效应量标准误的<strong>平方</strong>，因为 \(SE_k^2 = v_k\)。</li>
  <li><strong><code>slab</code></strong>。数据集中存放研究标签的列名，作用类似于 <strong>{meta}</strong> 包中的 <code>studlab</code>。</li>
  <li><strong><code>data</code></strong>。数据集的名称。</li>
  <li><strong><code>test</code></strong>。用于检验回归系数的方法。可以选择 <code>"z"</code>（默认值）或 <code>"t"</code>（推荐使用，采用与 Knapp-Hartung 法类似的检验）。</li>
  <li><strong><code>method</code></strong>。用于估计模型参数的方法。可以选择 <code>"REML"</code>（推荐使用，限制性最大似然法）或 <code>"ML"</code>（最大似然法）。请注意，其他类型的研究间异质性估计量（如 Paule-Mandel 估计量）在这里并不适用。</li>
</ul>
<p>不过，最重要的参数是 <strong><code>random</code></strong>，它可能也是最难设置的一个参数。我们需要在这个参数中指定一个公式，用来定义（嵌套的）随机效应。对于三水平模型，公式总是以 <code>~ 1</code> 开头，后面紧跟一条竖线 <code>|</code>。在竖线之后，我们为某个分组变量（如研究、测量指标、地区等）指定一个<strong>随机效应</strong>。这个分组变量常被称为<strong>随机截距</strong>，因为它让模型假定各组有不同的效应（即截距）。</p>
<p>三水平模型有两个分组变量，一个位于第 2 水平，另一个位于第 3 水平。我们假定这两个分组变量存在嵌套关系，即第 2 水平的多个效应共同构成第 3 水平上一个更大的簇。</p>
<p>在 <code>rma.mv</code> 中，可以用一种特定的写法来指定这类嵌套随机效应。我们用斜杠（<code>/</code>）分隔较高和较低水平的分组变量。在 <code>/</code> 左边写上第 3 水平（簇）的变量，右边写上嵌套在这个较大簇内的较低水平变量。因此，公式的一般形式为 <code>~ 1 | cluster/effects_within_cluster</code>。</p>
<p>在本例中，我们假定各个效应量（第 2 水平，由 <code>es.id</code> 定义）嵌套在研究（第 3 水平，由 <code>author</code> 定义）之内。因此，相应的公式是 <code>~ 1 | author/es.id</code>。完整的 <code>rma.mv</code> 函数调用如下。</p>
<div class="r-example">
{% highlight r %}
full.model <- rma.mv(yi = z,
                     V = var.z,
                     slab = author,
                     data = Chernobyl,
                     random = ~ 1 | author/es.id,
                     test = "t",
                     method = "REML")
{% endhighlight %}
</div>
<p>我们把输出命名为 <code>full.model</code>。要打印结果概览，可以使用 <code>summary</code> 函数。</p>
<div class="r-example">
{% highlight r %}
summary(full.model)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## Multivariate Meta-Analysis Model (k = 33; method: REML)
## [...]
## Variance Components:
##
##             estim    sqrt  nlvls  fixed        factor
## sigma^2.1  0.1788  0.4229     14     no        author
## sigma^2.2  0.1194  0.3455     33     no  author/es.id
##
## Test for Heterogeneity:
## Q(df = 32) = 4195.8268, p-val &lt; .0001
##
## Model Results:
##
## estimate      se    tval    pval   ci.lb   ci.ub
##   0.5231  0.1341  3.9008  0.0005  0.2500  0.7963  ***
## [...]</samp></pre>
</div>
<p>先看 <code>Variance Components</code>。这里列出了模型在各水平上估计的随机效应方差。第一项 <code>sigma^2.1</code> 表示第 3 水平的<strong>簇间</strong>方差。在本例中，它等同于传统Meta分析中的研究间异质性方差 \(\tau^2\)，因为模型中的簇代表研究。</p>
<p>第二个方差分量 <code>sigma^2.2</code> 表示<strong>簇内</strong>方差（第 2 水平）。<code>nlvls</code> 一列显示各水平上的组数。第 3 水平有 14 组，对应纳入的 \(K=\) 14 项研究。第二行显示，这 14 项研究共贡献了 33 个效应量。</p>
<p>在 <code>Model Results</code> 下，我们可以看到合并效应的估计值为 \(z=\) 0.52（95% 置信区间（CI）为 0.25–0.80）。为了便于解释，建议把这个效应量还原为普通相关系数。可以使用 <strong>{esc}</strong> 包中的 <code>convert_z2r</code> 函数来完成这一转换。</p>
<div class="r-example">
{% highlight r %}
library(esc)
convert_z2r(0.52)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [1] 0.4777</samp></pre>
</div>
<p>反向转换后得到的相关系数为 \(r \approx\) 0.48，可以认为这一相关系数较大。突变率与切尔诺贝利事故造成的辐射暴露之间似乎存在较强的关联。</p>
<p>输出中的 <code>Test for Heterogeneity</code> 提示，数据中的真实效应量存在差异（\(p&lt;\) 0.001）。不过，这一结果能提供的信息有限。我们更关心的是模型的各个水平分别解释了多少异质性方差。具体来说，有多少异质性来自<strong>研究内</strong>差异（第 2 水平），又有多少来自<strong>研究间</strong>差异（第 3 水平）？</p>

<h3 id="distribution-of-variance-across-levels"><span id="1022-各层级方差的分布"></span><span id="sec-1022"></span><span class="section-number">10.2.2</span> 方差在各水平上的分布<a class="anchor" href="#distribution-of-variance-across-levels" aria-label="链接到 10.2.2 方差在各水平上的分布"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>我们可以通过计算多水平 \(I^2\) 来回答这个问题<span class="citation">（<a href="https://doing-meta.guide/references#ref-cheung2014modeling">Cheung 2014</a>）</span>。在传统Meta分析中，\(I^2\) 表示总变异中不能归因于抽样误差的部分所占的比例，即研究间异质性所占的比例（见第 <a href="https://doing-meta.guide/heterogeneity#i-squared">5.1.2</a> 节）。在三水平模型中，异质性方差分为两部分，一部分来自<strong>簇内</strong>真实效应量的差异，另一部分来自<strong>簇间</strong>变异。因此，这里有两个 \(I^2\) 值，分别表示第 2 水平和第 3 水平的变异占总变异的百分比。</p>
<aside class="boxdmetar">
<p><strong>“var.comp”函数</strong></p>
<p><strong>{dmetar}</strong> 包中的 <code>var.comp</code> 函数可以用来计算多水平 \(I^2\) 值。在计算机上安装并加载 <strong>{dmetar}</strong> 后，即可使用这个函数。如果你<strong>没有</strong>安装 <strong>{dmetar}</strong>，可以按以下步骤操作。</p>
<ol>
  <li>在<a href="https://raw.githubusercontent.com/MathiasHarrer/dmetar/master/R/mlm.variance.distribution.R">网上</a>查看该函数的源代码。</li>
  <li>将完整的源代码复制并粘贴到控制台（RStudio 左下方的窗格）中，然后按回车键，让 <em>R</em> “学会”这个函数。</li>
  <li>确保已经安装并加载 <strong>{ggplot2}</strong> 包。</li>
</ol>
</aside>
<p><code>var.comp</code> 函数只需要一个已经拟合好的 <code>rma.mv</code> 模型作为输入。我们将输出保存为 <code>i2</code>，然后用 <code>summary</code> 函数打印结果。</p>
<div class="r-example">
{% highlight r %}
i2 <- var.comp(full.model)
summary(i2)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>##         % of total variance    I2
## Level 1            1.254966   ---
## Level 2           39.525499 39.53
## Level 3           59.219534 59.22
## Total I2: 98.75%</samp></pre>
</div>
<p>输出显示了三个水平的方差各占总方差的百分比。第 1 水平的抽样误差方差很小，仅占约 1%。表示簇内异质性方差所占比例的 \(I^2_{\text{Level 2}}\) 则高得多，约为 40%。占比最大的是第 3 水平，簇间异质性（本例中即研究间异质性）占数据总变异的比例为 \(I^2_{\text{Level 3}}=\) 59%。</p>
<p>总体来看，第 3 水平的研究间异质性较大。不过，我们也看到，<strong>研究内</strong>差异可以解释相当大一部分总方差，所占比例超过三分之一。</p>
<p>我们还可以用图形展示总方差在各水平上的分布。只需把 <code>var.comp</code> 的输出传给 <code>plot</code> 函数即可。</p>
<div class="r-example">
{% highlight r %}
plot(i2)
{% endhighlight %}
</div>
<figure><a href="/assets/reading-notes/dmar-note-10/unnamed-chunk-279-1.png"><img src="/assets/reading-notes/dmar-note-10/unnamed-chunk-279-1.png" width="960" height="960" style="width:min(100%,412px)" alt="切尔诺贝利示例中各水平的方差占比" loading="lazy"></a></figure>

<h3 id="comparing-models"><span id="1023-模型比较"></span><span id="sec-1023"></span><span class="section-number">10.2.3</span> 模型比较<a class="anchor" href="#comparing-models" aria-label="链接到 10.2.3 模型比较"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>只有当三水平模型比两水平模型更好地反映数据中的变异时，拟合三水平模型才有意义。如果我们发现两水平模型与三水平模型的拟合程度相当，就应当遵循<strong>奥卡姆剃刀原则</strong>。两者对数据的解释能力相同，两水平模型更为简单，因此我们优先选择两水平模型。</p>
<p>好在 <strong>{metafor}</strong> 包允许我们将三水平模型与去掉一个水平后的模型进行比较。为此，我们再次使用 <code>rma.mv</code> 函数，这次把某个水平的方差分量固定为零。具体做法是为 <code>sigma2</code> 参数提供一个一般形式为 <code>c(level 3, level 2)</code> 的向量。要把某个方差分量固定为零，就在向量的相应位置填入 <code>0</code>。如果要根据数据估计该参数，则填入 <code>NA</code>。</p>
<p>在本例中，值得检验一下将各个效应量嵌套在研究之内是否改善了模型。因此，我们拟合一个将第 3 水平的方差（代表研究间异质性）固定为零的模型。这相当于拟合一个简单的随机效应模型，并假定所有效应量相互独立（尽管我们知道它们并不独立）。由于第 3 水平的方差固定为零，<code>sigma2</code> 的取值就是 <code>c(0, NA)</code>。下面是相应的 <code>rma.mv</code> 函数调用，我们将输出保存为 <code>l3.removed</code>。</p>
<div class="r-example">
{% highlight r %}
l3.removed <- rma.mv(yi = z,
                     V = var.z,
                     slab = author,
                     data = Chernobyl,
                     random = ~ 1 | author/es.id,
                     test = "t",
                     method = "REML",
                     sigma2 =  c(0, NA))

summary(l3.removed)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [...]
## Variance Components:
##
##             estim    sqrt  nlvls  fixed        factor
## sigma^2.1  0.0000  0.0000     14    yes        author
## sigma^2.2  0.3550  0.5959     33     no  author/es.id
##
## Test for Heterogeneity:
## Q(df = 32) = 4195.8268, p-val &lt; .0001
##
## Model Results:
##
## estimate      se    tval    pval   ci.lb   ci.ub
##   0.5985  0.1051  5.6938  &lt;.0001  0.3844  0.8126  ***
## [...]</samp></pre>
</div>
<p>从输出可以看出，<code>sigma^2.1</code> 已按预期固定为零。总体效应也发生了变化。那么，这个结果是否比三水平模型的结果更好呢？要评估这一点，可以使用 <code>anova</code> 函数比较两个模型。</p>
<div class="r-example">
{% highlight r %}
anova(full.model, l3.removed)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>##         df   AIC   BIC  AICc logLik   LRT   pval      QE
## Full     3 48.24 52.64 49.10 -21.12              4195.82
## Reduced  2 62.34 65.27 62.76 -29.17 16.10 &lt;.0001 4195.82</samp></pre>
</div>
<p>可以看到，<code>Full</code> 模型（三水平）的拟合确实优于 <code>Reduced</code> 模型（两水平）。三水平模型的 Akaike信息准则（AIC）和贝叶斯信息准则（BIC）都更低，表明该模型的表现更好。比较两个模型的似然比检验（<code>LRT</code>）结果也具有统计学显著性（\(\chi^2_1=\) 16.1，\(p&lt;\) 0.001），同样支持这一结论。</p>
<p>三水平模型多引入了一个参数（即自由度从 2 增加到 3），因此更为复杂，但从结果来看，这样做似乎是值得的。把数据的嵌套结构纳入模型看来是个不错的选择，这样做改善了我们对合并效应的估计。</p>
<p>不过请注意，即使三水平模型在拟合上的改善<strong>没有</strong>达到统计学显著性，我们也常常有充分的理由保留三水平结构。尤其是当我们认为三水平模型有坚实的理论依据时，保留这个模型是合理的。</p>
<p>例如，数据中有些研究贡献了多个效应量，我们<strong>知道</strong>这些效应不可能相互独立。保留嵌套模型是合理的，因为它更准确地反映了数据是如何“生成”的。在本例中，如果 <code>anova</code> 的结果支持两水平模型，我们就会得出结论，认为同一项研究内的效应<strong>大体上</strong>是同质的。不过，即便如此，我们很可能仍会报告三水平模型的结果，因为我们知道三水平模型能更好地反映数据生成过程。</p>
<p>如果簇变量的重要性尚不明确，情况就有所不同。假设在某个三水平模型中，第 3 水平的簇代表不同的文化区域。如果发现所研究的现象在不同文化之间没有变异，那么去掉第 3 水平、改用两水平模型就完全合理。</p>

<h2 id="three-level-subgroup"><span id="103-三层模型中的亚组分析"></span><span id="sec-103"></span><span class="section-number">10.3</span> 三水平模型中的亚组分析<a class="anchor" href="#three-level-subgroup" aria-label="链接到 10.3 三水平模型中的亚组分析"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>建立三水平模型后，我们还可以考察哪些变量可能调节总体效应。前面我们已经学过，亚组分析可以表示为一个Meta回归模型，其中的预测变量采用哑变量编码（第 <a href="https://doing-meta.guide/metareg#the-metareg-model">8.1</a> 节）。同样，在“多水平”模型中加入回归项，就能得到一个<strong>三水平混合效应模型</strong>。</p>
<div class="formula" id="eq:mlm8">\begin{equation}
\hat\theta_{ij} = \theta + \beta x_i + \zeta_{(2)ij} + \zeta_{(3)j} + \epsilon_{ij}
\tag{10.8}
\end{equation}</div>
<p>其中，\(\theta\) 是截距，\(\beta\) 是预测变量 \(x\) 的回归系数。用哑变量替换 \(x_i\)（第 <a href="https://doing-meta.guide/metareg#the-metareg-model">8.1</a> 节），就得到一个可用于亚组分析的模型。若 \(x\) 是连续变量，上式则表示一个三水平Meta回归模型。</p>
<p>在 <code>rma.mv</code> 中，分类预测变量和连续预测变量都可以通过 <code>mods</code> 参数指定。这个参数需要一个公式，以波浪号（<code>~</code>）开头，后接预测变量名。还可以指定多个预测变量（如 <code>~ var1 + var2</code>），进行多元Meta回归。</p>
<p>在 <code>Chernobyl</code> 这个例子中，我们想考察相关系数是否因研究样本的总体辐射暴露水平（低、中或高）而异。数据集的 <code>radiation</code> 列记录了这一信息。我们可以用下面的代码拟合三水平调节变量模型。</p>
<div class="r-example">
{% highlight r %}
mod.model <- rma.mv(yi = z, V = var.z,
                    slab = author, data = Chernobyl,
                    random = ~ 1 | author/es.id,
                    test = "t", method = "REML",
                    mods = ~ radiation)

summary(mod.model)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [...]
## Test of Moderators (coefficients 2:3):
## F(df1 = 2, df2 = 28) = 0.4512, p-val = 0.6414
##
## Model Results:
##                 estimate    se   tval  pval  ci.lb ci.ub
## intrcpt             0.58  0.36   1.63  0.11  -0.14  1.32
## radiationlow       -0.19  0.40  -0.48  0.63  -1.03  0.63
## radiationmedium     0.20  0.54   0.37  0.70  -0.90  1.31
## [...]</samp></pre>
</div>
<p>首先要看的是 <code>Test of Moderators</code>。结果显示，\(F_{2, 28}=\) 0.45，\(p=\) 0.64，表明亚组间的差异无统计学意义。</p>
<p><code>Model Results</code> 按Meta回归的形式列出结果，因此不能直接把其中的估计值当作各亚组的合并效应量。</p>
<p>第一个值是截距（<code>intrcpt</code>），表示高辐射暴露组的 \(z\) 值（\(z=\) 0.58）。将低暴露组和中暴露组各自的 <code>estimate</code> 值分别加到截距上，就能得到这两组的效应。因此，低暴露组的效应为 \(z\) = 0.58 - 0.19 = 0.39，中暴露组的效应为 \(z\) = 0.58 + 0.20 = 0.78。</p>
<aside class="boxreport">
<p><strong>如何报告三水平（调节变量）模型的结果</strong></p>
<p>报告三水平模型的结果时，除了合并效应外，至少还应报告各方差分量的估计值。<code>rma.mv</code> 函数用 \(\sigma^2_1\) 和 \(\sigma^2_2\) 分别表示第 3 水平和第 2 水平的随机效应方差。</p>
<p>不过，报告方差估计值时，用 \(\tau^2_{\text{Level 3}}\) 和 \(\tau^2_{\text{Level 2}}\) 可能更合适，因为这能明确表明我们讨论的是<strong>各研究真实效应</strong>的方差，即异质性方差。同时报告多水平 \(I^2\) 值也有道理。只要先解释清楚这些指标的含义，读者就更容易解读结果。</p>
<p>如果你用 <code>anova</code> 比较了模型，至少可以报告似然比检验的结果。调节变量分析的结果可以整理成表格，形式可参照第 <a href="https://doing-meta.guide/subgroup#subgroup-R">7.3</a> 节。对于本例，可以这样报告结果。</p>
<blockquote>
<p><em>“三水平Meta分析模型得到的合并相关系数为 \(r=\) 0.48（95% CI 为 0.25–0.66，\(p\) &lt; 0.001）。估计得到的方差分量分别为 \(\tau^2_{\text{Level 3}}=\) 0.179 和 \(\tau^2_{\text{Level 2}}=\) 0.119。这意味着，总变异中有 \(I^2_{\text{Level 3}}=\) 58.22% 可归因于簇间异质性，有 \(I^2_{\text{Level 2}}=\) 31.86% 可归因于簇内异质性。我们发现，与将第 3 水平的异质性限定为零的两水平模型相比，三水平模型拟合得更好，差异有统计学意义（\(\chi^2_1=\) 16.10，\(p\) &lt; 0.001）。”</em></p>
</blockquote>
</aside>

<h2 id="rve"><span id="104-稳健方差估计"></span><span id="sec-104"></span><span class="section-number">10.4</span> 稳健方差估计<a class="anchor" href="#rve" aria-label="链接到 10.4 稳健方差估计"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>前面几节介绍了三水平Meta分析模型，以及如何用这类模型描述数据中效应量之间的依赖关系。“传统”Meta分析假定所有效应量都完全独立。相比之下，我们刚才拟合的分层模型显然更能反映这个数据集的结构。但它仍然是对<strong>现实的简化</strong>。在实际研究中，效应量之间的依赖关系往往比目前的嵌套模型所能描述的<strong>更复杂</strong>。</p>
<p>回到 <code>Chernobyl</code> 数据集就能看出这一点。大多数研究都提供了多个效应量，但<strong>原因</strong>却<strong>因研究而异</strong>。有些研究比较了不同目标人群中的辐射效应，因此报告了多个效应量。另一些研究对同一样本采用了不同的方法，因而也提供了多个效应量。</p>
<p>如果同一项研究中的多个效应量来自同一样本，我们就会预期它们的抽样误差（即第 <a href="#multilevel-nature">10.1</a> 节公式（10.7）和第 <a href="#three-level-subgroup">10.3</a> 节公式（10.8）中的 \(\epsilon_{ij}\) 项）彼此<strong>相关</strong>。然而，我们的三水平模型尚未考虑这一点。前面的模型假定，在同一个簇或同一项研究中，抽样误差之间的相关系数为零，因而协方差也为零。换句话说，模型假定，同一个簇或同一项研究<strong>内部</strong>的效应量估计彼此<strong>独立</strong>。</p>
<figure id="fig:multilevel3"><a href="/assets/reading-notes/dmar-note-10/multilevel-model3_col_sep.png"><img src="/assets/reading-notes/dmar-note-10/multilevel-model3_col_sep.png" width="2872" height="1576" style="width:min(100%,749px)" alt="三水平模型对簇内效应量独立性的假设" loading="lazy"></a><figcaption>图 10.2　原始的三水平（分层）模型假定，同一项研究或同一个簇内的效应量估计彼此独立。</figcaption></figure>
<p>因此，本节将花些时间介绍一种扩展的三水平结构，即<strong>相关且分层效应</strong>（CHE）模型<span class="citation">（<a href="https://doing-meta.guide/references#ref-pustejovsky2021meta">J. E. Pustejovsky and Tipton 2021</a>）</span>。与前面的三水平（分层）模型一样，CHE 模型允许我们根据某些共同特征，把多个效应量归入更大的簇。例如，这些效应量可能来自同一项研究、同一个工作团队或同一个文化区域等。</p>
<p>此外，这个模型还明确考虑到，簇内的一些效应量可能来自同一样本（例如进行了多次测量），因此它们的抽样误差彼此相关。在许多实际情形下，CHE 模型应该是一个<strong>很好的起点</strong>，尤其是当数据中的依赖结构较为复杂，或我们只了解其中一部分时<span class="citation">（<a href="https://doing-meta.guide/references#ref-pustejovsky2021meta">J. E. Pustejovsky and Tipton 2021</a>）</span><sup id="fnref51"><a href="#fn51" role="doc-noteref" aria-label="脚注 51">51</a></sup>。</p>
<p>除了 CHE 模型，我们还会讨论Meta分析中的<strong>稳健方差估计</strong>（RVE）<span class="citation">（<a href="https://doing-meta.guide/references#ref-hedges2010robust">L. Hedges, Tipton, and Johnson 2010</a>，<a href="https://doing-meta.guide/references#ref-tipton2015small">Tipton and Pustejovsky 2015</a>，<a href="https://doing-meta.guide/references#ref-tipton2015small2">Tipton 2015</a>）</span>。过去，人们经常使用这组方法来处理Meta分析中相互依赖的效应量。RVE 的核心是所谓的<strong>三明治估计量</strong>。将这一估计量与 CHE 模型或其他Meta分析模型结合使用，即使所选模型未能完全刻画数据中复杂的依赖结构，我们仍能得到稳健的置信区间和 \(p\) 值。</p>
<p>因此，在拟合第一个 CHE 模型之前，我们先概括地了解一下Meta分析中的 RVE 和三明治估计量，看看后者为什么有个如此令人垂涎的名字。</p>

<h3 id="sandwich"><span id="1041-三明治型方差估计量"></span><span id="sec-1041"></span><span class="section-number">10.4.1</span> 三明治型方差估计量<a class="anchor" href="#sandwich" aria-label="链接到 10.4.1 三明治型方差估计量"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>在已发表的Meta分析中，“稳健方差估计”这个术语有时用得有些特别，容易让人误以为这种方法<strong>只适用于</strong>效应量相互依赖的Meta分析数据。其实恰恰相反，稳健方差估计量最初是为<strong>常规回归模型</strong>开发的，用来计算回归系数 \(\hat\beta\) 的方差<span class="citation">（例如，见 <a href="https://doing-meta.guide/references#ref-aronow2019foundations">Aronow and Miller 2019，第 4.2.2 节</a>）</span>。</p>
<p>之所以称它为“稳健”估计量，是因为即使线性模型的常规假设不成立<sup id="fnref52"><a href="#fn52" role="doc-noteref" aria-label="脚注 52">52</a></sup>，它仍能给出渐近标准误的<strong>一致估计</strong>。在回归模型中，稳健地估计系数的方差至关重要。我们用方差估计值<sup id="fnref53"><a href="#fn53" role="doc-noteref" aria-label="脚注 53">53</a></sup>计算回归系数估计值的<strong>置信区间</strong>和 \(p\) 值，因此它直接影响我们根据模型作出的推断。</p>
<p>这里介绍的稳健方差估计量只是“普通”回归模型原有方法的一个<strong>特殊版本</strong>。Hedges、Tipton 和 Jackson<span class="citation">（<a href="https://doing-meta.guide/references#ref-hedges2010robust">2010</a>）</span> 对 RVE 作了调整，使其适用于效应量相互依赖的<strong>Meta回归模型</strong>。近几年，这一方法又得到了进一步扩展。</p>
<p>要理解这一方法，我们先来回顾一下Meta回归的公式。从概念上说，这个公式与第 <a href="https://doing-meta.guide/metareg#the-metareg-model">8.1</a> 节中的公式（8.2）非常相似。这里只是换用<strong>矩阵记号</strong>来表示<sup id="fnref54"><a href="#fn54" role="doc-noteref" aria-label="脚注 54">54</a></sup>。</p>
<div class="formula" id="eq:mlm9">\begin{equation}
\boldsymbol{T}_{j}=\boldsymbol{X}_{j}\boldsymbol{\beta} + \boldsymbol{u}_j +\boldsymbol{e}_j
\tag{10.9}
\end{equation}</div>
<p>这个公式的含义很简单。要预测 \(\boldsymbol{T}\) 中的若干效应量，可以使用回归系数 \(\beta\) 及其在 \(\boldsymbol{X}\) 中对应的协变量。公式还表明，除了抽样误差（用 \(\boldsymbol{e}_j\) 表示）外，每项研究还有随机效应（用 \(\boldsymbol{u}_j\) 表示），因此我们得到的是一个（混合效应）Meta回归模型。</p>
<p>这里特别值得注意的是公式中的下标 \(j\)。这些下标和公式中的<strong>粗体</strong>字母一起表明，数据集中的每项研究或每个簇 \(j\) 都可以提供多个效应量。设 \(n_j\) 是某项研究 \(j\) 提供的效应量个数，那么 \(j\) 中的效应量就可以写成公式中的列向量 \(\boldsymbol{T}_j = (T_{j,1}, \dots, T_{j,{n_j}})^\top\)。同样，\(\boldsymbol{X}_j\) 是包含研究 \(j\) 中各协变量取值的<strong>设计矩阵</strong>。</p>
<div class="formula" id="eq:mlm10">\begin{equation}
\boldsymbol{X}_j =
\begin{bmatrix}
x_{1,1}    &amp; \cdots &amp; x_{1,p}    \\
\vdots     &amp; \ddots &amp; \vdots     \\
x_{n_j,1}  &amp; \cdots &amp; x_{n_j,p}
\end{bmatrix}
\tag{10.10}
\end{equation}</div>
<p>其中，\(p-1\) 是协变量总数<sup id="fnref55"><a href="#fn55" role="doc-noteref" aria-label="脚注 55">55</a></sup>。我们要估计的回归系数向量 \(\boldsymbol{\beta} = (\beta_1, \dots, \beta_{p})^\top\) 不带下标 \(j\)，因为我们假定这一向量在所有研究中都保持不变。</p>
<p>总的来说，这种记号突出显示了数据的结构。当每项研究可以提供多个效应量时，整个数据集就像是把若干个较小的数据集<strong>上下堆叠</strong>起来。下式中，\(J\) 表示数据集中研究或簇的总数。</p>
<div class="formula" id="eq:mlm11">\begin{equation}
\begin{bmatrix}
\boldsymbol{T}_1 \\
\boldsymbol{T}_2 \\
\vdots \\
\boldsymbol{T}_J
\end{bmatrix}
=
\begin{bmatrix}
\boldsymbol{X}_1 \\
\boldsymbol{X}_2 \\
\vdots \\
\boldsymbol{X}_J
\end{bmatrix}
\boldsymbol{\beta}
+
\begin{bmatrix}
\boldsymbol{u}_1 \\
\boldsymbol{u}_2 \\
\vdots \\
\boldsymbol{u}_J
\end{bmatrix}
+
\begin{bmatrix}
\boldsymbol{e}_1 \\
\boldsymbol{e}_2 \\
\vdots \\
\boldsymbol{e}_J
\end{bmatrix}.
\tag{10.11}
\end{equation}</div>
<p>根据这个公式，我们可以估计Meta回归系数 \(\boldsymbol{\hat\beta}\)。要计算这些系数的置信区间并进行显著性检验，就需要估计它们的方差 \(\boldsymbol{V_{\hat\beta}}\)。我们可以使用下面的稳健抽样方差估计量来估计这一方差<span class="citation">（<a href="https://doing-meta.guide/references#ref-hedges2010robust">L. Hedges, Tipton, and Johnson 2010</a>，<a href="https://doing-meta.guide/references#ref-pustejovsky2021meta">J. E. Pustejovsky and Tipton 2021</a>，补充材料 S1）</span>。</p>
<div class="formula" id="eq:mlm12">\begin{equation}
\scriptsize\boldsymbol{V}^{\text{R}}_{\boldsymbol{\hat\beta}} =
\left(\sum^J_{j=1}\boldsymbol{X}_j^\top\boldsymbol{W}_j\boldsymbol{X}_j \right)^{-1}
\left(\sum^J_{j=1}\boldsymbol{X}_j^\top\boldsymbol{W}_j \boldsymbol{A}_j\Phi_j \boldsymbol{A}_j \boldsymbol{W}_j \boldsymbol{X}_j \right)
\left(\sum^J_{j=1}\boldsymbol{X}_j^\top\boldsymbol{W}_j\boldsymbol{X}_j \right)^{-1}
\tag{10.12}
\end{equation}</div>
<p>这个公式看起来相当复杂，你无须理解其中的每一个细节。眼下重要的是它的<strong>结构</strong>和其中的几种<strong>“配料”</strong>。</p>
<p>首先，我们看到公式由三部分组成。左右两边括号里的部分完全相同，中间夹着另一部分。它看起来就像一个三明治，外面两层是“面包”，中间是“肉”。这就是<strong>“三明治估计量”</strong>这个名称的由来。公式中的关键“配料”是 \(\boldsymbol{\Phi}_j\)、\(\boldsymbol{W}_j\) 和 \(\boldsymbol{A}_j\) 这三个矩阵。</p>
<ul>
  <li>第一个矩阵 \(\boldsymbol{\Phi}_j=\text{Var}(\boldsymbol{u}_j +\boldsymbol{e}_j)\) 是一个有 \(n_j\) 行、\(n_j\) 列的方差–协方差矩阵。它描述了某项研究 \(j\) 中效应量之间<strong>真实的依赖结构</strong><span class="citation">（<a href="https://doing-meta.guide/references#ref-pustejovsky2021meta">J. E. Pustejovsky and Tipton 2021</a>，补充材料 S1）</span>。遗憾的是，我们很少知道一项研究内的效应量究竟如何相关、相关程度有多大。要了解Meta分析中<strong>所有</strong>研究的这些情况就更难了。因此，我们有必要在模型中作一些简化假设<sup id="fnref56"><a href="#fn56" role="doc-noteref" aria-label="脚注 56">56</a></sup>。例如，CHE 模型假定同一项研究中效应量之间的<strong>相关系数已知</strong>，记为 \(\rho\)，而且 \(\rho\) 在每项研究内部都保持不变，在各项研究中也取相同的值<span class="citation">（“抽样相关系数恒定”假设，见 <a href="https://doing-meta.guide/references#ref-pustejovsky2021meta">J. E. Pustejovsky and Tipton 2021</a>）</span>。</li>
  <li>矩阵 \(\boldsymbol{W}_j\) 包含各效应量的<strong>权重</strong>。前面几章（见第 <a href="https://doing-meta.guide/pooling-es#fem">4.1.1</a> 节和第 <a href="https://doing-meta.guide/metareg#metareg-model-fit">8.1.3</a> 节）已经介绍过，合并效应量之前，需要考虑各效应量估计值的精确度。最优的做法是取方差–协方差矩阵的逆，即令 \(\boldsymbol{W}_j = \boldsymbol{\Phi}^{-1}_j\)。如前所述，\(\boldsymbol{\Phi}_j\) 的真实值几乎总是未知的，因此我们使用基于模型得到的估计值 \((\boldsymbol{\hat\Phi}_j)^{-1}\)<sup id="fnref57"><a href="#fn57" role="doc-noteref" aria-label="脚注 57">57</a></sup>。</li>
  <li>最后一部分 \(\boldsymbol{A}_j\) 是一个<strong>调整矩阵</strong>。即使Meta分析纳入的研究较少<span class="citation">（例如不超过 40 项，见 <a href="https://doing-meta.guide/references#ref-hedges2010robust">L. Hedges, Tipton, and Johnson 2010</a>，<a href="https://doing-meta.guide/references#ref-tipton2015small">Tipton and Pustejovsky 2015</a>）</span>，这个矩阵也能确保估计量给出有效的结果。推荐使用基于减小偏倚的线性化方法（即<strong>“CR2”法</strong>）的调整矩阵<span class="citation">（<a href="https://doing-meta.guide/references#ref-tipton2015small">Tipton and Pustejovsky 2015</a>）</span><sup id="fnref58"><a href="#fn58" role="doc-noteref" aria-label="脚注 58">58</a></sup>。</li>
</ul>

<h3 id="fit-rve"><span id="1042-在稳健方差估计下拟合-che-模型"></span><span id="sec-1042"></span><span class="section-number">10.4.2</span> 使用稳健方差估计拟合 CHE 模型<a class="anchor" href="#fit-rve" aria-label="链接到 10.4.2 使用稳健方差估计拟合 CHE 模型"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>现在，我们来用 <em>R</em> 拟合第一个相关且分层效应模型，同时利用稳健方差估计减轻模型设定错误对统计推断的影响。和前面一样，我们可以用 <strong>{metafor}</strong> 包中的 <code>rma.mv</code> 函数拟合模型。这次还需要用到 <strong>{clubSandwich}</strong> 包提供的一些其他函数<span class="citation">（<a href="https://doing-meta.guide/references#ref-clubSandwich">J. Pustejovsky 2022</a>）</span>，因此请先安装这个包，再从包库中加载它。</p>
<div class="r-example">
{% highlight r %}
library(clubSandwich)
{% endhighlight %}
</div>
<p>如前所述，CHE 模型假定同一项研究或同一个簇内的效应量彼此<strong>相关</strong>，而且研究内的相关系数恒定，各项研究的这一相关系数也相同。</p>
<p>因此，我们需要为模型<strong>指定一个相关系数</strong>。对于 <code>Chernobyl</code> 数据，我们假定相关程度较高，设 \(\rho\)=0.6。这只是一个猜测，我们强烈建议对不同的 \(\rho\) 取值进行<strong>多次敏感性分析</strong>。</p>
<div class="r-example">
{% highlight r %}
# constant sampling correlation assumption
rho <- 0.6
{% endhighlight %}
</div>
<p>现在，我们可以根据这个相关系数，为每项研究计算假定的方差–协方差矩阵。为此，我们使用 <strong>{clubSandwich}</strong> 包中的 <code>impute_covariance_matrix</code> 函数。</p>
<ul>
  <li><code>vi</code> 参数用于指定数据集中存放各效应量<em>方差</em>（即标准误的平方）的变量名。</li>
  <li><code>cluster</code> 参数用于指定标识每个效应量所属<strong>研究</strong>或<strong>簇</strong>的变量。在 <code>Chernobyl</code> 数据集中，这个变量是 <code>author</code>。</li>
  <li><code>r</code> 参数用于指定我们假定的效应量之间的<strong>恒定相关系数</strong>。</li>
</ul>
<div class="r-example">
{% highlight r %}
# constant sampling correlation working model
V <- with(Chernobyl,
          impute_covariance_matrix(vi = var.z,
                                   cluster = author,
                                   r = rho))
{% endhighlight %}
</div>
<p>有了 <code>V</code> 中准备好的方差–协方差矩阵，我们就可以用 <code>rma.mv</code> 拟合模型了。假设我们要拟合的Meta回归模型与第 <a href="#three-level-subgroup">10.3</a> 节相同，仍以 <code>radiation</code> 为协变量。</p>
<p>这一次，<strong>参数</strong>的设置<strong>略有不同</strong>。第一个参数是一个 <code>formula</code> 对象，我们在其中指定用截距（<code>1</code>）和协变量 <code>radiation</code> 预测效应量 <code>z</code>。<code>V</code> 参数接收刚才创建的方差–协方差矩阵列表。将 <code>sparse</code> 参数设为 <code>TRUE</code> 可以加快计算速度。</p>
<p>只有 <code>random</code> 和 <code>data</code> 这两个参数保持不变。我们把结果保存为 <code>che.model</code>。</p>
<div class="r-example">
{% highlight r %}
che.model <- rma.mv(z ~ 1 + radiation,
                    V = V,
                    random = ~ 1 | author/es.id,
                    data = Chernobyl,
                    sparse = TRUE)
{% endhighlight %}
</div>
<p>要计算Meta回归系数的<strong>置信区间</strong>，可以使用 <strong>{clubSandwich}</strong> 包中的 <code>conf_int</code> 函数。我们只需提供拟合好的模型，并在 <code>vcov</code> 中指定要采用的<strong>小样本调整</strong>方法。按照前面的建议，这里采用 <code>"CR2"</code> 调整（见第 <a href="#sandwich">10.4.1</a> 节）。</p>
<div class="r-example">
{% highlight r %}
conf_int(che.model,
         vcov = "CR2")
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>##            Coef. Estimate    SE d.f. Lower 95% CI Upper 95% CI
##          intrcpt    0.584 0.578 1.00        -6.76         7.93
##     radiationlow   -0.190 0.605 1.60        -3.52         3.14
##  radiationmedium    0.207 0.603 1.98        -2.41         2.83</samp></pre>
</div>
<p>可以看到，<code>Estimate</code> 列中的点估计值与我们在第 <a href="#three-level-subgroup">10.3</a> 节得到的结果相近。不过，估计得到的标准误大得多，置信区间也宽得多。还可以用 <code>coef_test</code> 函数<strong>计算</strong>回归系数的 \(p\) <strong>值</strong>。</p>
<div class="r-example">
{% highlight r %}
coef_test(che.model,
          vcov = "CR2")
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>##            Coef. Estimate    SE t-stat d.f. (Satt) p-val (Satt) Sig.
##          intrcpt    0.584 0.578  1.010        1.00        0.497
##     radiationlow   -0.190 0.605 -0.315        1.60        0.789
##  radiationmedium    0.207 0.603  0.344        1.98        0.764 </samp></pre>
</div>
<p>可以看到，采用稳健方差估计时，各回归系数均未达到统计学显著性<sup id="fnref59"><a href="#fn59" role="doc-noteref" aria-label="脚注 59">59</a></sup>。</p>
<aside class="boxinfo">
<p><strong>稳健方差估计与模型设定错误</strong></p>
<p>有些读者可能会问，为什么我们如此强调要在模型中使用稳健方差估计？主要原因在于，多变量模型和多水平模型都<strong>很容易出现设定错误</strong>。前面我们已经看到，即使是 CHE 模型，也作了一个比较粗略的假定，即研究内的相关系数恒定，且各项研究的相关系数相同。模型对<strong>数据中复杂依赖关系的近似描述</strong>是否<strong>足够准确</strong>，我们往往<strong>没有把握</strong>。</p>
<p>稳健方差估计在这方面很有帮助。它可以减轻模型可能存在的<strong>设定错误</strong>对<strong>统计推断</strong>（即我们计算出的置信区间和 \(p\) 值）的影响。</p>
</aside>
<aside class="boxinfo">
<p><strong>{robumeta} 包</strong></p>
<p>本节讨论了如何将稳健方差估计与相关且分层效应模型结合使用。Pustejosky 和 Tipton<span class="citation">（<a href="https://doing-meta.guide/references#ref-pustejovsky2021meta">2021</a>）</span> 提出了这一模型和其他几项创新方法。</p>
<p>Hedges、Tipton 和 Jackson<span class="citation">（<a href="https://doing-meta.guide/references#ref-hedges2010robust">2010</a>）</span> 提出的<strong>“原始”RVE 方法</strong>及其几种适用于小样本的扩展方法，都可以用 <strong>{robumeta}</strong> 包<span class="citation">（<a href="https://doing-meta.guide/references#ref-robumeta">Z. Fisher, Tipton, and Zhipeng 2017</a>）</span> 来实现。这个包允许我们采用 Hedges、Tipton 和 Jackson 最初提出的两类模型来拟合Meta回归，即<strong>分层效应模型</strong>和<strong>相关效应模型</strong>，但不能将两者结合使用。</p>
</aside>

<h2 id="cwb"><span id="105-聚类-wild-bootstrap"></span><span id="sec-105"></span><span class="section-number">10.5</span> 聚类 wild 自助法<a class="anchor" href="#cwb" aria-label="链接到 10.5 聚类 wild 自助法"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>上一节中，我们学习了如何拟合相关且分层效应模型，以及如何用稳健方差估计计算置信区间、检验回归系数。</p>
<p>检验模型系数的另一种方法是自助法，有时这种方法更有优势。其中一种特殊形式叫作<strong>聚类 wild 自助法</strong><span class="citation">（<a href="https://doing-meta.guide/references#ref-joshi2021clusterwild">Joshi, Pustejovsky, and Beretvas 2021</a>）</span>。当Meta分析中的研究总数 \(J\) <strong>较少</strong>时，这种方法尤其合适。与 RVE 相比，它的优势更加明显，因为 RVE 在小样本中可能给出过于保守的结果，正如我们在 <code>Chernobyl</code> 这个例子中看到的那样。</p>
<p>当我们想检验所谓的<strong>多重对比假设</strong>时，这种方法也很合适。例如，要检验采用哑变量编码的分类协变量的总体效应，就需要用到多重对比假设。</p>
<aside class="boxinfo">
<p><strong>聚类 wild 自助法的算法</strong></p>
<p>wild 自助法基于零模型的残差，这里的零模型是指拟合时不含任何额外协变量的模型。为了处理相互依赖的效应量，聚类 wild 自助法用调整矩阵 \(\boldsymbol{A}_j\) 变换残差。例如，这一矩阵可以基于 CR2 法构建（见第 <a href="#sandwich">10.4.1</a> 节）。wild 自助法的一般步骤如下<span class="citation">（<a href="https://doing-meta.guide/references#ref-joshi2021clusterwild">Joshi, Pustejovsky, and Beretvas 2021</a>）</span>。</p>
<ol>
  <li>用原始数据拟合完整模型，计算我们关心的检验统计量（如 \(t\) 值或 \(F\) 值）。</li>
  <li>用原始数据拟合零模型，提取其残差 \(\boldsymbol{e}\)。</li>
  <li>对每项研究或每个簇 \(j\)，从某个分布中抽取一个随机值<sup id="fnref60"><a href="#fn60" role="doc-noteref" aria-label="脚注 60">60</a></sup>，再将 \(j\) 中的所有残差乘以这个随机值。</li>
  <li>将变换后的残差加到零模型根据原始数据得到的预测值上，生成一组新的自助抽样效应量。</li>
  <li>用自助抽样得到的效应量重新拟合完整模型，再次计算检验统计量。</li>
</ol>
<p>接着将第 3 至第 5 步重复 \(R\) 次。计算自助抽样所得检验统计量比原始数据所得统计量<strong>更极端</strong>的<strong>次数占总重复次数的比例</strong>，即可得到自助法的 \(p\) 值。</p>
</aside>
<p>要用自助法检验多重对比假设，可以使用 <strong>{wildmeta}</strong> 包<span class="citation">（<a href="https://doing-meta.guide/references#ref-wildmeta">Joshi and Pustejovsky 2022</a>）</span>。在进行下一个示例前，请先安装这个包，并从包库中加载它。此外，我们还会用 <strong>{tidyverse}</strong> 中的函数在 <code>Chernobyl</code> 数据集里创建一个新变量，用来保存每项研究的年份。</p>
<div class="r-example">
{% highlight r %}
# Make sure {wildmeta} and {tidyverse} is loaded
library(wildmeta)
library(tidyverse)

# Add year as extra variable
Chernobyl$year <- str_extract(Chernobyl$author,
                              "[0-9]{4}") %>% as.numeric()
{% endhighlight %}
</div>
<p>接下来，我们把这个变量作为<strong>新的预测变量</strong>加入用 <code>rma.mv</code> 拟合的Meta回归模型。只需在第一个参数的公式中加入 <code>year</code>，同时用 <code>scale</code> 函数对该协变量进行中心化和标准化。我们还对公式作了另一处改动，把表示截距的 <code>1</code> 改为 <code>0</code>。这意味着模型不含截距项，基于 <code>year</code> 的预测按不同的辐射水平<strong>分层</strong><sup id="fnref61"><a href="#fn61" role="doc-noteref" aria-label="脚注 61">61</a></sup>。我们把结果保存为 <code>che.model.bs</code>。</p>
<div class="r-example">
{% highlight r %}
che.model.bs <- rma.mv(z ~ 0 + radiation + scale(year),
                       V = V,
                       random = ~ 1 | author/es.id,
                       data = Chernobyl,
                       sparse = TRUE)
{% endhighlight %}
</div>
<p>开始自助抽样前，我们需要为这项检验定义一个<strong>线性对比</strong>。假设我们想检验 <code>radiation</code> 变量的<strong>总体调节效应</strong>，就需要用 <strong>{clubSandwich}</strong> 包中的 <code>constrain_equal</code> 函数为检验创建约束矩阵。零假设是 <code>radiation</code> 三个水平对应的效应均相等，因此将 <code>constraints</code> 参数设为 <code>1:3</code>。此外，还要通过 <code>coefs</code> 参数传入刚才拟合的模型的系数。我们把结果保存为 <code>rad.constraints</code>。</p>
<div class="r-example">
{% highlight r %}
rad.constraints <- constrain_equal(constraints = 1:3,
                                   coefs = coef(che.model.bs))
rad.constraints
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>##      [,1] [,2] [,3] [,4]
## [1,]   -1    1    0    0
## [2,]   -1    0    1    0</samp></pre>
</div>
<p>现在，我们可以用 <strong>{wildmeta}</strong> 包中的 <code>Wald_test_cwb</code> 函数计算多重对比假设检验的自助法 \(p\) 值。需要指定拟合好的完整模型、约束矩阵、要采用的小样本调整方法，以及自助抽样的重复次数 <code>R</code>。建议采用<strong>较多的重复次数</strong>（例如 1000 次或更多），因为这样可以提高统计功效。本例中，我们重复 2000 次，把结果保存为 <code>cw.boot</code>。请注意，视迭代次数而定，这个过程<strong>可能需要几分钟才能完成</strong>。</p>
<div class="r-example">
{% highlight r %}
cw.boot <- Wald_test_cwb(full_model = che.model.bs,
                         constraints = rad.constraints,
                         adjust = "CR2",
                         R = 2000)
cw.boot
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>##           Test Adjustment CR_type Statistic    R  p_val
## 1 CWB Adjusted        CR2     CR0   Naive-F 2000 0.3595</samp></pre>
</div>
<p>可以看到，调节效应检验的 \(p\) 值为 0.36，结果<strong>无统计学意义</strong>。我们在第 <a href="#three-level-subgroup">10.3</a> 节以辐射强度为调节变量进行分析时，也得到了类似的结果。</p>
<p>我们还可以用 <code>plot</code> 函数，绘制各次自助抽样所得<strong>检验统计量的密度</strong>曲线。</p>
<div class="r-example">
{% highlight r %}
plot(cw.boot,
     fill = "lightblue",
     alpha = 0.5)
{% endhighlight %}
</div>
<figure><a href="/assets/reading-notes/dmar-note-10/unnamed-chunk-299-1.png"><img src="/assets/reading-notes/dmar-note-10/unnamed-chunk-299-1.png" width="960" height="576" style="width:min(100%,562px)" alt="聚类 wild 自助法的检验统计量分布" loading="lazy"></a></figure>

<h2 id="questions-answers-9"><span id="106-问答"></span><span id="sec-106"></span><span class="section-number">10.6</span> 问题与答案<a class="anchor" href="#questions-answers-9" aria-label="链接到 10.6 问题与答案"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<aside class="boxquestion">
<p><strong>检验一下你的掌握程度！</strong></p>
<ol>
  <li>为什么用“三水平”来描述这类模型比用“多水平”更准确？</li>
  <li>三水平Meta分析模型在哪些情况下有用？</li>
  <li>请说出效应量相互依赖的两个常见原因。</li>
  <li>如何解读多水平 \(I^2\) 统计量？</li>
  <li>如何扩展三水平模型，以纳入调节变量的作用？</li>
</ol>
<p><strong>这些问题的答案列在书末的<a href="https://bookdown.org/MathiasHarrer/Doing_Meta_Analysis_in_R/qanda.html#qanda10">附录 A</a> 中。</strong></p>
</aside>
<div class="end-symbol" aria-hidden="true">■</div>

<h2 id="summary-9"><span id="107-小结"></span><span id="sec-107"></span><span class="section-number">10.7</span> 小结<a class="anchor" href="#summary-9" aria-label="链接到 10.7 小结"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<ul>
  <li>所有随机效应Meta分析都以多水平模型为基础。加上第三个水平后，我们就称之为三水平Meta分析模型。这类模型很适合处理<strong>成簇</strong>的效应量数据。</li>
  <li>三水平模型可用于处理相互依赖的效应量。例如，当一项研究提供多个效应量时，我们通常不能假定这些结果彼此独立。三水平模型通过假定效应量<strong>嵌套</strong>在更大的簇（如研究）中，来处理这一问题。</li>
  <li>与常规Meta分析不同，三水平模型估计两个异质性方差，分别是<strong>簇内</strong>随机效应方差和<strong>簇间</strong>异质性方差。</li>
  <li>我们还可以用三水平模型检验分类预测变量或连续预测变量的作用。这样就得到了一个三水平混合效应模型。</li>
</ul>

<h2 id="notes">脚注与原书引用<a class="anchor" href="#notes" aria-label="链接到 脚注与原书引用"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<section class="chapter-notes" role="doc-endnotes" aria-label="原书脚注">
<ol start="50">
<li id="fn50">请注意，新版 <strong>{meta}</strong> 也支持拟合三水平Meta分析模型。第 <a href="https://doing-meta.guide/pooling-es#pooling-es-r">4.2</a> 节介绍的所有效应合并函数现在都有一个名为 <code>cluster</code> 的参数。用这个参数可以指定数据集中的变量名，该变量记录每个效应量所属的簇（第 3 水平）。一旦指定 <code>cluster</code>，函数便会自动拟合三水平层次模型。例如，运行 <code>metagen(TE, seTE, cluster = InterventionType, data = ThirdWave)</code>，就可以把第 <a href="https://doing-meta.guide/pooling-es#pre-calculated-es">4.2.1</a> 节的Meta分析改成三水平模型。尽管如此，学习如何用 <strong>{metafor}</strong> 拟合三水平模型仍然很有必要。首先，<strong>{meta}</strong> 在后台也会调用 <strong>{metafor}</strong> 拟合这类模型。其次，本章介绍的 <code>rma.mv</code> 函数用途很广。我们将在第 <a href="#rve">10.4</a> 节看到，它能拟合的模型远不止“简单”的三水平层次模型。 <a href="#fnref50" role="doc-backlink" aria-label="返回脚注 50 的引用处">↩</a></li>
<li id="fn51">Pustejovsky 和 Tipton（<a href="https://doing-meta.guide/references#ref-pustejovsky2021meta">2021</a>）还提供了一棵决策树，帮助判断是否以及何时适合采用 CHE 模型（见<a href="https://link.springer.com/content/pdf/10.1007/s11121-021-01246-3.pdf">图 1</a>）。可以借助这一经验规则判断 CHE 模型所作的假设是否最适合你的数据，或者其他工作模型是否更合理。 <a href="#fnref51" role="doc-backlink" aria-label="返回脚注 51 的引用处">↩</a></li>
<li id="fn52">其中一项假设是残差方差相等，即<strong>同方差性</strong>。要使“经典”的系数方差估计量有效，除了满足其他假设，还需要满足同方差性假设。 <a href="#fnref52" role="doc-backlink" aria-label="返回脚注 52 的引用处">↩</a></li>
<li id="fn53">更确切地说，我们关心的是它的<strong>平方根</strong>，因为这就是系数的<strong>标准误</strong>，即 \(\sqrt{V_{\hat\beta}}={SE}_{\hat\beta}\)。 <a href="#fnref53" role="doc-backlink" aria-label="返回脚注 53 的引用处">↩</a></li>
<li id="fn54">本章讨论Meta分析中的 RVE 时，主要沿用 Hedges、Tipton 和 Jackson（<a href="https://doing-meta.guide/references#ref-hedges2010robust">2010</a>）及其后续论文的符号。 <a href="#fnref54" role="doc-backlink" aria-label="返回脚注 54 的引用处">↩</a></li>
<li id="fn55">在线性回归模型中，<strong>设计矩阵</strong>（或称<strong>模型矩阵</strong>）包含估计回归系数所用的全部<strong>协变量取值</strong>。在最简单的情况下，可以将设计矩阵看作一个<strong>协变量数据框</strong>，在最左侧加上<strong>一列 1</strong>。这一列用于对回归模型的<strong>截距</strong>建模。假设我们的Meta回归包含三个协变量，数据集中的第 4 项研究贡献了三个效应量，那么该研究的设计矩阵可能如下所示。\[\boldsymbol{X}_4 = \begin{bmatrix} 1  &amp; 4.5 &amp; 0 &amp; 2  \\  1  &amp; 7.3 &amp; 1 &amp; 2 \\ 1  &amp; 2.4 &amp; 0 &amp; 2 \end{bmatrix}.\] <a href="#fnref55" role="doc-backlink" aria-label="返回脚注 55 的引用处">↩</a></li>
<li id="fn56">例如，在 Hedges、Tipton 和 Jackson（<a href="https://doing-meta.guide/references#ref-hedges2010robust">2010</a>）最初提出的方法中，由于模型残差很容易得到，便用<strong>模型残差向量与自身的外积</strong>代替 \(\boldsymbol{\Phi}_j\)，即 \(\boldsymbol{\Phi}_j=\boldsymbol{e}_j{\boldsymbol{e}_j}^\top\)。这只是对真实依赖结构的粗略估计，但当Meta分析纳入的研究数量很多时，可以将其作为“最佳猜测”。 <a href="#fnref56" role="doc-backlink" aria-label="返回脚注 56 的引用处">↩</a></li>
<li id="fn57">Hedges、Tipton 和 Jackson（<a href="https://doing-meta.guide/references#ref-hedges2010robust">2010</a>）最初采用了另一种方法，使用简化的对角权重矩阵，近似达到最优效率。 <a href="#fnref57" role="doc-backlink" aria-label="返回脚注 57 的引用处">↩</a></li>
<li id="fn58">CR2 调整矩阵的形式如下。\[\scriptsize \boldsymbol{A}^{\text{CR2}}_j = \boldsymbol{W}_j^{-1/2}\left\{\boldsymbol{W}_j^{-1/2} \left[\boldsymbol{W}_j^{-1}-\boldsymbol{X}_j \left(\sum^J_{j=1}\boldsymbol{X}_j^\top\boldsymbol{W}_j\boldsymbol{X}_j \right)^{-1} \boldsymbol{X}_j^\top \right] \boldsymbol{W}_j^{-1/2}\right\}^{-1/2} \boldsymbol{W}_j^{-1/2}.\]计算时需要求权重矩阵 \(\boldsymbol{W}_j\) 的对称平方根。 <a href="#fnref58" role="doc-backlink" aria-label="返回脚注 58 的引用处">↩</a></li>
<li id="fn59">默认情况下，<code>cont_int</code> 和 <code>coef_test</code> 函数使用经 <strong>Satterthwaite 校正</strong>的自由度（<a href="https://doing-meta.guide/references#ref-tipton2015small2">Tipton 2015</a>）。建议保留这一默认设置。 <a href="#fnref59" role="doc-backlink" aria-label="返回脚注 59 的引用处">↩</a></li>
<li id="fn60">本书使用的 <strong>R</strong> 包 <strong>{wildmeta}</strong> 在这一步采用 <strong>Rademacher</strong> 分布。 <a href="#fnref60" role="doc-backlink" aria-label="返回脚注 60 的引用处">↩</a></li>
<li id="fn61">这一改动会影响 <code>radiation</code> 各水平结果的<strong>呈现方式</strong>。我们会得到三个分别估计的合并效应量，每个水平各有一个。此前得到的则是以其中一个水平为参照组的回归系数。 <a href="#fnref61" role="doc-backlink" aria-label="返回脚注 61 的引用处">↩</a></li>
</ol>
<p><a href="https://doing-meta.guide/citing-this-guide-1">原书推荐引用</a></p>
<p lang="en">Harrer, M., Cuijpers, P., Furukawa, T. A., &amp; Ebert, D. D. (2021). <em>Doing Meta-Analysis with R: A Hands-On Guide.</em> Boca Raton, FL and London: Chapman &amp; Hall/CRC Press. ISBN 978-0-367-61007-4.</p>
</section>
<footer class="page__meta">{% include page__taxonomy.html %}</footer>
</div>
