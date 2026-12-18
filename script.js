const translations = new Map([
  ["Human γδ T cell", "人类 γδ T 细胞"],
  ["Virtual model", "虚拟细胞模型"],
  ["Model prediction", "模型预测"],
  ["Cell signalling", "细胞信号传递"],
  ["Target DNA", "目标 DNA"],
  ["Edit designs", "候选编辑方案"],
  ["Mixed cells", "混合细胞群"],
  ["γδ T cell", "γδ T 细胞"],
  ["View original Figure 5a–c ↗", "查看论文原图 5a–c ↗"],
  ["Science · AI · Biology", "科学 · 人工智能 · 生物学"],
  ["Read the research note ↗", "阅读研究手记 ↗"],
  ["LKS Faculty of Medicine", "香港大学李嘉诚医学院"],
  ["25 November 2026 · Hong Kong", "2026 年 11 月 25 日 · 香港"],
  ["Read the preprint on bioRxiv ↗", "在 bioRxiv 阅读预印本 ↗"],
  ["Multi-level prediction and landscape characterization of human γδ T cells across single-cell and spatial transcriptomic atlases", "跨单细胞与空间转录组图谱的人类 γδ T 细胞多层次预测与状态图谱构建"],
  ["Overview of gdTProfiler", "gdTProfiler 概览"],
  ["Wen, Huang & Park, bioRxiv (2026)", "Wen, Huang & Park, bioRxiv (2026)"],
  ["I have submitted my first sole first-author paper to bioRxiv. This is my final-year project in Prof. Yuanhua Huang’s lab at HKU, co-supervised by Prof. Sung Hee Park at Soongsil University.", "我的第一篇独立第一作者论文已提交至 bioRxiv。这是我在港大 Yuanhua Huang 教授实验室完成的毕业年项目，由崇实大学 Sung Hee Park 教授共同指导。"],
  ["γδ T cells are hard to identify in single-cell RNA-seq data, because their TCR is often not captured and they share many genes with αβ T cells and NK cells. In this project, I developed gdTProfiler. It identifies γδ T, αβ T and NK cells, predicts Vδ1/Vδ2 subtype from non-TCR genes, and describes cell state with eight gene programmes. I also used it to build a γδ T-cell state atlas of 182,638 cells from eight datasets.", "在单细胞 RNA 测序数据中，γδ T 细胞很难被识别：它们的 TCR 常常没有被测到，而且与 αβ T 细胞和 NK 细胞共享很多基因。在这个项目中，我开发了 gdTProfiler。它可以识别 γδ T、αβ T 和 NK 细胞，用非 TCR 基因预测 Vδ1/Vδ2 亚型，并用八个基因程序描述细胞状态。我还用它构建了一个 γδ T 细胞状态图谱，包含来自八个数据集的 182,638 个细胞。"],
  ["I finished this project from start to end in five months, from collecting data and building the model to writing the paper. I learned a lot along the way.", "我用五个月从头到尾完成了这个项目，从收集数据、搭建模型到写论文。这个过程中我学到了很多。"],
  ["Thank you", "致谢"],
  ["I want to thank my two co-supervisors, Prof. Yuanhua Huang and Prof. Sung Hee Park, for their guidance and support. Without them, I could not have finished this project in five months.", "感谢我的两位导师 Yuanhua Huang 教授和 Sung Hee Park 教授的指导与支持。没有他们，我不可能在五个月内完成这个项目。"],
  ["γδ T-cell state atlas: 182,638 cells from eight single-cell datasets.", "γδ T 细胞状态图谱：来自八个单细胞数据集的 182,638 个细胞。"],
  ["Links", "链接"],
  ["Paper, code and resources", "论文、代码与相关资源"],
  ["Code", "代码"],
  ["GitHub ↗", "GitHub ↗"],
  ["Atlas", "图谱"],
  ["Interactive atlas ↗", "交互式图谱 ↗"],
  ["Docs", "文档"],
  ["Documentation ↗", "使用文档 ↗"],
  ["Preprint", "预印本"],
  ["Skip to content", "跳至正文"],
  ["About", "关于我"],
  ["Experience", "经历"],
  ["View poster ↗", "查看海报 ↗"],
  ["Experimental research", "实验研究"],
  ["HKU Medicine · 2025", "港大医学院 · 2025"],
  ["Synthetic lethality in glioblastoma", "胶质母细胞瘤中的合成致死机制"],
  ["Investigated RPP25 and RPP25L gene redundancy using CRISPR-Cas9 knockout and GFP competition assays, identifying RPP25L as a potential therapeutic target in glioblastoma.", "通过 CRISPR-Cas9 基因敲除与 GFP 竞争实验研究 RPP25 和 RPP25L 的基因冗余关系，并发现 RPP25L 可能成为胶质母细胞瘤的治疗靶点。"],
  ["CRISPR-Cas9 · FACS · Cancer biology", "CRISPR-Cas9 · 流式细胞术 · 肿瘤生物学"],
  ["Full research poster ↗", "完整研究海报 ↗"],
  ["View 19-page deck ↗", "查看 19 页报告 ↗"],
  ["Investment research", "投资研究"],
  ["The next frontier in human-relevant drug discovery", "更贴近人体的药物研发新浪潮"],
  ["A global landscape of organoid and organ-on-chip platforms, covering technology maturity, regulation, market growth, competitive positioning, and investment opportunities.", "梳理全球类器官与器官芯片平台，覆盖技术成熟度、监管趋势、市场增长、竞争格局与投资机会。"],
  ["Market mapping · VC thesis", "市场图谱 · 风投逻辑"],
  ["Open deck ↗", "打开报告 ↗"],
  ["Download report ↓", "下载报告 ↓"],
  ["Equity research", "公司研究"],
  ["Valuing an AI-for-Science platform", "如何估值 AI for Science 平台"],
  ["A 32-page company analysis connecting XtalPi’s AI, quantum physics, and robotic laboratory platform with commercial validation, competition, financial performance, DCF valuation, and risk.", "一份 32 页的晶泰科技公司分析，串联其人工智能、量子物理与机器人实验室平台，并评估商业验证、竞争格局、财务表现、DCF 估值与风险。"],
  ["DCF · Comparables · AI4Science", "DCF · 可比公司 · AI4Science"],
  ["Download analysis ↓", "下载分析 ↓"],
  ["Research & features", "研究与报道"],
  ["Research poster · 2024", "研究海报 · 2024"],
  ["HKU Medicine", "港大医学院"],
  ["Targeting Rac1 in hepatocellular carcinoma", "以 Rac1 为靶点探索肝细胞癌治疗"],
  ["Studied the binding and potential anticancer effects of N-acryloylindole compounds using protein expression, gel-based ABPP, and MTT assays.", "通过蛋白表达、凝胶 ABPP 与 MTT 实验，研究 N-丙烯酰吲哚类化合物的结合机制及潜在抗癌作用。"],
  ["Open full poster ↗", "查看完整海报 ↗"],
  ["Read feature ↗", "阅读人物报道 ↗"],
  ["Profile · July 2026", "人物报道 · 2026 年 7 月"],
  ["A Chinese-language alumni feature reflecting on twelve years at Donghua, studying biomedical sciences at HKU, and an exchange experience at UBC.", "一篇中文校友人物报道，回望在东华的十二年、港大生物医学求学经历，以及在 UBC 的交换生活。"],
  ["Read on WeChat ↗", "在微信阅读 ↗"],
  ["23–26 July 2026 · Shenzhen", "2026 年 7 月 23–26 日 · 深圳"],
  ["Medical Technology Innovation Bootcamp · Shenzhen InnoX Academy", "医疗科技创新训练营 · 深圳科创学院"],
  ["Four days, seven patient conversations, one idea reframed—and a reminder that the sharpest product insight often begins at the bedside.", "四天、七次患者访谈、一次产品理念的重塑——也再次提醒我：最敏锐的产品洞察，往往始于病床边。"],
  ["Presenting CuraPatch", "展示 CuraPatch"],
  ["Final pitch · Shenzhen InnoX Academy", "最终路演 · 深圳科创学院"],
  ["From 23 to 26 July, I joined Shenzhen InnoX Academy’s 2026 Medical Technology Innovation Bootcamp. Our team, KLOVR Health, began with a difficult question: what happens to a diabetic-foot wound in the long, uncertain hours between dressing changes and hospital visits?", "7 月 23 日至 26 日，我参加了深圳科创学院 2026 医疗科技创新训练营。我们 KLOVR Health 团队从一个棘手的问题出发：在两次换药与复诊之间漫长而充满不确定性的时间里，糖尿病足创面究竟发生着什么？"],
  ["At the Department of Endocrinology at Shenzhen University Affiliated Huanan Hospital, we interviewed seven people living with diabetes. The conversations made the problem more precise. For older patients and family caregivers, a wound covered by a dressing can become a “care black box”: changes are hard to judge, warning signs may appear late, and every trip back to hospital carries time, mobility, and emotional costs.", "在深圳大学附属华南医院内分泌科，我们访谈了七位糖尿病患者。交谈让问题逐渐清晰：对年长患者和家庭照护者而言，被敷料覆盖的伤口很容易成为一个“护理黑箱”——变化难以判断，预警可能来得太迟，而每次返院都伴随着时间、行动与情绪成本。"],
  ["What we learned", "我们的发现"],
  ["Home wound care does not only need a better dressing. It needs continuous sensing, informed interpretation, and feedback at the moment it matters.", "居家创面护理需要的不只是一片更好的敷料，更需要持续感知、可靠判断，以及在关键时刻及时反馈。"],
  ["Patient discovery at Shenzhen University Affiliated Huanan Hospital. The patient’s identity is obscured.", "在深圳大学附属华南医院开展患者访谈；患者身份信息已作遮挡处理。"],
  ["Turning field observations into a product point of view.", "将一线观察转化为产品视角。"],
  ["Our concept · CuraPatch", "我们的构想 · CuraPatch"],
  ["From passive coverage to a connected care loop.", "从被动覆盖走向互联护理闭环。"],
  ["We proposed an AI-enabled smart dressing for chronic wounds: sensing wound biomarkers, interpreting risk, supporting targeted treatment, and sharing progress with patients, families, and clinicians.", "我们提出一款面向慢性创面的 AI 智能敷料：感知创面生物标志物、判断风险、支持精准治疗，并与患者、家属和临床医生共享恢复进展。"],
  ["Monitor", "监测"],
  ["Track changes in the wound environment.", "追踪创面环境变化。"],
  ["Interpret", "判断"],
  ["Flag stable, inflammatory, or infection-risk states.", "识别稳定、炎症或感染风险状态。"],
  ["Respond", "响应"],
  ["Support treatment and timely clinical follow-up.", "支持治疗与及时临床随访。"],
  ["Explaining how the monitoring interface could make wound progress legible to families and clinicians.", "介绍监测界面如何让家属与临床医生清晰了解创面进展。"],
  ["Recognition", "荣誉"],
  ["Best Insight Award", "最佳洞察奖"],
  ["2026 Medical Technology Innovation Bootcamp", "2026 医疗科技创新训练营"],
  ["Our team received the award for grounding the concept in first-principles research, clinical conversations, and the lived concerns of patients and caregivers.", "我们的方案以第一性原理研究、临床访谈，以及患者与照护者的真实关切为基础，因此获得最佳洞察奖。"],
  ["Read the 22-page project deck", "阅读 22 页项目报告"],
  ["Issued 26 July 2026", "颁发于 2026 年 7 月 26 日"],
  ["2026 — Present", "2026 — 至今"],
  ["Machine Learning Research Intern", "机器学习研究实习生"],
  ["Centre for Oncology and Immunology", "肿瘤与免疫学研究中心"],
  ["Exchange Student", "交换生"],
  ["Shenzhen InnoX Medical Technology Innovation Bootcamp", "深圳科创学院医疗科技创新训练营"],
  ["Asia-Pacific program", "亚太地区项目"],
  ["C.V. Starr Scholarship", "C.V. Starr 奖学金"],
  ["The University of Hong Kong", "香港大学"],
  ["BBMS Research Scholarship", "生物医学科学研究奖学金"],
  ["Reaching Out Award", "外展体验奖"],
  ["Hong Kong Government", "香港特别行政区政府"],
  ["Email", "邮件"],
  ["Hong Kong", "香港"],
  ["AI for Science · Machine learning", "AI for Science · 机器学习"],
  ["Vanderbilt · 2026–present", "Vanderbilt · 2026 年至今"],
  ["Testing cell–cell communication models against perturbations", "用扰动数据检验细胞间通讯模型"],
  ["Building a causal validation framework for more than ten cell–cell communication inference methods, using perturbation-derived ground truth across 14 independent GEO studies and more than 10 million cells. Early results show that proxy metrics can overstate real-world accuracy.", "我正在建立因果验证框架，以扰动实验衍生的真实标签评估十余种细胞间通讯推断方法，涵盖 14 项独立 GEO 研究和超过 1,000 万个细胞。初步结果显示，代理指标可能高估模型在真实场景中的准确性。"],
  ["Single-cell data · Causal validation · Benchmarking", "单细胞数据 · 因果验证 · 基准评测"],
  ["Research in progress", "研究进行中"],
  ["Single-cell machine learning", "单细胞机器学习"],
  ["HKU · 2026", "香港大学 · 2026"],
  ["gdTProfiler for human γδ T cells", "gdTProfiler 人类 γδ T 细胞研究"],
  ["I developed gdTProfiler to identify human γδ T cells and predict their subtypes from single-cell RNA data. For cell identification, the joint classifier achieved 0.99 average precision on held-out donors and external datasets. I also mapped eight gene expression programmes across 182,638 records from eight datasets.", "我开发了 gdTProfiler，利用单细胞 RNA 数据识别人类 γδ T 细胞并预测其亚型。联合分类器在未参与训练的供体和外部数据集上识别细胞类型时，平均精确率达到 0.99。我还汇集了 8 个数据集中的 182,638 条记录，绘制了 8 种基因表达程序的分布图。"],
  ["scRNA-seq · scVI · Immunology", "单细胞 RNA 测序 · scVI · 免疫学"],
  ["AI-enabled gene editing", "AI 辅助基因编辑"],
  ["COI · 2026", "COI · 2026"],
  ["Evaluating designs for prime editing", "评估先导编辑方案"],
  ["Contributed to a project combining large language models and high-throughput screening to optimize prime-editing efficiency. Sequence, phylogenetic, conservation, and experimental analyses helped guide follow-up work on delivery contexts and loci.", "我参与了结合大语言模型与高通量筛选、以优化先导编辑效率的项目。序列、系统发育、保守性和实验分析为后续递送场景与靶点研究提供了参考。"],
  ["Prime editing · Sequence analysis · Screening", "先导编辑 · 序列分析 · 高通量筛选"],
  ["Research experience", "研究经历"],
  ["View on GitHub ↗", "在 GitHub 查看 ↗"],
  ["An AI wardrobe assistant for clothing discovery and outfit choices.", "帮助整理衣橱、探索穿搭的 AI 助手。"],
  ["More projects", "更多项目"],
  ["Explore my public repositories on GitHub.", "浏览我在 GitHub 上的公开项目。"],
  ["Visit profile ↗", "查看个人主页 ↗"],
  ["School of Computer Science, Vanderbilt University", "范德堡大学计算机科学学院"],
  ["Building causal benchmarks for cell–cell communication inference using perturbation-derived ground truth.", "使用扰动实验衍生的真实标签，为细胞间通讯推断建立因果基准。"],
  ["May–Aug 2026", "2026 年 5–8 月"],
  ["Machine Learning Research Intern · Final-Year Project Student", "机器学习研究实习生 · 毕业年研究项目学生"],
  ["School of Computing and Data Science & School of Biomedical Sciences, HKU", "香港大学计算与数据科学学院及生物医学科学学院"],
  ["Developed a machine-learning framework for cross-tissue prediction of human γδ T cells from single-cell transcriptomes.", "开发机器学习框架，从单细胞转录组中跨组织预测人类 γδ T 细胞。"],
  ["Jan–Jun 2026", "2026 年 1–6 月"],
  ["Student Research Assistant · Honorary Research Associate", "学生研究助理 · 名誉研究助理"],
  ["Contributed to prime-editing optimization with large language models and high-throughput screening.", "参与运用大语言模型和高通量筛选优化先导编辑。"],
  ["Jun 2026 — Present", "2026 年 6 月至今"],
  ["Investment Analyst Intern", "投资分析实习生"],
  ["GF Xinde · Healthcare & Technology", "广发信德 · 医疗健康与科技"],
  ["Concise industry and technology due diligence across healthcare and AI-enabled care.", "聚焦医疗健康与 AI 医疗的行业及技术尽职调查。"],
  ["Sep–Dec 2025", "2025 年 9–12 月"],
  ["University of British Columbia", "英属哥伦比亚大学"],
  ["Studied neuroscience, immunology, biomechanics, and corporate finance.", "学习神经科学、免疫学、生物力学与公司金融。"],
  ["Jun–Sep 2025", "2025 年 6–9 月"],
  ["Summer Research Intern · CRISPR and Gene Editing", "暑期研究实习生 · CRISPR 与基因编辑"],
  ["Studied RPP25/RPP25L synthetic lethality in glioblastoma with CRISPR-Cas9 knockout and rescue experiments.", "通过 CRISPR-Cas9 敲除与救援实验研究胶质母细胞瘤中的 RPP25/RPP25L 合成致死机制。"],
  ["Jun–Sep 2024", "2024 年 6–9 月"],
  ["Summer Research Intern · Anticancer Drug Development", "暑期研究实习生 · 抗癌药物研发"],
  ["HKU LKS Faculty of Medicine", "香港大学李嘉诚医学院"],
  ["Investigated N-acryloylindole compounds targeting Rac1 in hepatocellular carcinoma cells.", "研究靶向肝细胞癌细胞 Rac1 的 N-丙烯酰吲哚类化合物。"],
  ["Oct 2023–May 2024", "2023 年 10 月–2024 年 5 月"],
  ["Student Research Assistant · Cellular Ageing", "学生研究助理 · 细胞衰老研究"],
  ["HKU School of Biomedical Sciences", "香港大学生物医学科学学院"],
  ["Screened royal-jelly components for potential effects on cellular senescence.", "筛选蜂王浆成分对细胞衰老的潜在影响。"],
  ["McKinsey Next Generation Women Leaders", "麦肯锡新世代女性领袖项目"],
  ["Research", "研究"],
  ["Journal", "手记"],
  ["CV", "简历"],
  ["Community", "社区"],
  ["Have an idea to test?", "有想验证的想法吗？"],
  ["I welcome thoughtful collaboration on AI for Science, useful research tools, and early-stage prototypes.", "欢迎围绕 AI for Science、科研工具与早期原型开展有想法的合作。"],
  ["Explore my GitHub profile ↗", "浏览我的 GitHub 主页 ↗"],
  ["Education & capabilities", "教育与能力"],
  ["Education", "教育背景"],
  ["Expected 2027 · GPA 3.78/4.00 · Science GPA 3.80/4.30", "预计 2027 年毕业 · GPA 3.78/4.00 · 理学院 GPA 3.80/4.30"],
  ["Exchange: University of British Columbia, Sep–Dec 2025", "交换经历：英属哥伦比亚大学，2025 年 9–12 月"],
  ["Methods & tools", "方法与工具"],
  ["Computational + experimental", "计算与实验"],
  ["Programming:", "编程："],
  ["Machine learning:", "机器学习："],
  ["Research:", "研究："],
  ["Selected presentations", "代表性报告"],
  ["Research communication", "学术交流"],
  ["Cross-tissue machine-learning prediction of human γδ T cells · Final-year project poster, HKU, 2026", "基于机器学习的跨组织人类 γδ T 细胞预测 · 港大毕业年项目海报，2026"],
  ["Synthetic lethality in glioblastoma · Research poster, HKU Medicine, 2025", "胶质母细胞瘤中的合成致死 · 港大医学院研究海报，2025"],
  ["Rac1-targeting compounds in liver cancer · Research poster, HKU Medicine, 2024", "肝癌 Rac1 靶向化合物 · 港大医学院研究海报，2024"],
  ["Honours & awards", "荣誉与奖项"],
  ["GitHub", "GitHub"],
  ["HKU", "香港大学"],
  ["· Double major in Computer Science · Minor in Finance", "· 计算机科学双主修 · 金融辅修"],
  ["Python, R, JavaScript", "Python、R、JavaScript"],
  ["PyTorch, scVI/scANVI, variational autoencoders, logistic regression, random forests, model evaluation", "PyTorch、scVI/scANVI、变分自编码器、逻辑回归、随机森林与模型评估"],
  ["single-cell RNA-seq, perturbation analysis, CRISPR-Cas9, flow cytometry, high-throughput screening", "单细胞 RNA 测序、扰动分析、CRISPR-Cas9、流式细胞术与高通量筛选"],
  ["A Streamlit research dashboard combining Gaussian HMM market regimes, clinical catalysts, MongoDB-backed evidence, and a Gemini agent built with Google ADK. Sample mode uses fictional data.", "一个 Streamlit 医疗健康研究仪表盘，结合高斯隐马尔可夫模型识别市场状态、临床催化事件、MongoDB 证据库，以及基于 Google ADK 构建的 Gemini 智能体。示例模式使用虚构数据。"],
  ["A wearable-AI prototype exploring personal migraine vulnerability 24–72 hours before symptoms. It brings wearable, behavioral, and cycle-context signals together, compares them with personal baselines, and explains key factors. The demo uses synthetic data; it is not clinically validated.", "一个可穿戴 AI 原型，探索症状出现前 24–72 小时的个体偏头痛易感性。项目结合可穿戴设备、行为与周期背景信号，与个人基线进行比较，并解释主要影响因素。演示使用合成数据，尚未经过临床验证。"],
  ["Bachelor of Biomedical Sciences", "生物医学科学学士"],
  ["Synthetic-data demo · Exploratory prototype · Not clinically validated", "合成数据演示 · 探索性原型 · 尚未经过临床验证"],
  ["Explore PreMigra on GitHub ↗", "在 GitHub 探索 PreMigra ↗"],
  ["HealthQuant Agent", "HealthQuant 智能体"],
  ["An AI-powered cross-timezone companionship app with shared 3D spaces, AI avatars, daily-life replays, and ambient voice memories—designed to make loved ones feel more present.", "一款跨时区 AI 陪伴应用，通过共享 3D 空间、AI 虚拟形象、日常生活回放与环境语音记忆，让异地亲友拥有更强的陪伴感。"],
  ["AI for Science", "科学智能"],
  ["Computational Biology", "计算生物学"],
  ["I’m a Biomedical Sciences and Computer Science student at the University of Hong Kong.", "我在香港大学主修生物医学科学和计算机科学。"],
  ["I use machine learning to understand how immune cells communicate.", "我用机器学习研究免疫细胞如何相互传递信号。"],
  ["View research", "查看研究"],
  ["Selected research", "精选研究"],
  ["Duke-NUS · Upcoming", "Duke-NUS · 即将开展"],
  ["Virtual Immunity for human γδ T cells", "人类 γδ T 细胞的虚拟免疫研究"],
  ["Duke-NUS Medical School", "Duke-NUS 医学院"],
  ["How does gene expression in human γδ T cells change across biological contexts? At Duke-NUS, I plan to build on gdTProfiler and use single-cell data to explore a virtual assay for these cells.", "在不同的生物环境中，人类 γδ T 细胞的基因表达会如何变化？我计划在 Duke-NUS 以 gdTProfiler 为基础，利用单细胞数据，探索如何在计算机上模拟这些细胞的反应。"],
  ["Supervisor · Prof. Jinmiao Chen", "导师 · Jinmiao Chen 教授"],
  ["About gdTProfiler ↗", "了解 gdTProfiler ↗"],
  ["Expected Dec 2026", "预计 2026 年 12 月"],
  ["Incoming Research Project · Virtual Immunity", "拟开展的研究项目 · 虚拟免疫"],
  ["Duke-NUS Medical School · Prof. Jinmiao Chen", "Duke-NUS 医学院 · Jinmiao Chen 教授"],
  ["I plan to extend gdTProfiler to model how human γδ T-cell transcriptional states vary across biological contexts.", "计划在 gdTProfiler 的基础上，模拟人类 γδ T 细胞的转录状态如何随生物环境变化。"],
  ["View project →", "查看项目 →"],
  ["View all research", "全部研究"],
  ["Cell–cell communication", "细胞间通讯"],
  ["How well do models predict signals between cells?", "模型能准确预测细胞之间的信号吗？"],
  ["gdTProfiler and the γδ T-cell atlas", "gdTProfiler 与 γδ T 细胞图谱"],
  ["Gene editing", "基因编辑"],
  ["About me", "关于我"],
  ["I’m Kaelyn Ka Ning Wen. At HKU, I double major in Biomedical Sciences and Computer Science, with a minor in Finance. I speak English, Cantonese, and Mandarin.", "我是 Kaelyn Ka Ning Wen。除了在港大修读生物医学科学和计算机科学，我也辅修金融。我会说英语、粤语和普通话。"],
  ["My research at Vanderbilt and HKU focuses on how we can test machine learning predictions against biological evidence. I’ve worked on cell communication, single-cell immunology, and gene editing.", "在范德堡大学和香港大学，我关注如何用生物学证据验证机器学习模型的预测。我的研究涉及细胞间通讯、单细胞免疫学与基因编辑。"],
  ["View my CV", "查看简历"],
  ["Get in touch", "联系我"],
  ["Research note", "研究手记"],
  ["Field note", "一线手记"],
  ["Listening before building.", "从倾听患者开始"],
  ["GitHub projects", "GitHub 项目"],
  ["Tools and experiments I’ve built with small teams, from an app for long-distance relationships to research dashboards.", "这里收录了我和小团队一起开发的工具与实验项目，从异地陪伴应用到研究数据看板。"],
  ["My work spans computational biology, single-cell machine learning, and gene editing. Earlier projects include cancer biology and healthcare investment research.", "我主要研究计算生物学、单细胞机器学习与基因编辑，也做过肿瘤生物学和医疗健康投资研究。"],
]);

const attributeTranslations = new Map([
  ["An arrow connects a human γδ T cell to its digital model on a laptop.", "箭头从人类 γδ T 细胞指向电脑屏幕上的虚拟细胞模型。"],
  ["A predicted connection between two cells is compared with signals passing between them.", "左侧是模型预测的细胞间连接，右侧是细胞间传递信号的示意图。"],
  ["A highlighted DNA target branches into three candidate editing designs.", "从高亮标出的 DNA 靶点引出三种候选编辑方案。"],
  ["A magnifying glass highlights one γδ T cell in a mixed cell population.", "放大镜突出显示混合细胞群中的一个 γδ T 细胞。"],
  ["Duke-NUS Medical School", "Duke-NUS 医学院"],
  ["StatBiomed Lab", "StatBiomed 实验室"],
  ["HKU Medicine", "香港大学李嘉诚医学院"],
  ["Main navigation", "主导航"],
  ["Language selection", "语言选择"],
  ["Kaelyn Wen, home", "Kaelyn Wen，返回首页"],
  ["Portrait of Kaelyn Wen", "Kaelyn Wen 的肖像"],
  ["Open CRISPR glioblastoma research poster", "打开 CRISPR 胶质母细胞瘤研究海报"],
  ["Preview of Kaelyn's CRISPR glioblastoma research poster", "Kaelyn 的 CRISPR 胶质母细胞瘤研究海报预览"],
  ["Open organoid and organ-on-chip industry research deck", "打开类器官与器官芯片行业研究报告"],
  ["Cover of Kaelyn's organoid and organ-on-chip industry research deck", "Kaelyn 的类器官与器官芯片行业研究报告封面"],
  ["Download XtalPi company analysis", "下载晶泰科技公司分析"],
  ["Preview of Kaelyn's XtalPi company analysis", "Kaelyn 的晶泰科技公司分析预览"],
  ["Open Rac1 liver cancer research poster", "打开 Rac1 肝癌研究海报"],
  ["Preview of Kaelyn's Rac1 liver cancer research poster", "Kaelyn 的 Rac1 肝癌研究海报预览"],
  ["Read Donghua student growth story featuring Kaelyn Wen", "阅读关于 Kaelyn Wen 的东华成长故事"],
  ["Screenshot of a Donghua High School feature about Kaelyn Wen", "东华高级中学 Kaelyn Wen 人物报道截图"],
  ["Kaelyn presenting the CuraPatch concept at Shenzhen InnoX Academy", "Kaelyn 在深圳科创学院展示 CuraPatch 构想"],
  ["Kaelyn and her team conducting a patient interview at Shenzhen University Affiliated Huanan Hospital", "Kaelyn 与团队在深圳大学附属华南医院开展患者访谈"],
  ["KLOVR Health team developing their medical technology concept", "KLOVR Health 团队打磨医疗科技构想"],
  ["Kaelyn explaining the CuraPatch monitoring interface during the final presentation", "Kaelyn 在最终展示中介绍 CuraPatch 监测界面"],
  ["Best Insight Award certificate from the 2026 Medical Technology Innovation Bootcamp", "2026 医疗科技创新训练营最佳洞察奖证书"],
  ["Vanderbilt University", "范德堡大学"],
  ["The University of Hong Kong", "香港大学"],
  ["Centre for Oncology and Immunology", "肿瘤与免疫学研究中心"],
  ["GF Xinde", "广发信德"],
  ["University of British Columbia", "英属哥伦比亚大学"],
]);

const englishText = new WeakMap();
const englishAttributes = new WeakMap();

const textNodes = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
  acceptNode(node) {
    return node.parentElement?.closest("script, style, [aria-hidden=true]") || !node.textContent.trim()
      ? NodeFilter.FILTER_REJECT
      : NodeFilter.FILTER_ACCEPT;
  },
});

while (walker.nextNode()) {
  const node = walker.currentNode;
  englishText.set(node, node.textContent);
  textNodes.push(node);
}

const translatableElements = [...document.querySelectorAll("[aria-label], [alt]")];
translatableElements.forEach((element) => {
  englishAttributes.set(element, {
    ariaLabel: element.getAttribute("aria-label"),
    alt: element.getAttribute("alt"),
  });
});

function translatedText(original, language) {
  if (language === "en") return original;
  const trimmed = original.trim();
  const translated = translations.get(trimmed);
  return translated ? original.replace(trimmed, translated) : original;
}

function setLanguage(language) {
  const activeLanguage = language === "zh" ? "zh" : "en";
  document.documentElement.lang = activeLanguage === "zh" ? "zh-Hans" : "en";

  textNodes.forEach((node) => {
    node.textContent = translatedText(englishText.get(node), activeLanguage);
  });

  translatableElements.forEach((element) => {
    const originals = englishAttributes.get(element);
    for (const attribute of ["ariaLabel", "alt"]) {
      const name = attribute === "ariaLabel" ? "aria-label" : "alt";
      const original = originals[attribute];
      if (!original) continue;
      element.setAttribute(name, activeLanguage === "zh" ? attributeTranslations.get(original) || original : original);
    }
  });

  document.title = activeLanguage === "zh"
    ? "Kaelyn Wen — AI for Science 与计算生物学"
    : "Kaelyn Wen — AI for Science & Computational Biology";
  const description = document.querySelector('meta[name="description"]');
  if (description) {
    description.content = activeLanguage === "zh"
      ? "Kaelyn Wen 专注于 AI for Science、计算生物学、单细胞机器学习与生物医学研究。"
      : "Kaelyn Wen is an AI for Science researcher working across computational biology, single-cell machine learning, and biological discovery.";
  }

  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === activeLanguage));
  });
}

document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
    try {
      localStorage.setItem("kaelyn-language", button.dataset.lang);
    } catch { /* The switch still works without persistent storage. */ }
  });
});

let language = navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
try {
  language = localStorage.getItem("kaelyn-language") || language;
} catch { /* Use the browser language when storage is disabled. */ }
setLanguage(language);

const panels = document.querySelectorAll("[data-view-panel]");
const navigation = document.querySelectorAll(".site-header nav a");

function showDestination() {
  const id = location.hash.slice(1);
  if (id === "main") return;
  const destination = document.getElementById(id);
  const current = destination?.closest("[data-view-panel]") || document.getElementById("home");
  panels.forEach(panel => { panel.hidden = panel !== current; });
  navigation.forEach(link => {
    if (link.hash === "#" + current.id) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  const target = current.contains(destination) ? destination : current;
  if (id) {
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    target.scrollIntoView();
  }
}

window.addEventListener("hashchange", showDestination);
showDestination();
document.getElementById("year").textContent = new Date().getFullYear();
