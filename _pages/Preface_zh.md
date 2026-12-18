---
title: "Preface"
date: 2026-04-17
permalink: /reading-notes/dmar-note-02/
tags:
  - meta-analysis
  - R
  - reading notes
  - doing-meta-analysis-in-r
layout: default
description: "《使用 R 进行Meta分析：实操指南》前言，非官方中文翻译。原著作者为 Mathias Harrer、Pim Cuijpers、Toshi A. Furukawa 和 David D. Ebert。"
---

<div id="main" role="main" markdown="0">
{% include sidebar.html %}
<link rel="stylesheet" href="/assets/reading-notes/dmar-note-01/welcome.css">
<link rel="stylesheet" href="/assets/reading-notes/dmar-note-02/preface.css">
<article class="page dmar-page" itemscope="" itemtype="http://schema.org/CreativeWork" lang="zh-CN">
<div class="page__inner-wrap">
<div class="section level1 unnumbered dmar-text" id="preface" itemprop="text">
<h1 data-section="preface" id="前言" itemprop="headline">前言<a aria-label="链接到前言" class="anchor" href="#preface"><i class="fas fa-link"></i></a></h1>
<p class="page__date"><strong><i aria-hidden="true" class="fa fa-fw fa-calendar"></i> Published:</strong> <time datetime="{{ page.date | date_to_xmlschema }}">{{ page.date | date: "%B %d, %Y" }}</time></p>
<hr/>
<p><br/></p>
<blockquote>
<p>“解决问题，无须提供新的信息，只须重新梳理我们早已知道的事情。”</p>
<p>—— <strong>Ludwig Wittgenstein</strong>，<a href="https://plato.stanford.edu/entries/wittgenstein/#PhilInve"><strong>《哲学研究》（Philosophical Investigations）</strong></a></p>
</blockquote>
<p><br/></p>
<p><span class="firstcharacter">我</span>们所处的世界纷繁复杂，这一点显而易见。科学研究也不例外。在大多数研究领域，既有研究浩如烟海，常常让人觉得难以尽数掌握。不同研究提供的证据可能相互矛盾，要理清来自各方的信息也并非易事。</p>
<p>因此，<strong>证据综合</strong>方法在社会科学、医学、生物学和计量经济学等诸多学科中都发挥着关键作用。<strong><span class="term">Meta分析</span></strong>是一种合并多项研究或分析结果的统计方法，已成为许多研究领域不可或缺的工具。<span class="term">Meta分析</span>的意义可能十分重大，尤其是当分析结果能够指导实践决策或今后的研究时。因此，许多应用研究者的“统计工具箱”中已备有一些<span class="term">Meta分析</span>技能，还有一些研究者希望学习如何在自己的研究领域开展<span class="term">Meta分析</span>。如今，<span class="term">Meta分析</span>的应用如此广泛，许多研究生和本科生已经开始在课程中学习如何开展<span class="term">Meta分析</span>，尽管大家的学习热情有时不尽相同。</p>
<p>过去几十年间，<span class="term">Meta分析</span>的实施方式与整个统计计算领域一样，发生了重大变化。这在很大程度上得益于开源、协作开发的统计软件的兴起，其中最具代表性的是 <em>R</em> 统计编程语言及其运行环境。在 <em>R</em> 生态系统中，世界各地的研究者和统计学家都可以开发自己的<strong>软件包</strong>，并免费提供给所有人使用。由此，可供直接使用的 <em>R</em> 统计软件数量迅速增长。我们撰写本书时，仅 <a href="https://cran.r-project.org/web/views/MetaAnalysis.html">CRAN Task View</a> 列出的专用于<span class="term">Meta分析</span>的软件包就已超过 130 个。</p>
<p>使用 <em>R</em>，您可以做<strong>任何事情</strong>，这句话完全可以按字面理解。它是一门功能完备的编程语言。如果找不到实现某项任务的现成函数，您可以很方便地自行编写。不过，开展<span class="term">Meta分析</span>时，如今几乎已经无须这样做了。只需几个 <em>R</em> 包，就能免费获得当前最先进的<span class="term">Meta分析</span>软件所具备的全部功能。更值得一提的是，许多新近提出的<span class="term">Meta分析</span>方法目前<strong>只能</strong>在 <em>R</em> 中应用。简言之，<em>R</em> 环境为研究者开展<span class="term">Meta分析</span>提供了丰富得多的工具。理想情况下，借助这些工具，我们可以从数据中得出更稳健的结论，从而为决策提供更充分的依据。</p>
<p>既然如此，为什么还有人不用 <em>R</em> 做<span class="term">Meta分析</span>呢？我们认为，主要有两方面的原因。一是对<strong>便利性</strong>的考虑，二是<strong>焦虑</strong>，有时两者兼而有之。这两种想法都很容易理解。大多数开展<span class="term">Meta分析</span>的人是应用研究者，通常并不以统计学研究或编程为业。想到要学习一门陌生而又看似复杂的编程语言，难免会让人望而却步。学习<span class="term">Meta分析</span>方法也可能让人有同样的顾虑。它有特定的理论基础，分析过程中需要做出许多选择，还涉及多种需要正确解读的统计量。</p>
<p>我们希望通过本指南说明，许多顾虑其实并无必要，学习如何使用 <em>R</em> 开展<span class="term">Meta分析</span>值得您为之付出努力。我们希望本指南能帮助您掌握所需的技能，独立运用 <em>R</em> 完成自己的<span class="term">Meta分析</span>项目。我们也希望，借助本指南，您能更容易地理解何时应当采用<strong>哪种</strong><span class="term">Meta分析</span>方法，以及我们<strong>为什么</strong>采用这种方法。最后，我们还想借本指南让您体会到，<span class="term">Meta分析</span>方法和 <em>R</em> 编程虽有令人头疼之处，却也是值得深入探索的迷人课题。</p>
<p><br/></p>
<div class="section level2 unnumbered" id="this-book-is-for-mortals">
<h2 data-section="this-book-is-for-mortals" id="本书写给普通人">本书写给“普通人”<a aria-label="链接到本书写给“普通人”" class="anchor" href="#this-book-is-for-mortals"><i class="fas fa-link"></i></a></h2>
<hr/>
<p>本指南并非为<span class="term">Meta分析</span>专家或统计学家而写。我们不要求您具备<span class="term">Meta分析</span>方法方面的专门知识，只需对数学和统计学的基本概念有所了解。例如，我们假定您听说过均值、标准差、相关、回归、<span class="math inline">\(p\)</span> 值或正态分布等概念。只要您对这些术语还有些印象，就可以开始阅读了。如果您确实是从零开始，不妨先读一读 Robert Stinerock 编写的统计学入门指南 <span class="citation">(<a href="https://doing-meta.guide/references#ref-stinerock2018statistics">Stinerock 2018</a>)</span>。该书系统地介绍了统计学基础知识，并配有 <em>R</em> 语言实操示例。您也可以选读自己喜欢的其他统计学入门教材。</p>
<p>尽管我们已尽量减少数学公式和统计符号的使用，书中仍会不时用到它们。请不必担心。公式和希腊字母乍看之下可能令人困惑，却往往有助于准确表达某些<span class="term">Meta分析</span>方法背后的思路。见过这些公式并理解其含义，也有助于您日后阅读更深入的文献。当然，我们也尽可能详细地解释每个符号或字母代表什么，以及具体的公式<strong>想要告诉我们什么</strong>。本书附录 <a href="https://doing-meta.guide/symbollist#symbollist">C</a> 列出了书中使用的符号及其含义。在后面的章节，尤其是“高级方法”部分，为说明某些技术的基本原理，我们需要稍多涉及一些技术细节。即便如此，对于这些章节用到的数学和统计学概念，我们也都提供了必要的背景知识。</p>
<p>阅读本书无须具备 <em>R</em> 语言或其他编程语言的基础。我们会循序渐进地介绍自行编写<span class="term">Meta分析</span>代码所需的 <em>R</em> 语言基本技能，并推荐适合继续学习的资料。此外，我们还会演示如何安装和配置一款免费软件，让您能够在 PC 或 Mac 上方便地使用 <em>R</em>。</p>
<p>正如书名所示，本书着重讲解如何“做”<span class="term">Meta分析</span>。我们希望为准备使用 <em>R</em> 着手分析数据的应用研究者、学生和数据科学家提供一本通俗易懂、切合需要的指南。<span class="term">Meta分析</span>涉及的内容十分广泛，本指南自然难以面面俱到。本书的局限主要体现在以下三个方面。</p>
<ul>
<li><p>对于如何界定研究问题、如何为<span class="term">Meta分析</span>系统检索并纳入研究，以及如何评价纳入研究的质量，我们只作简要介绍，不作<strong>详细</strong>论述。这些主题中的每一个都值得单独成书，所幸已有许多实用的参考资料。因此，在介绍如何收集<span class="term">Meta分析</span>所需的数据时，我们只概述需要重点考虑的问题以及容易遇到的陷阱，并为您推荐详细讲解具体操作的资料。</p></li>
<li><p>第二个局限涉及本指南的技术深度。我们有意把这本书写给“普通人”。我们希望说明何时、如何以及为何采用某种<span class="term">Meta分析</span>技术，并指出应用时容易遇到的陷阱。我们也力求用通俗易懂的方式帮助您从概念上理解这些技术，只有在有助于理解时才进一步讨论技术细节。因此，本指南的部分内容在技术深度上可能无法满足资深<span class="term">Meta分析</span>研究者和统计学家的期望。不过，我们在每章都列出了更深入的学习资料和出版物，供感兴趣的读者查阅。</p></li>
<li><p>一本书的内容总会在一定程度上反映作者的背景和经验。我们相信，本书介绍的方法适用于众多研究领域和学科，也与这些领域的研究密切相关。不过，我们也想说明，本书的四位作者主要熟悉心理学、精神病学、医学和干预研究领域的研究现状。因此，书中的实际应用案例和示例主要取自我们熟悉的领域。值得庆幸的是，只要满足一定的假设条件，<span class="term">Meta分析</span>方法在很大程度上就不受数据所属研究领域的限制，也可用于多种类型的结局指标。我们将在书中讨论这些假设。尽管我们力求让本指南适用于尽可能多的应用研究学科，书中某些方法与不同研究领域的相关程度仍可能有所不同。</p></li>
</ul>
<p><br/></p>
</div>
<div class="section level2 unnumbered" id="topics-covered-in-the-book">
<h2 data-section="topics-covered-in-the-book" id="本书涵盖的主题">本书涵盖的主题<a aria-label="链接到本书涵盖的主题" class="anchor" href="#topics-covered-in-the-book"><i class="fas fa-link"></i></a></h2>
<hr/>
<p>本指南涵盖的主题包括以下内容。</p>
<ul>
<li><p>什么是<span class="term">Meta分析</span>？人们为什么会<strong>发明</strong>这种方法？</p></li>
<li><p><span class="term">Meta分析</span>的<strong>优势</strong>和<strong>常见问题</strong>。</p></li>
<li><p>如何明确<span class="term">Meta分析</span>的<strong>研究问题</strong>，以及如何<strong>检索研究</strong>。</p></li>
<li><p>如何安装和配置 <em>R</em>，以及一款便于使用 <em>R</em> 的<strong>计算机程序</strong>。</p></li>
<li><p>如何将<span class="term">Meta分析</span>数据<strong>导入</strong> <em>R</em>，以及如何通过代码<strong>处理</strong>这些数据。</p></li>
<li><p>什么是<strong>效应量</strong>，以及如何计算效应量。</p></li>
<li><p>如何在固定效应和随机效应<span class="term">Meta分析</span>中<strong>合并效应量</strong>。</p></li>
<li><p>如何分析<span class="term">Meta分析</span>中的<strong>异质性</strong>，以及如何通过<strong>亚组分析</strong>和<strong><span class="term">Meta回归</span></strong>探究异质性。</p></li>
<li><p><strong>选择性结局报告</strong>带来的问题及其应对方法。</p></li>
<li><p>如何运用<strong>高级</strong><span class="term">Meta分析</span>技术，例如“多水平”<span class="term">Meta分析</span>、结构方程模型<span class="term">Meta分析</span>、网状<span class="term">Meta分析</span>和贝叶斯<span class="term">Meta分析</span>。</p></li>
<li><p>如何<strong>报告</strong><span class="term">Meta分析</span>结果，并使这些结果具有<strong>可重复性</strong>。</p></li>
</ul>
<p><br/></p>
</div>
<div class="section level2 unnumbered" id="how-to-use-this-book">
<h2 data-section="how-to-use-this-book" id="如何使用本书">如何使用本书<a aria-label="链接到如何使用本书" class="anchor" href="#how-to-use-this-book"><i class="fas fa-link"></i></a></h2>
<hr/>
<div class="section level3 unnumbered" id="work-flow">
<h3 data-section="work-flow" id="工作流程">工作流程<a aria-label="链接到工作流程" class="anchor" href="#work-flow"><i class="fas fa-link"></i></a></h3>
<hr/>
<p>本书适合按顺序从头读到尾。我们建议您从介绍<span class="term">Meta分析</span>和 <em>R</em> 基础知识的前几章读起，随后逐章学习。您或许很想直接翻到实操章节，但我们通常不建议这样做。在指导学生和研究者首次开展<span class="term">Meta分析</span>时，我们发现，要避免日后屡屡受挫，就得先花些工夫熟悉<span class="term">Meta分析</span>的基本方法和 RStudio 环境。对于既没有做过<span class="term">Meta分析</span>、<strong>也</strong>没有使用过 <em>R</em> 编程的读者，这一点尤为重要。熟悉 <em>R</em> 的读者可以跳过介绍 <em>R</em> 和 RStudio 的第 <a href="https://doing-meta.guide/discovering-r#discovering-R">2</a> 章。当然，通读这一章，快速温习一下相关知识，也未尝不可。</p>
<p>各章的内容大体上都自成一体，但我们有时也会提及前面章节讨论过的主题。尤其是“高级方法”部分的各章，我们假定您已经熟悉前文介绍的理论概念。</p>
<p>本书最后一部分介绍了开展<span class="term">Meta分析</span>时可以用到的一些实用工具。这并不意味着要等到<span class="term">Meta分析</span>的最后阶段才考虑这些问题。之所以把这几章安排在书末，只是因为它们主要供您在开展自己的<span class="term">Meta分析</span>项目时查阅。书中凡涉及相关主题，我们都会提供指向这些工具的链接。</p>
<p><br/></p>
</div>
<div class="section level3 unnumbered" id="companion-r-package">
<h3 data-section="companion-r-package" id="配套-r-包">配套 <em>R</em> 包<a aria-label="链接到配套 R 包" class="anchor" href="#companion-r-package"><i class="fas fa-link"></i></a></h3>
<hr/>
<p>本书配有一个名为 <strong>{dmetar}</strong> 的 <em>R</em> 包。这个包主要有两个用途。首先，它能让您的工作更轻松。尽管已有许多功能丰富、表现出色的<span class="term">Meta分析</span> <em>R</em> 包，但目前仍有一些操作在 <em>R</em> 中不易实现，至少对初学者而言是如此。</p>
<p><strong>{dmetar}</strong> 包专门提供了几个额外的函数，帮助您更方便地完成这些操作。其次，该包还收录了本书全部实操示例所用的数据集。第 <a href="https://doing-meta.guide/discovering-r#dmetar">2.3</a> 节将详细介绍 <strong>{dmetar}</strong> 包，并逐步演示如何安装。尽管我们会确保 <strong>{dmetar}</strong> 不发生实质性变化，这个包仍在积极开发中。因此，您不妨时常浏览<a href="https://dmetar.protectlab.org">该包的网站</a>，看看有哪些新增或改进的功能可用于您的<span class="term">Meta分析</span>。</p>
<p>我们建议您安装这个包，但这并非必需。书中凡用到 <strong>{dmetar}</strong> 的地方，我们也会提供相应函数的源代码或所用数据集的下载链接。</p>
<p><br/></p>
</div>
<div class="section level3 unnumbered" id="text-boxes">
<h3 data-section="text-boxes" id="文本框">文本框<a aria-label="链接到文本框" class="anchor" href="#text-boxes"><i class="fas fa-link"></i></a></h3>
<hr/>
<p>本书各处会用到以下几类文本框。</p>
<div class="boxinfo">
<p><strong>一般说明</strong></p>
<p>这类文本框提供与所讨论主题相关的背景知识、见解、轶事、注意事项或核心要点。</p>
</div>
<div class="boximportant">
<p><strong>重要信息</strong></p>
<p>这类文本框列出需要留意的事项、可能出现的问题，以及有关方法的不足或潜在陷阱。</p>
</div>
<div class="boxquestion">
<p><strong>问题</strong></p>
<p>每章结束时，这类文本框会列出几个问题，供您检验自己的掌握程度。答案见书末的<a href="https://doing-meta.guide/qanda#qanda">附录 A</a>。</p>
</div>
<div class="boxdmetar">
<p><strong>{dmetar} 说明</strong></p>
<p>每当用到配套 <em>R</em> 包中的函数或数据集时，书中就会出现 <strong>{dmetar}</strong> 说明框。对于未安装该包的读者，框内还提供了函数源代码的网址或数据集的下载链接。</p>
</div>
<div class="boxreport">
<p><strong>如何报告？</strong></p>
<p>这类文本框就如何在学位论文或研究论文中报告 <em>R</em> 的输出结果提出建议。</p>
</div>
<p><br/></p>
</div>
</div>
<div class="section level2 unnumbered" id="conventions">
<h2 data-section="conventions" id="约定">书写约定<a aria-label="链接到书写约定" class="anchor" href="#conventions"><i class="fas fa-link"></i></a></h2>
<hr/>
<p>全书遵循以下几项书写约定。</p>
<p><span class="math display">\[~\]</span></p>
<p><strong>{packages}</strong></p>
<p>所有 <em>R</em> 包的名称均以粗体排印，并用花括号括起。这是 <em>R</em> 社区书写包名的常见方式。</p>
<p><span class="math display">\[~\]</span></p>
<p><code>R Code</code></p>
<p>所有 <em>R</em> 代码以及我们在 <em>R</em> 中定义的对象均以这种等宽字体排印。</p>
<p><span class="math display">\[~\]</span></p>
<p><code>## R Output</code></p>
<p>运行 <em>R</em> 代码后得到的输出也采用相同的等宽字体。为了与 <em>R</em> 的输入区分开来，我们在输出前加上两个井号。</p>
<p><span class="math display">\[~\]</span></p>
<p><span class="math inline">\(Formula\)</span></p>
<p>这种衬线字体专用于公式、统计量及其他形式的数学记号。</p>
<p><br/></p>
</div>
<div class="section level2 unnumbered" id="what-to-do-when-you-are-stuck">
<h2 data-section="what-to-do-when-you-are-stuck" id="当你卡住时该怎么办">遇到困难时怎么办<a aria-label="链接到遇到困难时怎么办" class="anchor" href="#what-to-do-when-you-are-stuck"><i class="fas fa-link"></i></a></h2>
<hr/>
<p>不可否认，学习使用 <em>R</em> 开展<span class="term">Meta分析</span>有时并不顺利。尽管我们认为人们有时夸大了学习的难度，<em>R</em> 的学习曲线<strong>确实</strong>很陡峭，统计学也<strong>确实</strong>不容易学。我们已尽力让您在学习使用 <em>R</em> 开展<span class="term">Meta分析</span>的过程中少走弯路。即便如此，您有时仍会感到沮丧。这再自然不过了。我们每个人都曾从零开始。凭自己的经验，我们可以向您保证，我们从未遇到过<strong>学不会</strong> <em>R</em> 或学不会做<span class="term">Meta分析</span>的人。您只需多加练习，并且明白，学习永远没有“完成”的一天。我们相信您能做到。</p>
<p>除了这番鼓励，您或许还想得到一些更实用的建议。遇到本指南未能解答的问题时，不妨试试以下几种办法。</p>
<p><br/></p>
<div class="section level3 unnumbered" id="do-not-panic">
<h3 data-section="do-not-panic" id="不要惊慌">不要惊慌<a aria-label="链接到不要惊慌" class="anchor" href="#do-not-panic"><i class="fas fa-link"></i></a></h3>
<hr/>
<p>刚开始学习 <em>R</em> 时，许多人第一次看到屏幕上跳出红色的错误信息，都会吓一跳。其实大可不必。<strong>每个人</strong>都<strong>经常</strong>遇到错误信息。先别慌，也别急着把电脑扔出窗外。请深吸一口气，仔细读一读错误信息。很多时候，只需稍作修改，错误信息就会消失。代码里有没有拼错的地方？有没有漏掉右括号，或者忘了给某段内容加上引号？</p>
<p>此外，还要确认您看到的输出<strong>确实</strong>是错误信息。<em>R</em> 区分错误（<code>Error</code>）、警告（<code>Warning</code>）和普通消息。只有第一种情况意味着代码未能执行。警告（<code>Warning</code>）表示代码已经运行，但某个环节<strong>可能</strong>出了问题。普通消息表示代码已完整运行，通常只是函数想提醒您，它在后台为您完成了某项操作。因此，这类消息也称为<strong>诊断消息</strong>。</p>
<p><br/></p>
</div>
<div class="section level3 unnumbered" id="google">
<h3 data-section="google">Google<a aria-label="链接到Google" class="anchor" href="#google"><i class="fas fa-link"></i></a></h3>
<hr/>
<p>“程序员就是比一般人更会用 Google 搜索的人。”本书第一作者有一位从事软件开发的朋友，曾这样调侃自己的职业。这句话当然也适用于 <em>R</em> 编程。如果您看不懂收到的错误或警告信息，不妨直接复制并粘贴到 Google 中搜索。在检索词中加上“R”，往往能改善搜索结果。另一个很好的选择是 <a href="https://rseek.org/">rseek.org</a>，它可以在您使用 Google 搜索时自动滤除与 <em>R</em> 无关的结果。互联网上的大部分内容以英语写成。如果 <em>R</em> 显示的错误信息使用的是其他语言，请先运行 <code>Sys.setenv(LANGUAGE = "en")</code>，再重新运行您的代码。</p>
<p><em>R</em> 拥有庞大的用户社区，很可能早已有人遇到过与您相同的问题。如果您想对数据进行某项具体操作，却不知道该用哪些 <em>R</em> 命令，Google 也能帮上忙。即便是专家，在编写 <em>R</em> 代码时使用 Google 搜索<strong>几十次</strong>也完全正常。遇到困难时，您也尽管这样做。</p>
<p><br/></p>
</div>
<div class="section level3 unnumbered" id="stackoverflow-crossvalidated">
<h3 data-section="stackoverflow-crossvalidated" id="stackoverflow-与-crossvalidated"><em>StackOverflow</em> 与 <em>CrossValidated</em><a aria-label="链接到StackOverflow 与 CrossValidated" class="anchor" href="#stackoverflow-crossvalidated"><i class="fas fa-link"></i></a></h3>
<hr/>
<p>在 Google 上搜索与 <em>R</em> 有关的问题时，您很快就会发现，排在前面的许多搜索结果都指向一个名为 <a href="https://stackoverflow.com/">StackOverflow</a> 的网站。StackOverflow 是一个由社区成员共同参与的大型问答论坛，讨论各类编程问题。任何人，包括您在内，都可以在这里提问和回答问题。</p>
<p>与互联网上的许多其他论坛相比，StackOverflow 上的回答通常更有针对性，也更有帮助。如果通过 Google 搜索仍未能解决问题，到这里提问或许是个好办法。不过，有几点需要留意。首先，提问时务必加上 <code>[R]</code> 标签，让大家知道您使用的是哪种编程语言。此外，请在 <em>R</em> 中运行 <code><a href="https://rdrr.io/r/utils/sessionInfo.html">sessionInfo()</a></code>，并将输出附在问题中。这样，大家就能知道您使用的 <em>R</em> 和各个软件包的版本，这些信息可能有助于查明问题所在。</p>
<p>最后，别指望大家都格外热情。许多 StackOverflow 用户都是经验丰富的程序员，或许愿意为您指点解决问题的思路，但请不要指望别人替您解决问题。也可能有人只是告诉您，这个问题在别处已有讨论，发来一个链接便不再多说。即便如此，针对您遇到的具体问题，使用 StackOverflow 通常<strong>确实</strong>是获得高质量帮助的最佳途径。</p>
<p>顺便一提，StackOverflow 主要讨论编程问题。如果您的问题还涉及统计学，可以改用 <a href="https://stats.stackexchange.com/">CrossValidated</a>。CrossValidated 的运作方式与 StackOverflow 类似，用户则以统计学和机器学习领域的专家为主。</p>
<p><br/></p>
</div>
<div class="section level3 unnumbered" id="contact-us">
<h3 data-section="contact-us" id="联系我们">联系我们<a aria-label="链接到联系我们" class="anchor" href="#contact-us"><i class="fas fa-link"></i></a></h3>
<hr/>
<p>如果您觉得遇到的问题与本指南本身有关，也可以联系我们，尤其是涉及本指南配套 <em>R</em> 包 <strong>{dmetar}</strong> 的问题。如果您在安装这个包或使用其中某些函数时遇到困难，可以访问我们的<a href="https://www.protectlab.org/meta-analysis-in-r">网站</a>，了解如何反馈问题。对于反复出现的问题，我们通常会设法查明原因并寻找解决办法。已知问题也会列在本指南在线版的“勘误与说明”部分（见“<strong>工作流程</strong>”一节）。如果我们未能亲自答复您的问题，或是让您等了很久才收到回复，还请您不要失望。我们每天都会收到许多与<span class="term">Meta分析</span>和本软件包有关的问题，有时实在无法一一作答。</p>
<p><br/></p>
</div>
</div>
<div class="section level2 unnumbered" id="acknowledgments">
<h2 data-section="acknowledgments" id="致谢">致谢<a aria-label="链接到致谢" class="anchor" href="#acknowledgments"><i class="fas fa-link"></i></a></h2>
<hr/>
<p>我们衷心感谢 David Grubbs 和 Chapman &amp; Hall/CRC Press。将这份在线指南编成您此刻正在阅读的纸质书，正是他们向我们提出的绝妙建议。他们还为本书的编辑工作提供了宝贵的支持。</p>
<p>自 2018 年末我们开始撰写本指南的在线初稿以来，许多研究者和学生与我们分享了他们的反馈和使用体验。这些意见极其宝贵，帮助我们进一步调整本书的内容，使之更贴近读者的需要。感谢各位！</p>
<p>许多研究者参与开发了本指南介绍的 <em>R</em> 语言<span class="term">Meta分析</span>基础工具，我们对此深表感谢。我们尤其要感谢 Guido Schwarzer 和 Wolfgang Viechtbauer，他们分别负责维护 <strong>{meta}</strong> 包和 <strong>{metafor}</strong> 包。没有你们的努力和奉献，就不会有本指南，也不会有整个 <em>R</em> 语言<span class="term">Meta分析</span>社区。</p>
<p>我们还要特别感谢 Luke McGuinness，他是出色的 <strong>{robvis}</strong> 包的作者。他为本书增写了介绍偏倚风险可视化的一章，读者可在本书的配套网站上查阅。Luke，我们由衷感谢你一直以来对这个项目的支持。</p>
<p>最后，我们要感谢 Lea Schuurmans、Paula Kuper 和 Antonia Sprenger 在本书的编写和编排过程中给予我们的支持。</p>
<p><br/></p>
<p>埃尔朗根、阿姆斯特丹、京都和慕尼黑</p>
<p style="text-align:right;">
<strong>Mathias, Pim, Toshi &amp; David</strong>
</p>
<p><br/></p>
</div>
</div>
<nav aria-label="本页内容" data-toggle="toc" id="toc"><h2>本页内容</h2>
<ul class="nav navbar-nav" id="markdown-toc">
<li><a class="nav-link" href="#preface" id="markdown-toc-前言">前言</a></li>
<li><a class="nav-link" href="#this-book-is-for-mortals" id="markdown-toc-本书写给普通人">本书写给“普通人”</a></li>
<li><a class="nav-link" href="#topics-covered-in-the-book" id="markdown-toc-本书涵盖的主题">本书涵盖的主题</a></li>
<li>
<a class="nav-link" href="#how-to-use-this-book" id="markdown-toc-如何使用本书">如何使用本书</a><ul class="nav navbar-nav">
<li><a class="nav-link" href="#work-flow" id="markdown-toc-工作流程">工作流程</a></li>
<li><a class="nav-link" href="#companion-r-package" id="markdown-toc-配套-r-包">配套 R 包</a></li>
<li><a class="nav-link" href="#text-boxes" id="markdown-toc-文本框">文本框</a></li>
</ul>
</li>
<li><a class="nav-link" href="#conventions" id="markdown-toc-约定">书写约定</a></li>
<li>
<a class="nav-link" href="#what-to-do-when-you-are-stuck" id="markdown-toc-当你卡住时该怎么办">遇到困难时怎么办</a><ul class="nav navbar-nav">
<li><a class="nav-link" href="#do-not-panic" id="markdown-toc-不要惊慌">不要惊慌</a></li>
<li><a class="nav-link" href="#google" id="markdown-toc-google">Google</a></li>
<li><a class="nav-link" href="#stackoverflow-crossvalidated" id="markdown-toc-stackoverflow-与-crossvalidated">StackOverflow 与 CrossValidated</a></li>
<li><a class="nav-link" href="#contact-us" id="markdown-toc-联系我们">联系我们</a></li>
</ul>
</li>
<li><a class="nav-link" href="#acknowledgments" id="markdown-toc-致谢">致谢</a></li>
</ul>
<div class="book-extra">
<ul class="list-unstyled">
</ul>
</div>
</nav>
</div>
</article>
<script defer src="/assets/reading-notes/dmar-note-01/welcome.js"></script>
</div>
