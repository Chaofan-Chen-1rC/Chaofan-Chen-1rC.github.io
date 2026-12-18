---
title: "Discovering R"
date: 2026-12-18
permalink: /reading-notes/dmar-note-04/
tags:
  - meta-analysis
  - R
  - reading notes
  - book notes
layout: default
---

<div id="main" role="main" markdown="0">
{% include sidebar.html %}
<link rel="stylesheet" href="/assets/reading-notes/dmar-note-01/welcome.css">
<link rel="stylesheet" href="/assets/reading-notes/dmar-note-05/effect-size.css">
<link rel="stylesheet" href="/assets/reading-notes/dmar-note-04/discovering-r.css">
<article class="page dmar-page" id="effects" itemscope itemtype="http://schema.org/CreativeWork" lang="zh-CN">
<div class="page__inner-wrap">
<header class="dmar-text">
  <div>
    <h1 itemprop="headline">2 {{ page.title }}</h1>
    <p class="page__date"><strong><i aria-hidden="true" class="fa fa-fw fa-calendar"></i> Published:</strong> <time itemprop="datePublished" datetime="{{ page.date | date_to_xmlschema }}">{{ page.date | date: "%B %d, %Y" }}</time> <a class="original" href="/assets/pdf/Discovering-R.pdf"><i aria-hidden="true" class="fas fa-file-pdf"></i> 原始 PDF</a></p>
  </div>
  <svg viewBox="0 0 244 110" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8">
    <rect x="4" y="6" width="236" height="98" rx="5"/>
    <path d="M4 21H240 M148 21V104 M148 58H240" opacity=".55"/>
    <g stroke-width="3" stroke-linecap="round">
      <path d="M15 14h.1m7 0h.1m7 0h.1"/>
      <path d="M162 33h16m-16 12h25 M197 33h29m-29 12h19" opacity=".55"/>
      <path class="second" d="M162 90l15-13 14 6 18-14 16 5"/>
      <path d="M18 89h13"/>
    </g>
    <g font-family="Roboto Mono,monospace" font-size="19" fill="currentColor" stroke="none">
      <text x="17" y="47">&gt; sqrt(9)</text>
      <text class="second" x="17" y="73">[1] 3</text>
    </g>
  </svg>
</header>

<nav id="toc" aria-label="本页内容">
<details open>
<summary>本页内容</summary>
<ul id="markdown-toc">
<li><a class="nav-link" href="#learning-r">探索 R</a></li>
<li><a class="nav-link" href="#rstudio">安装 R 和 Rstudio</a></li>
<li><a class="nav-link" href="#packages">Packages</a>
<ul>
<li><a class="nav-link" href="#functions">function 的运作方式</a></li>
<li><a class="nav-link" href="#libraries">安装与载入 packages</a></li>
</ul>
</li>
<li><a class="nav-link" href="#import">数据准备与导入</a>
<ul>
<li><a class="nav-link" href="#spreadsheet">在 Excel 中准备数据</a></li>
<li><a class="nav-link" href="#read-excel">设置工作目录</a></li>
</ul>
</li>
<li><a class="nav-link" href="#wrangling">数据操作</a>
<ul>
<li><a class="nav-link" href="#types"><span>2.5.1</span> 数据类别的转换</a></li>
<li><a class="nav-link" href="#subset"><span>2.5.2</span> 数据取子集</a></li>
<li><a class="nav-link" href="#replace"><span>2.5.3</span> 数据替换</a></li>
<li><a class="nav-link" href="#pipe">Pipe operator</a></li>
<li><a class="nav-link" href="#help">R Documentation</a></li>
<li><a class="nav-link" href="#save"><span>2.5.4</span> Save</a></li>
</ul>
</li>
<li><a class="nav-link" href="#practice">Practice more</a></li>
<li><a class="nav-link" href="#summary">Summary</a></li>
</ul>
</details>
</nav>

<div class="dmar-text" itemprop="text">
<ul>
  <li>学习 <code>R</code> 最好的方式是<em>练习</em>。</li>
  <li>经过一段时间的 <em>练习</em>，最好通过在真实世界中对数据进行一系列预先指定的操作而更好地掌握R。</li>
</ul>
<blockquote><p>你可以进一步的阅读 <em>Hadley Wickham</em> and Garrett Grolemund’s book <em>R for Data Science</em>：<a href="https://r4ds.hadley.nz/">R for Data Science (2e)</a></p></blockquote>
<aside><p><b>S：练习（+真实世界的练习）+ 看书</b></p></aside>

<h2 id="learning-r">本章节，我们将对R语言进行一系列的探索：<a class="anchor" href="#learning-r" aria-label="链接到探索 R"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>在这一章中，我们开始进入R宇宙的旅程。这可能是您第一次接触编程，您可能会感到有点焦虑。这是可以理解的，但没有理由担心。在过去的二十年里，世界各地成千上万的聪明人贡献了各种方法，让R的用户更容易、更方便地使用它。我们还将了解一个非常强大的计算机程序（Rstudio），我们可以使用它来编写和运行R代码，使其变得不那么麻烦。cumbersome</p>
<p>然而，与您以前使用过的其他数据分析程序相比，使用R仍然比较困难。R社区最重要的人物之一Hadley Wickham曾经强调，R与基于图形用户界面（GUI）的统计软件有着根本的不同（Grolemund 2014，前言）。<b>gui允许您通过单击几个按钮来执行数据分析，但是您最终受到开发人员认为重要的功能的限制</b>。</p>
<p>另一方面，<b>R没有这些限制</b>，但可能需要更多的背景知识。像任何语言一样，R需要学习，需要练习才能成为熟练的用户。挫折是令人不快的，但也是这个过程中很自然的一部分。在<a href="/reading-notes/dmar-note-02/#what-to-do-when-you-are-stuck">前言中</a>，你可以找到一个完整的部分，我们描述了一些你可以做的事情，如果你卡住了（最好的现在是问ChatGPT）。</p>
<p>首先，我们要明白，<code>R</code> 不是一个 <em>图形用户界面</em>。</p>
<blockquote><p><em>Graphical User Interface（GUI，图形用户界面）</em>是一种让用户通过图形方式（而不是纯文本命令）与计算机或电子设备进行交互的界面，数据分析通常通过点击一些按钮即可完成，但功能受限于界面提供的选项（开发者认为重要的功能）。</p></blockquote>
<p>其次，<em>R语言</em>绝对是<em>值得学习的</em>（理由太多不赘述）。</p>
<aside><p><b>S：R灵活且功能强大，但难度较大，需要学习。</b></p></aside>

<h2 id="rstudio">安装 <a href="https://cran.r-project.org/">R</a> 和 <a href="https://docs.posit.co/ide/user/download.html">Rstudio</a><a class="anchor" href="#rstudio" aria-label="链接到安装 R 和 Rstudio"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>网络发达，不再赘述安装方法。</p>
<ol>
  <li>第一次打开 R Studio 时，它可能看起来很像图2.1中所示。R Studio 中有三个窗格。在右上角，我们有“环境”窗格，它显示我们在 R 内部定义（即保存）的对象。在右下角，您可以找到“文件”、“绘图”、“包”和“帮助”窗格。此窗格具有多种功能：例如，它用于显示计算机上的文件、显示绘图和已安装的包以及访问帮助页面。然而，R Studio 的核心是左侧，您可以在其中找到控制台。控制台是输入所有 R 代码然后运行的地方。</li>
</ol>
<figure>
  <a href="/assets/reading-notes/dmar-note-04/rstudio.png"><img src="/assets/reading-notes/dmar-note-04/rstudio.png" alt="R Studio 的控制台、环境、文件、绘图、包和帮助窗格" loading="lazy" width="2380" height="1047"></a>
  <figcaption>图 2.1：R Studio 中的窗格。</figcaption>
</figure>

<h2 id="packages">Packages<small>（开始实践部分）</small><a class="anchor" href="#packages" aria-label="链接到Packages"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>首先，通过 <em>R code</em> 安装一些 <em>R packages</em>。</p>
<blockquote><p><code>packages</code> 的存在是R为什么这么强大的原因之一。简单来说：R的核心是package，package的核心是 <code>function</code>，这允许我们使用 <code>function</code> 对我们的数据进行一系列<em>预先定义的操作</em>。</p></blockquote>
<aside><p><strong>在下面的实操中，我们根据这个逻辑反推：先确定我们预先指定的操作是什么，然后确定什么function可以实现这个操作，最后找到内含这个function的package并安装和载入，输入数据和相应的参数给function，function返回我要的结果。</strong></p></aside>

<h3 id="functions">function 的运作方式与使用R的底层逻辑<a class="anchor" href="#functions" aria-label="链接到function 的运作方式"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>R 中 function的定义和数学公式保持一致。对 function 进行编码时，首先写下它的名称，然后加上括号，括号中包含函数的<em>输入</em>和/或<em>参数</em>：</p>
<div class="equation-key">\[f(x)\]</div>
<ol>
  <li>我们预先指定我们想进行的分析：9 的平方根是什么？</li>
  <li>接着，我们找到可实现该功能的函数：<code>sqrt()</code></li>
  <li>只需要提供 9 作为 function 的输入就可以得到结果。</li>
  <li>function 返回我们指定操作的结果。</li>
</ol>
<div class="r-example">
{% highlight r %}
## 1
sqrt(9)

## output
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>[1] 3</samp></pre>
</div>
<aside><p><strong>总的来说，所有 function 遵循同样的底层逻辑：</strong>你提供 function 需要的 parameter 和/或 input，function 为你执行你所期望的计算，并带回相应的output给你。</p></aside>

<h3 id="libraries">安装与载入 packages<small>（确认为我们执行预先指定的操作的相应function包含在哪个/些R packages 后）</small><a class="anchor" href="#libraries" aria-label="链接到安装与载入 packages"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p><strong>首先，安装一些 helpful 的 R packages：</strong>之前先确定我们预先指定的操作是什么</p>
<p>函数： <code>install.packages</code></p>
<ol>
  <li>tidyverse（我要进行数据整理和可视化）
    <blockquote><p>当我们安装 <code>{tidyverse}</code> 包时，它同时为我们提供了 <code>{ggplot2}</code>、<code>{dplyr}</code>、<code>{tidyr}</code>、<code>{readr}</code>、<code>{purrr}</code>、<code>{stringr}</code> 和 <code>{forcats}</code> 包。</p></blockquote>
  </li>
  <li>meta（我要进行meta分析）</li>
  <li>metafor（我要进行meta分析）</li>
  <li><a href="https://dmetar.protectlab.org/">dmetar</a>（我要进行meta分析）</li>
</ol>
<div class="r-example">
{% highlight r %}
install.packages("tidyverse")
install.packages("meta")
install.packages("metafor")
install.packages("devtools")
devtools::install_github("MathiasHarrer/dmetar")
{% endhighlight %}
</div>
<aside><p>⚠️ Do not forget to put the package names into quotation marks <code>(" ")</code> . Otherwise, you will get an error message.</p></aside>
<p><strong>然后，将 R packages 载入进环境中：</strong></p>
<p>函数： <code>library()</code></p>
<div class="r-example">
{% highlight r %}
library(tidyverse) ## manipulate and visualize data
library(meta)      ## Doing meta analysis
library(metafor)   ## Doing meta analysis
library(dmetar)    ## Doing meta analysis
{% endhighlight %}
</div>

<h2 id="import">数据准备与导入<small>（为可实现预先指定操作的function提供<em>输入</em>）</small><a class="anchor" href="#import" aria-label="链接到数据准备与导入"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p><strong>本章关注如何使用</strong><em>R Studio</em> <strong>将数据导入</strong><code>R</code> :</p>
<blockquote><p>你必须明白，数据准备是乏味和耗时的，但你必须经历，因为其对后续的步骤至关重要。</p></blockquote>

<h3 id="spreadsheet">将数据导入 R 前，需要正确的在 <em>Excel</em> 中将数据进行准备：<a class="anchor" href="#spreadsheet" aria-label="链接到在 Excel 中准备数据"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>将要被导入 <code>R</code> 的数据储存在 <code>Excel</code> 中，以下是一些注意事项，当在Excel中准备数据时：</p>
<ol>
  <li>对数据列进行命名，R会自动将首行内容识别为变量名。</li>
  <li>变量名中不能有空格，请使用 <code>_</code> 或 <code>.</code> （例如 “<code>column_name</code>”）。</li>
  <li>变量的排列顺序不重要，只需要确保它们被正确地标记。</li>
  <li>删除过去写入过数据的列或行，因为R可能会将其识别为有（缺失）数据存在而导入它们。</li>
</ol>
<p>在Excel中准备一份<em>规范的数据</em>至关重要，这可以确保<em>下游分析</em>的顺利进行。</p>
<p><strong>让我们从一个</strong><em><a href="https://raw.githubusercontent.com/MathiasHarrer/Doing-Meta-Analysis-in-R/4a1131910e792366e41b9214cabba4c4e1e253b3/data/SuicidePrevention.xlsx">示例数据集</a></em><strong>开始（上面部分的实际操作）：</strong></p>
<p>假设你计划对 <em>自杀预防项目</em> 进行元分析。在你的研究中，你想要关注的 <em>结局指标</em> 是 <em>自杀意念的严重程度</em>（即个人认为、考虑或计划结束生命的程度），通过问卷进行评估。你已经完成了文献筛选和<em>数据提取</em>，现在想要在<code>R</code> 中导入 <em>meta分析数据</em>。</p>
<p><strong>接下来的任务是将包含所有相关数据的 Excel 表格准备好：</strong></p>
<p><em>表 2.1</em> 展示了我们想要导入进 <code>R</code> 的所有数据。在第一行，该表还展示了根据我们 <em>上面列出的规则</em>，如何在 Excel 文件中为各变量列命名。</p>
<blockquote><p><em>上面列出的规则:</em> 变量名中不能有<u><em>空格</em></u>，请使用 <code>_</code> 或 <code>.</code> （例如 “<code>column_name</code>”）。</p></blockquote>
<p><strong>我们可以看到（准备什么内容）：</strong></p>
<ul>
  <li>该电子表格将每项研究列在一行中；</li>
  <li>对于每项研究，干预组和对照组的样本量（n）、平均值和标准差（SD）都包含在内。这是计算效应量所需的结果数据，我们将在第 3 章详细讨论；
    <blockquote><p><em>第3章：</em><a href="https://chaofan-chen-1rc.github.io/reading-notes/dmar-note-05/">https://chaofan-chen-1rc.github.io/reading-notes/dmar-note-05/</a></p></blockquote>
  </li>
  <li>接下来的三列包含我们稍后作为元分析一部分想要分析的变量（调节变量 or 亚组分析）。</li>
</ul>
<figure>
  <a href="/assets/reading-notes/dmar-note-04/table-2-1.png"><img src="/assets/reading-notes/dmar-note-04/table-2-1.png" alt="自杀预防项目数据表，按研究列出干预组和对照组的样本量、平均值、标准差及亚组变量" loading="lazy" width="1311" height="556"></a>
  <figcaption>表 2.1: The suicide prevention dataset.</figcaption>
</figure>
<p><strong>当Excel 表格准备好后，我们想将数据导入 R ，首先需要设置</strong> <em>工作目录</em>，也就是一个文件夹，所有的<em>原始数据</em>和<em>输出结果</em>都被保存在里面，以保证 R 可以读取里面的数据进行分析并输出结果进里面。</p>

<h3 id="read-excel">设置工作目录的方法是：<a class="anchor" href="#read-excel" aria-label="链接到设置工作目录"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<figure>
  <a href="/assets/reading-notes/dmar-note-04/files.png"><img src="/assets/reading-notes/dmar-note-04/files.png" alt="在 Files 窗格按红色箭头打开目标文件夹" loading="lazy" width="1164" height="910"></a>
</figure>
<figure>
  <a href="/assets/reading-notes/dmar-note-04/working-directory.png"><img src="/assets/reading-notes/dmar-note-04/working-directory.png" alt="在 More 菜单中选择 Set As Working Directory" loading="lazy" width="1162" height="910"></a>
</figure>
<h4>1. GUI操作</h4>
<p>Then，点击相应的Excel，点击import dataset…紧接着import：</p>
<figure>
  <a href="/assets/reading-notes/dmar-note-04/import.png"><img src="/assets/reading-notes/dmar-note-04/import.png" alt="RStudio 导入工作簿时的预览窗口，红色箭头指向 Import" loading="lazy" width="2296" height="1291"></a>
</figure>
<h4>2. 也可使用代码块进行导入，代码如下：</h4>
<div class="r-example">
{% highlight r %}
library(openxlsx)
SuicidePrevention <- read.xlsx("SuicidePrevention.xlsx")
View(SuicidePrevention)
{% endhighlight %}
</div>
<p>然后，数据集应该在右上角的 <code>Environment</code> 中以“<code>SuicidePrevention</code>”的名称列出，这意味着你的数据现在<u>已经被加载进R环境</u>，并且可以被R代码调用。</p>
<p>我们在这里导入的表格数据集在R中称为数据框（<code>data.frame</code>），其包含行与列，类似于<code>Excel</code> 的 <code>Spreadsheet</code>。</p>
<p><strong>对于一个很棒的分析，应该将教程流程进行反推，明白所有的前置条件是什么，然后再推回去：</strong></p>
<ol>
  <li>Excel准备：内容是什么（以便有可用 <em>输入</em> 执行预先指定的操作）；数据格式是什么？（成功导入数据的前提）</li>
  <li>导入数据：工作目录的设置。</li>
  <li><b><a href="#wrangling">数据操作（下面）</a></b></li>
  <li>确定预先制定的操作，找到实现这个操作的function，最后找到内含这个function的package并安装和载入，输入数据（先前准备并导入的Excel数据）和相应的参数给function，function返回我要的结果。</li>
</ol>

<h2 id="wrangling">数据操作<a class="anchor" href="#wrangling" aria-label="链接到数据操作"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>指（使用<u><code>Tidyverse</code> 狗头</u>）对数据进行各种处理、转换、整合等操作的过程。</p>
<p><strong>已经做了什么？</strong></p>
<ul>
  <li>我们对数据进行了准备（根据 <code>R</code> 所定义的规则在 <code>Excel</code> 中准备数据）</li>
  <li>我们将数据导入进了 <code>R</code> 作为 <code>data.frame</code> 待后续使用。</li>
</ul>
<p><strong>现在我们要做的是 —— 对导入进</strong> <code>R</code> <strong>的数据进行一系列的数据操作：</strong></p>
<blockquote><p>数据整理（Data wrangling）：将数据从一种原始数据形式转换和映射到另一种格式的过程，旨在使其更适合于各种下游用途，如可视化和分析。</p></blockquote>
<p>科学家会花费大量的时间在数据整理上，即将untidy的数据转换为tidy的数据，以便更好的进行后续的分析与可视化。</p>
<p><strong>如何实现 Data wrangling？</strong></p>
<p>R包 <code>{tidyverse}</code> 的 function 为数据整理提供了一个出色的 <em>工具箱</em>。</p>

<h3 id="types"><span>2.5.1</span> 数据类别的转换<a class="anchor" href="#types" aria-label="链接到数据类别的转换"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p><strong>当将数据导入后，我们第一步应该做什么？</strong></p>
<p><strong>观测数据（and Tidy your data），</strong>使用 <code>{tidyverse}</code> 包的 <code>glimpse()</code> function looks like：（其实<code>str()</code> 更好(*/ω＼*)）</p>
<div class="r-example">
{% highlight r %}
glimpse(SuicidePrevention)
{% endhighlight %}
</div>
<figure>
  <a href="/assets/reading-notes/dmar-note-04/glimpse.png"><img src="/assets/reading-notes/dmar-note-04/glimpse.png" alt="glimpse(SuicidePrevention) 的原始输出，9 行、10 列及各列数据类型" loading="lazy" width="1360" height="442"></a>
</figure>
<p><strong>现在，</strong>我们看到，<code>glimpse</code> function为我们提供了存储在数据集中的每一列数据类型的详细信息。有不同的缩写表示不同类型的数据。在R语言中，它们被称为<em>类</em>：</p>
<ul>
  <li><code>&lt;num&gt;</code> 代表 数值型。这是所有以数字形式存储的数据（例如：1.02）。</li>
  <li><code>&lt;chr&gt;</code> 代表 字符型。这是所有以文字形式存储的数据。</li>
  <li><code>&lt;log&gt;</code> 代表 逻辑型。这些变量是二元的，意味着它们表示某个条件是否成立，其取值为 <code>TRUE</code> 或 <code>FALSE</code>。</li>
  <li><code>&lt;factor&gt;</code> 代表 因子型。因子是以数字形式存储的，每个数字表示变量的一个不同水平。例如，变量的可能因子水平可以是：<em>1 = “低”</em>、<em>2 = “中”</em>、<em>3 = “高”</em>。</li>
</ul>
<p><strong>我们还可以使用</strong> <code>class</code> <strong>function 来检查列的类别。</strong>我们可以通过在列名前加上 $ operator 直接访问数据框中的列，然后加上列名。让我们来试一下。首先，让 R 为我们提供列 n.e 中的数据。之后，我们检查该列的类别：</p>
<div class="r-example">
{% highlight r %}
SuicidePrevention$n.e
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [1] "90"  "77"  "30"  "64"  "50"  "109" "60"  "40"  "51"</samp></pre>
{% highlight r %}
class(SuicidePrevention$n.e)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [1] "character"</samp></pre>
</div>
<p><strong>我们看到，</strong>包含干预组的样本量的列 n.e 具有 " <code>character</code> " 特征。但是等等，这是错误的类！在导入过程中，该列被错误地归类为字符变量，而它实际上应该是 “numeric”。这对进一步的分析步骤有影响。例如，如果我们想计算平均样本量，我们会得到这样的警告：</p>
<div class="r-example">
<span class="prompt">&gt; </span>
{% highlight r %}
mean(SuicidePrevention$n.e)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>[1] NA
警告信息:
In mean.default(SuicidePrevention$n.e) : 参数不是数值也不是逻辑值：返回NA</samp></pre>
</div>
<aside><p><strong>咋办！？</strong></p></aside>
<p><strong>为了使我们的数据集可用，我们通常在观测完数据后必须先将列转换为正确的类：</strong>（也就是str()之后立马转换数据储存形式，省的后面一堆麻烦事儿，就像上面…）</p>
<p>我们可以使用一组都以 <code>“as.”</code> 开头的函数：</p>
<ul>
  <li><code>as.numeric</code></li>
  <li><code>as.character</code></li>
  <li><code>as.logical</code></li>
  <li><a href="https://search.r-project.org/R/refmans/base/html/factor.html"><code>as.factor</code></a></li>
</ul>
<p><strong>让我们来看几个例子：</strong></p>
<ul>
  <li>在之前 <code>glimpse</code> function 的输出中，我们看到有几列被赋予了 character 类型，而它们应该是numeric 类型的；</li>
  <li>我们看到出版年份 pubyear 具有类 <code>&lt;dbl&gt;</code>。这代表双精度，意味着列是一个数字向量。在R中使用 double 和 numeric 来引用数值数据类型是一个历史遗留问题。然而，这通常没有实际的差异，<em>无需在意</em>。</li>
</ul>
<p>注意，<em>类</em>被错误的标记可能会导致下游问题，怎么办呢？</p>
<p>我们在此例中使用 <code>as.numeric()</code> function 将类别转换为 numeric：</p>
<p>我们为函数提供要更改的列，然后使用赋值操作符（&lt;-）将输出保存回原始位置。这将生成以下代码：</p>
<blockquote><p>在前面的章节已经提到，我们想执行预先计划的分析，只需要先找到可实现该功能的 function，确定其属于哪个 R 包，安装和加载，调用该函数，接着给该函数进入参数和信息即可。</p></blockquote>
<div class="r-example">
{% highlight r %}
SuicidePrevention$n.e <- as.numeric(SuicidePrevention$n.e)
SuicidePrevention$mean.e <- as.numeric(SuicidePrevention$mean.e)
SuicidePrevention$sd.e <- as.numeric(SuicidePrevention$sd.e)
SuicidePrevention$n.c <- as.numeric(SuicidePrevention$n.c)
SuicidePrevention$mean.c <- as.numeric(SuicidePrevention$mean.c)
SuicidePrevention$sd.c <- as.numeric(SuicidePrevention$sd.c)
{% endhighlight %}
</div>
<h4>为了进行亚组分析，将变量编码为因子类型：</h4>
<p>我们还可以在输出中看到 age_group 和 control（数据中的子组）被编码为字符。然而，在现实中，将它们编码为因子更合适，每个因子有两个水平。我们可以用 <code>as.factor</code> 函数来改变类：</p>
<div class="r-example">
{% highlight r %}
SuicidePrevention$age_group <- as.factor(SuicidePrevention$age_group)
SuicidePrevention$control <- as.factor(SuicidePrevention$control)
{% endhighlight %}
</div>
<p>使用 <code>levels</code> 和 <code>nlevels</code> function，我们还可以查看<em>因子标签</em>和<em>因子中的层数</em>：</p>
<div class="r-example">
{% highlight r %}
levels(SuicidePrevention$age_group)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [1] "general"     "older adult"</samp></pre>
{% highlight r %}
nlevels(SuicidePrevention$age_group)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [1] 2</samp></pre>
</div>
<p>通过 <code>levels</code> function 改变因子的 <em>标签</em>：</p>
<p>在R中实现该目的，需要使用 <code>c</code> funtion，这个 function 可以将两个或多个单词或数字连接在一起并创建一个元素。让我们试一下：</p>
<p>1. 先将新的因子标签储存进一个元素中：</p>
<div class="r-example">
{% highlight r %}
new.factor.levels <- c("gen", "older")
new.factor.levels
{% endhighlight %}
</div>
<p>2. 很好，现在可以使用新创建的 <code>new.factor.levels</code> 对象，并将其分配给 <code>age_group</code> 列的因子标签：</p>
<div class="r-example">
{% highlight r %}
levels(SuicidePrevention$age_group) <- new.factor.levels
{% endhighlight %}
</div>
<p>3. 让我们检查一下重命名是否成功：</p>
<div class="r-example">
{% highlight r %}
SuicidePrevention$age_group
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [1] gen   older gen   gen   gen   gen   gen   older older
## Levels: gen older</samp></pre>
</div>
<aside><p>注意，对 factor 进行新的 level 赋值时，一定要先将变量列转换为 factor 类别进行储存。</p></aside>
<h4>为了进行亚组分析，将变量编码为逻辑类型：</h4>
<p>还可以使用 <code>as.logical</code> 创建逻辑。假设我们想重新编码 <code>pubyear</code> 列，以便它只显示2009年之后发表的研究。要做到这一点，我们必须通过代码定义一个是/否规则。我们可以使用“大于或等于”操作符 <code>&gt;=</code> 来完成此操作，然后将其用作 <code>as.logical</code> function 的输入。</p>
<div class="r-example">
{% highlight r %}
SuicidePrevention$pubyear
as.logical(SuicidePrevention$pubyear >= 2010)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [1] FALSE  TRUE FALSE  TRUE FALSE FALSE  TRUE  TRUE  TRUE</samp></pre>
{% highlight r %}
SuicidePrevention$pubyear.factor <- as.logical(SuicidePrevention$pubyear >= 2010)
class(SuicidePrevention$pubyear.factor)
SuicidePrevention$pubyear.factor <- as.factor(SuicidePrevention$pubyear.factor)
levels(SuicidePrevention$pubyear.factor)
nlevels(SuicidePrevention$pubyear.factor)
new.pubfac.levels <- c("less than 2010", "2010 or later")
new.pubfac.levels
levels(SuicidePrevention$pubyear.factor) <- new.pubfac.levels
levels(SuicidePrevention$pubyear.factor)
{% endhighlight %}
</div>

<h3 id="subset"><span>2.5.2</span> 数据取子集<a class="anchor" href="#subset" aria-label="链接到数据取子集"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>The <code>$</code> operator 可以取 <code>data.frame</code> 的 <code>column</code></p>
<p><strong>但是：</strong></p>
<img class="pointer" src="/assets/reading-notes/dmar-note-04/pointer.png" alt="" loading="lazy" width="48" height="48">
<p><strong>the square bracket 也很常用：</strong><code>data.frame[rows, columns]</code>，仅使用dataframe 特定的行和列参数，即可取出相应的数据子集：</p>
<div class="r-example">
{% highlight r %}
SuicidePrevention[2,]
{% endhighlight %}
<pre class="output" aria-label="R 输出" tabindex="0"><samp>##      author n.e mean.e sd.e n.c mean.c sd.c pubyear age_group         control
##  2 DeVries et al.  77  16.21 5.35  69  20.13 7.43    2019     older no intervention</samp></pre>
</div>
<p><strong>我们可以更具体地告诉R我们只想要第二行第一列的信息：</strong></p>
<div class="r-example">
{% highlight r %}
SuicidePrevention[2, 1]
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [1] "DeVries et al."</samp></pre>
</div>
<p><strong>为了选择特定的切片，我们必须再次使用</strong> <em>concatenate (c)</em> 函数。例如，如果我们想提取第2行和第3行以及第4列和第6列，我们可以使用以下代码：</p>
<div class="r-example">
{% highlight r %}
SuicidePrevention[c(2,3), c(4,6)]
{% endhighlight %}
<pre class="output" aria-label="R 输出" tabindex="0"><samp>##   sd.e mean.c
## 2 5.35  20.13
## 3 0.87   3.13</samp></pre>
</div>
<p><strong>对于取列子集，我们不仅可以提供列序号</strong>，通常情况下，我们知道列的相应变量名，直接在列的参数位置输入列名进行相应提取：</p>
<div class="r-example">
{% highlight r %}
SuicidePrevention[, c("author", "control")]
{% endhighlight %}
<pre class="output" aria-label="R 输出" tabindex="0"><samp>##            author         control
## 1    Berry et al.             WLC
## 2  DeVries et al. no intervention
## 3  Fleming et al. no intervention
## 4    Hunt &amp; Burke             WLC
## 5 McCarthy et al.             WLC
## 6   Meijer et al. no intervention
## 7   Rivera et al. no intervention
## 8  Watkins et al. no intervention
## 9  Zaytsev et al. no intervention</samp></pre>
</div>
<p><strong>另一种可能性是根据行值筛选数据集</strong>。我们可以使用 filter 函数来做到这一点。在函数中，我们需要指定数据集名称，以及filter 的逻辑。一个相对简单的例子是filter 所有n.e 等于或小于50 的研究：</p>
<div class="r-example">
{% highlight r %}
filter(SuicidePrevention, n.e <= 50)
{% endhighlight %}
<pre class="output" aria-label="R 输出" tabindex="0"><samp>##            author n.e mean.e sd.e n.c mean.c sd.c pubyear age_group
## 1  Fleming et al.  30   3.01 0.87  30   3.13 1.23    2006       gen
## 2 McCarthy et al.  50   4.54 2.75  50   5.61 2.66    1997       gen
## 3  Watkins et al.  40   7.10 0.76  40   7.38 1.41    2015     older
##           control
## 1 no intervention
## 2             WLC
## 3 no intervention</samp></pre>
</div>
<p><strong>但也可以按名字 filter。</strong>假设我们想要提取 Meijer 和 Zaytsev 两位作者的研究。为此，我们必须使用 <code>%in%</code> operator 和 <code>c</code> 函数定义 filter 逻辑：</p>
<div class="r-example">
{% highlight r %}
filter(SuicidePrevention, author %in% c("Meijer et al.",
"Zaytsev et al."))
{% endhighlight %}
<pre class="output" aria-label="R 输出" tabindex="0"><samp>##           author n.e mean.e sd.e n.c mean.c  sd.c pubyear age_group
## 1  Meijer et al. 109  15.11 4.63 111  16.46  5.39    2000       gen
## 2 Zaytsev et al.  51  23.74 7.24  56  24.91 10.65    2014     older
##           control
## 1 no intervention
## 2 no intervention</samp></pre>
</div>
<p><strong>不想看见他俩也行，只需要添加</strong> <code>!</code> <strong>：</strong></p>
<div class="r-example">
{% highlight r %}
filter(SuicidePrevention, !author %in% c("Meijer et al.",
"Zaytsev et al."))
{% endhighlight %}
</div>

<h3 id="replace"><span>2.5.3</span> 数据替换（先索引，后赋值）<a class="anchor" href="#replace" aria-label="链接到数据替换"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p><strong>在</strong> <code>R</code> <strong>中可以对特定索引的数据进行切换</strong>，why we dont use the excel spreadsheet to change those of values?</p>
<div class="r-example">
{% highlight r %}
SuicidePrevention[2, "pubyear"] <- 2018
SuicidePrevention[2, "pubyear"]
{% endhighlight %}
</div>
<p>我们索引位置 使用 assignment 符 <code>&lt;-</code> 进行数据替换。</p>
<p><strong>统一对数据集进行批量操作：</strong></p>
<div class="r-example">
{% highlight r %}
SuicidePrevention$mean.e + 5
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [1] 19.98 21.21  8.01 24.32  9.54 20.11  8.44 12.10 28.74</samp></pre>
</div>
<p><strong>Do caculations：（其实使用metafor <a href="https://wviechtb.github.io/metafor/reference/escalc.html">escalc</a> func就可以）</strong></p>
<p><strong>md：</strong></p>
<div class="r-example">
{% highlight r %}
SuicidePrevention$mean.e - SuicidePrevention$mean.c
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [1] -0.56 -3.92 -0.12 -0.90 -1.07 -1.35  0.02 -0.28 -1.17</samp></pre>
</div>
<p>we want to use this mean difference later on, we need to save it as an extra data column called md：</p>
<div class="r-example">
{% highlight r %}
md <- SuicidePrevention$mean.e - SuicidePrevention$mean.c
{% endhighlight %}
</div>
<div class="r-example">
{% highlight r %}
SuicidePrevention$md <- SuicidePrevention$mean.e - SuicidePrevention$mean.c
{% endhighlight %}
</div>
<figure>
  <a href="/assets/reading-notes/dmar-note-04/md.png"><img src="/assets/reading-notes/dmar-note-04/md.png" alt="原数据框中以红框和箭头标出的 SuicidePrevention$md 列" loading="lazy" width="1383" height="703"></a>
</figure>

<h3 id="pipe">Pipe operator<a class="anchor" href="#pipe" aria-label="链接到Pipe operator"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>In R，Pipe are written as <code>%&gt;%</code></p>
<blockquote><p>Pipes essentially allow us to apply a function to an object <em>without having to specify the object name directly in the function call</em> .</p></blockquote>
<p><strong>举个栗子，caculate mean sample size：</strong></p>
<div class="r-example">
{% highlight r %}
SuicidePrevention$n.c %>%
mean()
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [1] 64</samp></pre>
</div>
<p>The special strength of pipes comes from the fact that <em>they allow us to chain many functions together</em>.</p>
<p>求大于2009年以后研究的 squre root of the mean control sample size</p>
<p><strong>Pipes let us do this conveniently in one step：</strong></p>
<div class="r-example">
{% highlight r %}
## 管道符的chain操作，集成一系列的function call
SuicidePrevention %>%
  filter(pubyear > 2009) %>%
  pull(n.c) %>%
  mean() %>%
  sqrt()
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>## [1] 7.615773</samp></pre>
</div>
<aside><p>the <a href="https://dplyr.tidyverse.org/reference/pull.html"><code>pull</code></a> function. This function can be seen as an equivalent of the <code>$</code> operator that we can use in pipes.</p></aside>
<p>It simply “pulls out” the variable we specify in the function like <code>n.c</code>，这会使得管道下游调用我们pull后pipe的information。</p>

<h3 id="help"><span id="help-save">Accessing the R Documentation</span><a class="anchor" href="#help" aria-label="链接到R Documentation"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>it is <code>impossible</code> to remember how all functions are used correctly!!!</p>
<div class="r-example">
<p><a href="https://ggplot2.tidyverse.org/reference/theme.html">查看帮助文档</a></p>
{% highlight r %}
?theme
{% endhighlight %}
</div>
<aside><p>The R documentation of a function usually at least contains a <code>Usage</code> , <code>Arguments</code> and <code>Examples</code> section. 有助于理解特定 <em>function call</em> 的用法。</p></aside>

<h3 id="save"><span>2.5.4</span> Save<a class="anchor" href="#save" aria-label="链接到Save"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<h4>1. 保存.rda</h4>
<div class="r-example">
{% highlight r %}
save(SuicidePrevention, file = "suicideprevention.rda")
{% endhighlight %}
</div>
<h4>2. 写出.csv（方便下次直接load environment中的数据）</h4>
<div class="r-example">
{% highlight r %}
write.csv(SuicidePrevention, file = "suicideprevention.csv")
{% endhighlight %}
</div>
<h4>3. 保存excel</h4>
<div class="r-example">
{% highlight r %}
library(writexl)

## 创建示例数据
df <- data.frame(
Name = c("Tom", "Lucy", "Jack"),
Score = c(90, 85, 88)
)

write_xlsx(df, "output.xlsx") ## 保存为 Excel 文件
{% endhighlight %}
</div>
<h4>4. 保存 R workspace</h4>
<figure>
  <a href="/assets/reading-notes/dmar-note-04/workspace.png"><img src="/assets/reading-notes/dmar-note-04/workspace.png" alt="RStudio 的 Environment 窗格和保存工作区图标" loading="lazy" width="436" height="474"></a>
</figure>

<h2 id="practice">Practice more<a class="anchor" href="#practice" aria-label="链接到Practice more"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p><strong>首先创建一个模拟dataset用于练习数据操作：</strong></p>
<div class="r-example">
{% highlight r %}
#data manipulation exercises
data <- data.frame("Author" = c("Jones", "Goldman", "Townsend",
"Martin", "Rose"),
                   "TE" = c(0.23, 0.56, 0.78, 0.23, 0.33),
                   "seTE" = c(0.324, 0.235, 0.394, 0.275, 0.348),
                   "subgroup" = c("one", "one", "two", "two", "three"))
{% endhighlight %}
</div>
<p><strong>瞥一眼生成的dataset：</strong></p>
<div class="r-example">
<span class="prompt">&gt; </span>
{% highlight r %}
glimpse(data)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>Rows: 5
Columns: 4
$ Author   &lt;chr&gt; "Jones", "Goldman", "Townsend", "Martin", "Rose"
$ TE       &lt;dbl&gt; 0.23, 0.56, 0.78, 0.23, 0.33
$ seTE     &lt;dbl&gt; 0.324, 0.235, 0.394, 0.275, 0.348
$ subgroup &lt;chr&gt; "one", "one", "two", "two", "three"</samp></pre>
</div>
<p><strong>Here are the exercises for this data set.</strong></p>
<ol lang="en">
  <li>Show the variable <code>Author</code> .</li>
  <li>Convert <code>subgroup</code> to a factor.</li>
  <li>Select all the data of the “Jones” and “Martin” study.</li>
  <li>Change the name of the study “Rose” to “Bloom”.</li>
  <li>Create a new variable <code>TE_seTE_diff</code> by subtracting <code>seTE</code> from <code>TE</code> . Save the results in <code>data</code> .</li>
  <li>Use a pipe to (1) filter all studies in <code>subgroup</code> “one” or “two”, (2) select the variable <code>TE_seTE_diff</code> , (3) take the mean of the variable, and then apply the <a href="https://search.r-project.org/R/refmans/base/html/Log.html"><code>exp</code></a> function to it. Access the R documentation to find out what the <code>exp</code> function does.</li>
</ol>

<h2 id="summary">Summary<a class="anchor" href="#summary" aria-label="链接到Summary"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<ul lang="en">
  <li>R has become one of the most powerful and frequently used statistical programming languages in the world.</li>
  <li>R is not a computer program with a graphical user interface and pre-defined functionality. It is a full programming language to which people all around the world can contribute freely available add-ons, so-called packages.</li>
  <li>R Studio is a computer program which allows us to use R for statistical analyses in a convenient way.</li>
  <li>The fundamental building blocks of R are functions. Many of these functions can be imported through packages which we can install from the internet.</li>
  <li>Functions can be used to import, manipulate, analyze and save data using R.</li>
</ul>
<p><strong>实践部分最重要的是：</strong></p>
<ol>
  <li>导入数据进入R：因为需要将原始数据集进行预先指定的操作，也就是将导入后的数据集进入函数。</li>
  <li>安装与载入包：因为需要包内的function执行操作。</li>
  <li>确定好在R内进行数据的分析的底层逻辑，一切都遵循该逻辑进行。</li>
  <li>要具有发散思维，这些知识如何被我应用在真实世界？（讲课 和 科学研究）</li>
</ol>
<p class="chapter-links"><a href="https://doing-meta.guide/discovering-r">原书第 2 章</a><a href="/reading-notes/dmar-note-05/">3 Effect Size →</a></p>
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
