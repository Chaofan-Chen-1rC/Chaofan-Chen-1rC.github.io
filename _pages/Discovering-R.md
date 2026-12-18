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
<style>
  #effects .original { white-space:nowrap; margin-left:.7em }
  #effects table { width:100% }
  #effects :is(th,td) { padding-inline:.45em }
  #effects figure img { max-width:100%; margin-inline:auto }
  #effects .dmar-text pre :is(code,samp) { overflow-wrap:anywhere }
  @container (max-width:550px) {
    #effects h1 { font-size:clamp(24px,8.1cqi,36px) }
    #effects .original { display:block; margin:4px 0 0 }
    #effects .page__date strong { font-size:0 }
    #effects .page__date i { font-size:.94em }
    #effects .page__date strong i { font-size:.82rem }
    #effects :is(th,td) { padding-inline:.23em }
    #effects table { font-size:clamp(12px,3.35cqi,14px) }
  }
</style>
<article class="page dmar-page" id="effects" itemscope itemtype="http://schema.org/CreativeWork" lang="zh-CN">
<div class="page__inner-wrap">
<header class="dmar-text">
  <div>
    <h1 itemprop="headline">{{ page.title }}</h1>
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
<li><a class="nav-link" href="#learning-r"><span>1</span>初学 R</a>
</li>
<li><a class="nav-link" href="#rstudio"><span>2</span>认识 RStudio</a>
</li>
<li><a class="nav-link" href="#packages"><span>3</span>函数与 R 包</a>
<ul>
<li><a class="nav-link" href="#functions"><span>3.1</span>函数的输入与输出</a></li>
<li><a class="nav-link" href="#libraries"><span>3.2</span>安装和载入 R 包</a></li>
</ul>
</li>
<li><a class="nav-link" href="#import"><span>4</span>数据准备与导入</a>
<ul>
<li><a class="nav-link" href="#spreadsheet"><span>4.1</span>准备 Excel 工作表</a></li>
<li><a class="nav-link" href="#read-excel"><span>4.2</span>导入工作簿</a></li>
</ul>
</li>
<li><a class="nav-link" href="#wrangling"><span>5</span>数据操作</a>
<ul>
<li><a class="nav-link" href="#types"><span>5.1</span>检查和转换数据类型</a></li>
<li><a class="nav-link" href="#subset"><span>5.2</span>提取子集</a></li>
<li><a class="nav-link" href="#replace"><span>5.3</span>替换数据与计算均值差</a></li>
<li><a class="nav-link" href="#pipe"><span>5.4</span>管道符 %&gt;%</a></li>
</ul>
</li>
<li><a class="nav-link" href="#help-save"><span>6</span>查帮助与保存数据</a>
<ul>
<li><a class="nav-link" href="#help"><span>6.1</span>查阅函数文档</a></li>
<li><a class="nav-link" href="#save"><span>6.2</span>保存数据与工作区</a></li>
</ul>
</li>
<li><a class="nav-link" href="#practice"><span>7</span>动手练习</a>
</li>
<li><a class="nav-link" href="#summary"><span>8</span>小结</a></li>
</ul>
</details>
</nav>

<div class="dmar-text" itemprop="text">
<blockquote>
  <p>学习 R 最好的方式是练习。</p>
  <p>给自己一个具体的问题，拿一份真实的数据，从头到尾做一遍。</p>
</blockquote>

<h2 id="learning-r"><span>1</span> 初学 R<a class="anchor" href="#learning-r" aria-label="链接到初学 R"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>第一次接触编程，面对空白的控制台，难免有点焦虑。用惯了统计软件的人，可能更习惯打开数据、勾选变量、点几下按钮，就得到一张结果表。</p>
<p>这就是图形用户界面（Graphical User Interface，GUI）的便利。能选什么，取决于开发者把哪些功能放进了菜单。Hadley Wickham 在 Grolemund（2014）的前言里谈到了这种差别。R 是一门编程语言，我们可以自己把几个操作组合起来，也可以使用其他人写好的函数。</p>
<p>过去二十多年里，世界各地的使用者为 R 写了许多工具。用起来灵活，学起来也确实需要时间。卡住了可以翻翻前言里的<a href="/reading-notes/dmar-note-02/#what-to-do-when-you-are-stuck">遇到困难时怎么办</a>，我现在也会拿着报错去问 ChatGPT。</p>
<aside>
  <p><strong>我的学习方法</strong>　练习，拿真实数据再练习，遇到问题再去看书。</p>
  <p><a href="https://doing-meta.guide/discovering-r">原书第 2 章</a>　·　<a href="https://r4ds.hadley.nz/">延伸阅读 <em>R for Data Science</em>（第 2 版）</a></p>
</aside>

<h2 id="rstudio"><span>2</span> 认识 RStudio<a class="anchor" href="#rstudio" aria-label="链接到认识 RStudio"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>装好 <a href="https://cran.r-project.org/">R</a> 和 <a href="https://docs.posit.co/ide/user/download.html">RStudio</a> 后，先打开 RStudio。第一次使用时，窗口布局可能和图 2.1 很像。</p>
<figure>
  <a href="/assets/reading-notes/dmar-note-04/rstudio.png"><img src="/assets/reading-notes/dmar-note-04/rstudio.png" alt="RStudio 初始界面。左侧是控制台，右上方是环境，右下方是文件、绘图、包和帮助。" width="2380" height="1047"></a>
  <figcaption>图 2.1　RStudio 的三个窗格。点击图片可放大查看。</figcaption>
</figure>
<dl>
  <dt>左侧</dt><dd>在 <strong>Console</strong> 输入并运行 R 代码，紧接着就能看到返回的结果。</dd>
  <dt>右上</dt><dd><strong>Environment</strong> 列出当前环境里已经创建的对象，稍后导入的数据也会出现在这里。</dd>
  <dt>右下</dt><dd>在 <strong>Files</strong> 查看文件，在 <strong>Plots</strong> 查看图形，在 <strong>Packages</strong> 查看已安装的包，在 <strong>Help</strong> 查阅帮助。</dd>
</dl>

<h2 id="packages"><span>3</span> 函数与 R 包<a class="anchor" href="#packages" aria-label="链接到函数与 R 包"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>我习惯从分析目标往回想。我要对数据做什么？哪个函数能做这件事？它在哪个包里？找到函数后，再看它需要什么输入、有哪些参数，以及会返回什么结果。</p>

<h3 id="functions"><span>3.1</span> 函数的输入与输出<a class="anchor" href="#functions" aria-label="链接到函数的输入与输出"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>举个最简单的例子，9 的算术平方根是多少？把函数写成 \(f(x) = \sqrt{x}\)，代入 9。在 R 里，先写函数名 <code>sqrt</code>，再把输入放进括号。</p>
{% highlight r %}
sqrt(9)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>[1] 3</samp></pre>
<p>函数返回了 3。换成实际分析，输入可以是一整列样本量，输出可以是这列数据的平均值。</p>

<h3 id="libraries"><span>3.2</span> 安装和载入 R 包<a class="anchor" href="#libraries" aria-label="链接到安装和载入 R 包"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>整理和可视化数据会用到 <code>tidyverse</code>，其中包括 <code>ggplot2</code>、<code>dplyr</code>、<code>tidyr</code>、<code>readr</code>、<code>purrr</code>、<code>stringr</code> 和 <code>forcats</code>。后面的 Meta 分析还会用到 <code>meta</code>、<code>metafor</code> 和 <code>dmetar</code>。</p>
<h4>第一次使用时安装</h4>
<p>在 <code>install.packages()</code> 中，包名要放在引号里。这里先安装 <code>devtools</code>，再用它从 GitHub 安装<a href="https://dmetar.protectlab.org/">原书配套的 dmetar 包</a>。</p>
{% highlight r %}
install.packages("tidyverse")
install.packages("meta")
install.packages("metafor")
install.packages("devtools")
devtools::install_github(
  "MathiasHarrer/dmetar"
)
{% endhighlight %}
<h4>开始新的 R 会话时载入</h4>
{% highlight r %}
library(tidyverse)
library(meta)
library(metafor)
library(dmetar)
{% endhighlight %}
<p>本章的数据整理用到 <code>tidyverse</code>。读写 Excel 的两个包 <code>openxlsx</code> 和 <code>writexl</code> 也可以用上面的方法安装。</p>

<h2 id="import"><span>4</span> 数据准备与导入<a class="anchor" href="#import" aria-label="链接到数据准备与导入"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>假设我们要对自杀预防项目做 Meta 分析，关注的结局是问卷测量的自杀意念严重程度。现在已经完成了文献筛选和数据提取。打开 Excel，第一行该写些什么？</p>

<h3 id="spreadsheet"><span>4.1</span> 准备 Excel 工作表<a class="anchor" href="#spreadsheet" aria-label="链接到准备 Excel 工作表"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<ol>
  <li>首行写列名，导入时让 R 把这一行识别为变量名。</li>
  <li>列名尽量不用空格。可以用下划线或点分隔单词，例如 <code>column_name</code> 和 <code>mean.e</code>。</li>
  <li>列的顺序可以调整，但每一列都要标记清楚。</li>
  <li>清理以前填过数据、现在已经不用的行和列，避免导入多余的空行和空列。</li>
</ol>
<p>这份练习数据中，<strong>一行对应一项研究</strong>。每组各记录样本量（n）、均值（mean）和标准差（SD）。后缀 <code>.e</code> 表示干预组，<code>.c</code> 表示对照组。<a href="/reading-notes/dmar-note-05/#md-data">第 3 章 Effect Size</a> 介绍了计算均值差需要哪些数据。</p>
<h4>表 2.1　自杀预防项目的研究数据</h4>
<table aria-label="表 2.1 两组的样本量、均值与标准差">
  <thead><tr><th scope="col">author</th><th scope="col">n.e</th><th scope="col">mean.e</th><th scope="col">sd.e</th><th scope="col">n.c</th><th scope="col">mean.c</th><th scope="col">sd.c</th></tr></thead>
  <tbody>
    <tr><th scope="row">Berry et al.</th><td>90</td><td>14.98</td><td>3.29</td><td>95</td><td>15.54</td><td>4.41</td></tr>
    <tr><th scope="row">DeVries et al.</th><td>77</td><td>16.21</td><td>5.35</td><td>69</td><td>20.13</td><td>7.43</td></tr>
    <tr><th scope="row">Fleming et al.</th><td>30</td><td>3.01</td><td>0.87</td><td>30</td><td>3.13</td><td>1.23</td></tr>
    <tr><th scope="row">Hunt &amp; Burke</th><td>64</td><td>19.32</td><td>6.41</td><td>65</td><td>20.22</td><td>7.62</td></tr>
    <tr><th scope="row">McCarthy et al.</th><td>50</td><td>4.54</td><td>2.75</td><td>50</td><td>5.61</td><td>2.66</td></tr>
    <tr><th scope="row">Meijer et al.</th><td>109</td><td>15.11</td><td>4.63</td><td>111</td><td>16.46</td><td>5.39</td></tr>
    <tr><th scope="row">Rivera et al.</th><td>60</td><td>3.44</td><td>1.26</td><td>60</td><td>3.42</td><td>1.88</td></tr>
    <tr><th scope="row">Watkins et al.</th><td>40</td><td>7.10</td><td>0.76</td><td>40</td><td>7.38</td><td>1.41</td></tr>
    <tr><th scope="row">Zaytsev et al.</th><td>51</td><td>23.74</td><td>7.24</td><td>56</td><td>24.91</td><td>10.65</td></tr>
  </tbody>
</table>
<p>同一张工作表里还有三列，分别是发表年份、年龄组和对照条件。后面做亚组分析或考察调节变量时会用到它们。</p>
<table aria-label="表 2.1 发表年份、年龄组和对照条件">
  <thead><tr><th scope="col">author</th><th scope="col">pubyear</th><th scope="col">age_group</th><th scope="col">control</th></tr></thead>
  <tbody>
    <tr><th scope="row">Berry et al.</th><td>2006</td><td>general</td><td>WLC</td></tr>
    <tr><th scope="row">DeVries et al.</th><td>2019</td><td>older adult</td><td>no intervention</td></tr>
    <tr><th scope="row">Fleming et al.</th><td>2006</td><td>general</td><td>no intervention</td></tr>
    <tr><th scope="row">Hunt &amp; Burke</th><td>2011</td><td>general</td><td>WLC</td></tr>
    <tr><th scope="row">McCarthy et al.</th><td>1997</td><td>general</td><td>WLC</td></tr>
    <tr><th scope="row">Meijer et al.</th><td>2000</td><td>general</td><td>no intervention</td></tr>
    <tr><th scope="row">Rivera et al.</th><td>2013</td><td>general</td><td>no intervention</td></tr>
    <tr><th scope="row">Watkins et al.</th><td>2015</td><td>older adult</td><td>no intervention</td></tr>
    <tr><th scope="row">Zaytsev et al.</th><td>2014</td><td>older adult</td><td>no intervention</td></tr>
  </tbody>
</table>

<h3 id="read-excel"><span>4.2</span> 导入工作簿<a class="anchor" href="#read-excel" aria-label="链接到导入工作簿"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>把<a href="https://raw.githubusercontent.com/MathiasHarrer/Doing-Meta-Analysis-in-R/4a1131910e792366e41b9214cabba4c4e1e253b3/data/SuicidePrevention.xlsx">原书示例文件 SuicidePrevention.xlsx</a> 放进项目文件夹。在 RStudio 右下角的 <strong>Files</strong> 窗格找到这个文件夹，点击 <strong>More → Set As Working Directory</strong>。这样就可以直接用文件名读取数据，输出的文件也容易找到。</p>
<h4>通过 RStudio 菜单导入</h4>
<p>在 Files 中点击 Excel 文件，选择 <strong>Import Dataset…</strong>，检查预览中的列名和数据，再点击 <strong>Import</strong>。原笔记保留了<a href="/assets/pdf/Discovering-R.pdf#page=9">设置工作目录</a>和<a href="/assets/pdf/Discovering-R.pdf#page=10">导入窗口</a>的截图。</p>
<h4>通过 R 代码导入</h4>
{% highlight r %}
library(openxlsx)
SuicidePrevention <- read.xlsx(
  "SuicidePrevention.xlsx"
)
View(SuicidePrevention)
{% endhighlight %}
<p>右上角的 Environment 出现 <code>SuicidePrevention</code>，就可以在代码里调用它了。这里读进来的是一个数据框（<code>data.frame</code>），和 Excel 工作表一样，有行也有列。</p>
<aside>
  <p>下面的例子沿用 <code>read.xlsx()</code> 读入的数据框。如果用菜单导入的是 tibble，取单个单元格时会得到一个小表。想得到和下文一致的结果，可以先运行 <code>SuicidePrevention &lt;- as.data.frame(SuicidePrevention)</code>。</p>
</aside>

<h2 id="wrangling"><span>5</span> 数据操作<a class="anchor" href="#wrangling" aria-label="链接到数据操作"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>数据已经进了 R，能直接分析了吗？先检查每一列。数据整理（data wrangling）就是把原始数据整理成适合分析和可视化的形式。这一步很花时间，<code>tidyverse</code> 里的函数能帮上不少忙。</p>

<h3 id="types"><span>5.1</span> 检查和转换数据类型<a class="anchor" href="#types" aria-label="链接到检查和转换数据类型"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>我习惯导入后先看一眼数据结构。书中用 <code>glimpse()</code>，我自己更喜欢 <code>str()</code>。下面只展开每列开头的几个值。</p>
{% highlight r %}
glimpse(SuicidePrevention)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>Rows: 9
Columns: 10
$ author    &lt;chr&gt; "Berry et al.", "DeVries et al.", …
$ n.e       &lt;chr&gt; "90", "77", "30", …
$ mean.e    &lt;chr&gt; "14.98", "16.21", …
$ sd.e      &lt;chr&gt; "3.29", "5.35", …
$ n.c       &lt;dbl&gt; 95, 69, 30, …
$ mean.c    &lt;chr&gt; "15.54", "20.13", …
$ sd.c      &lt;chr&gt; "4.41", "7.43", …
$ pubyear   &lt;dbl&gt; 2006, 2019, 2006, …
$ age_group &lt;chr&gt; "general", "older adult", …
$ control   &lt;chr&gt; "WLC", "no intervention", …</samp></pre>
<dl>
  <dt>数值型</dt><dd><code>&lt;dbl&gt;</code> 表示双精度数值。例如 <code>pubyear</code>，用 <code>str()</code> 查看时会看到 <code>num</code>。</dd>
  <dt>字符型</dt><dd><code>&lt;chr&gt;</code> 表示文本。即便看起来像数字，也可能按文本存储。</dd>
  <dt>逻辑型</dt><dd><code>&lt;lgl&gt;</code> 表示条件是否成立，取值为 <code>TRUE</code> 或 <code>FALSE</code>，也可能缺失。</dd>
  <dt>因子型</dt><dd><code>&lt;fct&gt;</code> 用整数编码表示不同的水平，例如低、中、高。</dd>
</dl>

<h4>为什么样本量算不出均值？</h4>
<p>用 <code>$</code> 取出干预组样本量 <code>n.e</code> 这一列，再用 <code>class()</code> 查看它的类型。</p>
{% highlight r %}
SuicidePrevention$n.e
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>[1] "90" "77" "30" "64" "50" "109" "60" "40" "51"</samp></pre>
{% highlight r %}
class(SuicidePrevention$n.e)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>[1] "character"</samp></pre>
<p>注意数字两边的引号。这列被读成了字符，直接算平均值会出现警告。</p>
{% highlight r %}
mean(SuicidePrevention$n.e)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>[1] NA
警告信息：
参数不是数值也不是逻辑值，返回 NA</samp></pre>
<p>咋办？我会在检查完数据结构后，先把类型改好，省得后面再排查。常用的转换函数有 <code>as.numeric()</code>、<code>as.character()</code>、<code>as.logical()</code> 和 <code>as.factor()</code>。</p>
<p>两组的样本量、均值、标准差都应该是数值。用赋值符号 <code>&lt;-</code> 把转换后的结果存回原列。</p>
{% highlight r %}
SuicidePrevention$n.e <-
  as.numeric(SuicidePrevention$n.e)
SuicidePrevention$mean.e <-
  as.numeric(SuicidePrevention$mean.e)
SuicidePrevention$sd.e <-
  as.numeric(SuicidePrevention$sd.e)

SuicidePrevention$n.c <-
  as.numeric(SuicidePrevention$n.c)
SuicidePrevention$mean.c <-
  as.numeric(SuicidePrevention$mean.c)
SuicidePrevention$sd.c <-
  as.numeric(SuicidePrevention$sd.c)
{% endhighlight %}

<h4>把分组变量转成因子</h4>
<p>为了做亚组分析，先把年龄组和对照条件转成<a href="https://search.r-project.org/R/refmans/base/html/factor.html">因子（factor）</a>。<code>levels()</code> 可以查看水平的标签，<code>nlevels()</code> 可以查看水平的个数。</p>
{% highlight r %}
SuicidePrevention$age_group <-
  as.factor(
    SuicidePrevention$age_group
  )
SuicidePrevention$control <-
  as.factor(
    SuicidePrevention$control
  )
{% endhighlight %}
{% highlight r %}
levels(SuicidePrevention$age_group)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>[1] "general" "older adult"</samp></pre>
{% highlight r %}
nlevels(SuicidePrevention$age_group)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>[1] 2</samp></pre>
<p>想把这两个标签改短一些，先确认水平的顺序，再用 <code>c()</code> 把新标签组合成一个向量，按原来的顺序赋值。</p>
{% highlight r %}
new.factor.levels <- c("gen", "older")
new.factor.levels
levels(SuicidePrevention$age_group) <-
  new.factor.levels
SuicidePrevention$age_group
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>[1] "gen" "older"
[1] gen older gen gen gen gen gen older older
Levels: gen older</samp></pre>

<h4>按发表年份分组</h4>
<p>哪些研究发表于 2009 年之后？对每一行判断 <code>pubyear &gt;= 2010</code>，就会得到一列逻辑值。</p>
{% highlight r %}
SuicidePrevention$pubyear
as.logical(
  SuicidePrevention$pubyear >= 2010
)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>[1] 2006 2019 2006 2011 1997 2000 2013 2015 2014
[1] FALSE TRUE FALSE TRUE FALSE FALSE TRUE TRUE TRUE</samp></pre>
<p>保留原来的年份，另建一列 <code>pubyear.factor</code>。先看它的类型，再转为因子。</p>
{% highlight r %}
SuicidePrevention$pubyear.factor <-
  as.logical(
    SuicidePrevention$pubyear >= 2010
  )
class(
  SuicidePrevention$pubyear.factor
)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>[1] "logical"</samp></pre>
{% highlight r %}
SuicidePrevention$pubyear.factor <-
  as.factor(
    SuicidePrevention$pubyear.factor
  )
levels(
  SuicidePrevention$pubyear.factor
)
nlevels(
  SuicidePrevention$pubyear.factor
)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>[1] "FALSE" "TRUE"
[1] 2</samp></pre>
<p>这里 <code>TRUE</code> 包括 2010 年，给它一个能看清分界的标签。</p>
{% highlight r %}
new.pubfac.levels <- c(
  "before 2010", "2010 or later"
)
levels(
  SuicidePrevention$pubyear.factor
) <- new.pubfac.levels
levels(
  SuicidePrevention$pubyear.factor
)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>[1] "before 2010" "2010 or later"</samp></pre>

<h3 id="subset"><span>5.2</span> 提取子集<a class="anchor" href="#subset" aria-label="链接到提取子集"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>用 <code>$</code> 可以取一列。想同时指定行和列，可以写成 <code>数据框[行, 列]</code>。逗号前后留空的一侧表示全部保留。</p>
<h4>按位置或列名提取</h4>
<p>先取第二行，也就是 DeVries 等人这项研究的全部信息。再只取第二行第一列，看看研究名称。</p>
{% highlight r %}
SuicidePrevention[2, ]
{% endhighlight %}
{% highlight r %}
SuicidePrevention[2, 1]
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>[1] "DeVries et al."</samp></pre>
<p>要取第 2、3 行和第 4、6 列，用 <code>c()</code> 分别把行号和列号放在一起。</p>
{% highlight r %}
SuicidePrevention[c(2, 3), c(4, 6)]
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>  sd.e mean.c
2 5.35  20.13
3 0.87   3.13</samp></pre>
<p>如果知道变量名，就不用数列号了。比如，提取所有研究的作者和对照条件。</p>
{% highlight r %}
SuicidePrevention[, c("author", "control")]
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>           author         control
1    Berry et al.             WLC
2  DeVries et al. no intervention
3  Fleming et al. no intervention
4    Hunt &amp; Burke             WLC
5 McCarthy et al.             WLC
6   Meijer et al. no intervention
7   Rivera et al. no intervention
8  Watkins et al. no intervention
9  Zaytsev et al. no intervention</samp></pre>

<h4>按条件筛选研究</h4>
<p>给 <code>filter()</code> 一个数据框和筛选条件。比如，只保留干预组样本量不超过 50 的研究。</p>
{% highlight r %}
filter(SuicidePrevention, n.e <= 50)
{% endhighlight %}
<p>符合条件的有 3 项，分别是 Fleming（30 人）、McCarthy（50 人）和 Watkins（40 人）。</p>
<p>如果只想看 Meijer 和 Zaytsev 的研究，可以用 <code>%in%</code> 判断作者是否在给定的名单里。</p>
{% highlight r %}
filter(
  SuicidePrevention,
  author %in% c(
    "Meijer et al.", "Zaytsev et al."
  )
)
{% endhighlight %}
<p>这两项研究的干预组分别有 109 人和 51 人。不想看这两项也行，在条件前加一个 <code>!</code>，就剩下另外 7 项研究。</p>
{% highlight r %}
filter(
  SuicidePrevention,
  !author %in% c(
    "Meijer et al.", "Zaytsev et al."
  )
)
{% endhighlight %}

<h3 id="replace"><span>5.3</span> 替换数据与计算均值差<a class="anchor" href="#replace" aria-label="链接到替换数据与计算均值差"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p><strong>先索引，后赋值。</strong> 比如，假设要把第 2 项研究的发表年份从 2019 改成 2018，在方括号中指定位置，再用 <code>&lt;-</code> 更新这个值。这样可以在脚本里看见改过哪一项，原始工作簿也留了下来。</p>
{% highlight r %}
SuicidePrevention[2, "pubyear"] <- 2018
SuicidePrevention[2, "pubyear"]
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>[1] 2018</samp></pre>
<p>也可以一次对整列做运算。试着给每项研究的干预组均值加 5。这里没有赋值，原列保持不变。</p>
{% highlight r %}
SuicidePrevention$mean.e + 5
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>[1] 19.98 21.21 8.01 24.32 9.54 20.11 8.44 12.10 28.74</samp></pre>
<p>更有用的例子是求<a href="/reading-notes/dmar-note-05/#md">组间均值差（MD）</a>。用每一行的干预组均值减去同一行的对照组均值。</p>
{% highlight r %}
SuicidePrevention$mean.e -
  SuicidePrevention$mean.c
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>[1] -0.56 -3.92 -0.12 -0.90 -1.07 -1.35 0.02 -0.28 -1.17</samp></pre>
<p>以 Berry 等人的研究为例，\(14.98 - 15.54 = -0.56\)。要在后续分析中使用这些值，可以先存为向量 <code>md</code>，再添加到原数据框中。</p>
{% highlight r %}
md <- SuicidePrevention$mean.e -
  SuicidePrevention$mean.c

SuicidePrevention$md <- md
{% endhighlight %}
<p>做 Meta 分析时，也可以用 <code>metafor</code> 包的 <a href="https://wviechtb.github.io/metafor/reference/escalc.html">escalc()</a> 计算效应量。</p>

<h3 id="pipe"><span>5.4</span> 管道符 %&gt;%<a class="anchor" href="#pipe" aria-label="链接到管道符 %&gt;%"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>管道符 <code>%&gt;%</code> 把左边的结果交给右边的函数。先试试求所有研究对照组样本量的平均值。</p>
{% highlight r %}
SuicidePrevention$n.c %>%
  mean()
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>[1] 64</samp></pre>
<p>如果只看 2009 年以后发表的研究，先算对照组的平均样本量，再对这个平均数开平方呢？管道可以把这一串操作按顺序写下来。</p>
{% highlight r %}
SuicidePrevention %>%
  filter(pubyear > 2009) %>%
  pull(n.c) %>%
  mean() %>%
  sqrt()
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>[1] 7.615773</samp></pre>
<aside>
  <p><strong>跟着管道走一遍</strong>　筛选后剩下 5 项研究。<a href="https://dplyr.tidyverse.org/reference/pull.html">pull(n.c)</a> 在这里起到和 <code>$n.c</code> 一样的作用，取出 69、65、60、40、56 这 5 个数。它们的均值是 58，最后得到 \(\sqrt{58} \approx 7.615773\)。</p>
</aside>

<h2 id="help-save"><span>6</span> 查帮助与保存数据<a class="anchor" href="#help-save" aria-label="链接到查帮助与保存数据"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<h3 id="help"><span>6.1</span> 查阅函数文档<a class="anchor" href="#help" aria-label="链接到查阅函数文档"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<p>不可能记住每个函数的用法。比如想查 <code>ggplot2</code> 中 <a href="https://ggplot2.tidyverse.org/reference/theme.html">theme()</a> 的用法，可以在控制台输入下面的命令。</p>
{% highlight r %}
?theme
{% endhighlight %}
<p>打开右下角的 Help 窗格，先看 <strong>Usage</strong> 里的函数写法，再看 <strong>Arguments</strong> 里每个参数的含义，最后试着运行 <strong>Examples</strong> 中的例子。</p>

<h3 id="save"><span>6.2</span> 保存数据与工作区<a class="anchor" href="#save" aria-label="链接到保存数据与工作区"><i class="fas fa-link" aria-hidden="true"></i></a></h3>
<h4>保存 R 对象</h4>
<p>想保留数据框及其列的类型，可以存成 <code>.rda</code> 文件。下次用 <code>load()</code> 读回。</p>
{% highlight r %}
save(
  SuicidePrevention,
  file = "suicideprevention.rda"
)
{% endhighlight %}
<h4>写出 CSV</h4>
<p>只想保留表格数据时，可以导出 CSV。这里省去行号，下次可用 <code>read.csv()</code> 读回。</p>
{% highlight r %}
write.csv(
  SuicidePrevention,
  file = "suicideprevention.csv",
  row.names = FALSE
)
{% endhighlight %}
<h4>写出 Excel</h4>
<p>用一个小数据框试试 <code>writexl</code> 包里的 <code>write_xlsx()</code>。</p>
{% highlight r %}
library(writexl)

df <- data.frame(
  Name = c("Tom", "Lucy", "Jack"),
  Score = c(90, 85, 88)
)

write_xlsx(df, "output.xlsx")
{% endhighlight %}
<h4>保存 R 工作区</h4>
<p>如果想把环境里创建的多个对象一起保存，可以点击 RStudio 的 Environment 窗格上方的软盘图标。</p>
<figure>
  <a href="/assets/reading-notes/dmar-note-04/workspace.png"><img src="/assets/reading-notes/dmar-note-04/workspace.png" alt="RStudio 的 Environment 工具栏，保存工作区的软盘图标位于左上方第二个位置。" loading="lazy" width="436" height="474"></a>
  <figcaption>Environment 窗格中的数据框和向量。</figcaption>
</figure>

<h2 id="practice"><span>7</span> 动手练习<a class="anchor" href="#practice" aria-label="链接到动手练习"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<p>先创建一个包含 5 项研究、4 个变量的模拟数据集。</p>
{% highlight r %}
data <- data.frame(
  Author = c(
    "Jones", "Goldman", "Townsend",
    "Martin", "Rose"
  ),
  TE = c(
    0.23, 0.56, 0.78, 0.23, 0.33
  ),
  seTE = c(
    0.324, 0.235, 0.394, 0.275, 0.348
  ),
  subgroup = c(
    "one", "one", "two", "two", "three"
  )
)
{% endhighlight %}
{% highlight r %}
glimpse(data)
{% endhighlight %}
<pre class="output" aria-label="R 输出"><samp>Rows: 5
Columns: 4
$ Author   &lt;chr&gt; "Jones", "Goldman", "Townsend", "Martin", "Rose"
$ TE       &lt;dbl&gt; 0.23, 0.56, 0.78, 0.23, 0.33
$ seTE     &lt;dbl&gt; 0.324, 0.235, 0.394, 0.275, 0.348
$ subgroup &lt;chr&gt; "one", "one", "two", "two", "three"</samp></pre>
<ol>
  <li>显示 <code>Author</code> 这一列。</li>
  <li>把 <code>subgroup</code> 转换为因子。</li>
  <li>提取 Jones 和 Martin 两项研究的全部数据。</li>
  <li>将研究名称 Rose 改为 Bloom。</li>
  <li>用 <code>TE</code> 减去 <code>seTE</code>，把结果作为新变量 <code>TE_seTE_diff</code> 存进 <code>data</code>。</li>
  <li>用管道筛选 <code>subgroup</code> 为 <code>"one"</code> 或 <code>"two"</code> 的研究，提取 <code>TE_seTE_diff</code>，求均值，再对均值应用 <code>exp()</code>。查一查<a href="https://search.r-project.org/R/refmans/base/html/Log.html">帮助文档</a>，看看 <code>exp()</code> 做了什么。</li>
</ol>

<h2 id="summary"><span>8</span> 小结<a class="anchor" href="#summary" aria-label="链接到小结"><i class="fas fa-link" aria-hidden="true"></i></a></h2>
<ul lang="en">
  <li>R is a widely used language for statistical programming.</li>
  <li>People around the world extend R by sharing packages.</li>
  <li>RStudio gives us a place to write code, run analyses and inspect the results.</li>
  <li>Functions are the building blocks of R. Many come from packages we install.</li>
  <li>We use functions to import, manipulate, analyze and save data.</li>
</ul>
<p><strong>对我来说，实践部分最重要的有四点。</strong></p>
<ol>
  <li>把原始数据导入 R，先弄清每一行和每一列代表什么，检查数据类型。</li>
  <li>找到完成操作需要的函数，安装并载入相应的包。</li>
  <li>从分析目标倒推需要准备什么，再顺着输入、参数和输出把分析做一遍。</li>
  <li>想想怎么把这些知识用到真实场景里。讲课时可以拿哪份数据示范？自己的研究里，哪些重复操作可以交给 R？</li>
</ol>
<p>下一章　<a href="/reading-notes/dmar-note-05/">3 效应量（Effect Size）</a></p>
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
