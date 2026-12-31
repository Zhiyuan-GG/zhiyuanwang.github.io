---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

Hi, I'm Zhiyuan Wang. I am a first-year PhD student in the Department of Data Science at City University of Hong Kong (CityUHK), and I am very fortunate to be advised by Prof. [Kaidi Xu](https://scholar.google.com/citations?user=lYK0wlsAAAAJ&hl=en). Previously, I received my master's degree in Computer Science and Technology at the University of Electronic Science and Technology of China (UESTC), where I was advised by Prof. [Xiaoshuang Shi](https://scholar.google.com/citations?user=BWGQt3YAAAAJ&hl=en) in the Trust Intelligent Medical (TIM) Lab. 

My research interests include Uncertainty Quantification and Conformal Prediction. 

I am very excited about potential collaboration opportunities! If you share similar research interests and find my work interesting, I warmly welcome you to contact me via email!


# 🤖 Research
- Hallucination detection via uncertainty decomposition and quantification; 
- Task-specific risk control via split conformal prediction, confidence interval calibration, and linear expectation constraint.
- Stability and Risk Gap of Threshold-Selection Rules.

# 🔥 News

<div style="max-height:280px; overflow-y:auto; border:1px solid #ccc; padding:10px;">
  <ul>
    <li><em>2026.12</em>: One paper was accepted by ICLR 2027.</li>
    <li><em>2026.11</em>: One paper was accepted by Engineering Applications of Artificial Intelligence.</li>
    <li><em>2026.08</em>: Two papers were accepted by EMNLP 2026.</li>
    <li><em>2026.06</em>: One paper was accepted by MICCAI 2026.</li>
    <li><em>2026.05</em>: Passed the Outstanding Master’s Thesis selection defense and received unanimous “Excellent” ratings.</li>
    <li><em>2026.05</em>: Admitted to the PhD program in Data Science at CityUHK.</li>
    <li><em>2026.05</em>: Two papers were accepted by ICML 2026.</li>
    <li><em>2025.11</em>: One paper was accepted by AAAI 2026.</li>
    <li><em>2025.10</em>: Awarded the National Scholarship for Graduate Students.</li>
    <li><em>2025.09</em>: Invited to serve as ICLR 2026 AC.</li>
    <li><em>2025.05</em>: One paper was accepted by ACL 2025.</li>
    <li><em>2025.02</em>: One paper was accepted by ICLR 2025.</li>
    <li><em>2025.01</em>: One paper was accepted by Engineering Applications of Artificial Intelligence.</li>
  </ul>
</div>

# 📚 Selected Publications 
(\*corresponding author; $^\dagger$equal contribution)
1. Beining Xu, Qiang Ma, Jiahao Yuan, Sichen Wang, Chengxi Kuang, Yixin Yang, **Zhiyuan Wang**\*, Kaidi Xu\*. How Many Answers Should We Retry? The Limits of Re-optimization after Conformal Calibration. <span style="color:red">*Arxiv Incoming*</span>.

1. **Zhiyuan Wang**$^\dagger$, Ximu Zeng$^\dagger$, Zijun Jia, Jiangzhang Gan, Kaidi Xu. Risk-Calibrated Evidence Retention for Offline Databases. <span style="color:red">*Arxiv Incoming*</span>.

1. **Zhiyuan Wang**, Yuanchang Ye, Jiahao Yuan, Jinghao Duan, Xiaoshuang Shi, Weijun Xie, Ye Wei, Kaidi Xu. [Predictable Prefix Expansion under Non-Monotonic Loss for Selective Prediction in Large Language Models](https://arxiv.org/abs/2611.21384). <span style="color:red">*Preprint*</span>.

1. Yuanchang Ye, **Zhiyuan Wang**, Hao Cheng, Weiyu Chen, Bhavya Kailkhura, Yu Liu, Kaidi Xu. [Score-Stratified Risk Control for Large Language Models under Distribution Shift](https://arxiv.org/abs/2612.33482). <span style="color:red">*Preprint*</span>, 2026.

1. **Zhiyuan Wang**$^\dagger$, Yuanchang Ye$^\dagger$, Jiahao Yuan, Jinghao Duan, Xiaoshuang Shi, Weijun Xie, Ye Wei, Kaidi Xu. [Stability-Compensated Threshold Calibration for Selection-Conditioned Risk Control in Large Language Models](https://arxiv.org/abs/2611.21384). <span style="color:red">*Preprint*</span>, 2026.

1. **Zhiyuan Wang**$^\dagger$, Binyu Tan$^\dagger$, Yu Wang$^\dagger$, Junyi Shen, Li Jiang, Xiaofeng Zhu, Kaidi Xu, Heng Tao Shen, Xiaoshuang Shi. [Risk Control Across Routing and Specialist Models in Medical AI](https://arxiv.org/abs/2612.35058). <span style="color:red">*Preprint*</span>, 2026.

1. Zijun Jia, Yuanchang Ye, Sen Jia, Yiyao Qian, Haoning Wang, Baojie Chen, Diyin Tang, Jinsong Yu\*, **Zhiyuan Wang**\*. [BalanceRAG: Joint Risk Calibration for Cascaded Retrieval-Augmented Generation](https://arxiv.org/abs/2605.20084). <span style="color:red">*Conference on Empirical Methods in Natural Language Processing (EMNLP)*</span>, Findings, 2026.

1. Anqi Hu, Zijun Jia, **Zhiyuan Wang**\*, Bo Fu\*. [MiRD: Reliable Set-Valued Prediction for Open-Ended Question Answering via Miscoverage Risk Decomposition](https://arxiv.org/abs/2605.27091). <span style="color:red">*Conference on Empirical Methods in Natural Language Processing (EMNLP)*</span>, Main, 2026.

1. Binyu Tan$^\dagger$, **Zhiyuan Wang**$^\dagger$, Jinhao Duan, Kaidi Xu, Heng Tao Shen, Xiaoshuang Shi, Fumin Shen. Conformal 3D Lesion Segmentation with Balanced Risk Control. <span style="color:red">*International Conference on Medical Image Computing and Computer-Assisted Intervention (MICCAI)*</span>, 2026. 

1. **Zhiyuan Wang**, Aniri, Tianlong Chen, Yue Zhang, Heng Tao Shen, Xiaoshuang Shi, Kaidi Xu. [LEC: Linear Expectation Constraints for Selection-Conditioned Risk Control in Selective Prediction and Routing Systems](https://arxiv.org/abs/2512.01556). <span style="color:red">*International Conference on Machine Learning (ICML)*</span>, Regular, 2026. 

1. **Zhiyuan Wang**, Jinhao Duan, Qingni Wang, Xiaofeng Zhu, Tianlong Chen, Xiaoshuang Shi, Kaidi Xu. [COIN: Uncertainty-Guarding Selective Question Answering for Foundation Models with Provable Risk Guarantees](https://ojs.aaai.org/index.php/AAAI/article/view/40667). <span style="color:red">*Annual AAAI Conference on Artificial Intelligence (AAAI)*</span>, Poster, 2026. 

1. **Zhiyuan Wang**$^\dagger$, Qingni Wang$^\dagger$, Yue Zhang, Tianlong Chen, Xiaofeng Zhu, Xiaoshuang Shi, Kaidi Xu. [SConU: Selective Conformal Uncertainty in Large Language Models](https://aclanthology.org/2025.acl-long.934/). <span style="color:red">*Annual Meeting of the Association for Computational Linguistics (ACL)*</span>, Main, 2025. 

1. **Zhiyuan Wang**, Jinhao Duan, Chenxi Yuan, Qingyu Chen, Tianlong Chen, Yue Zhang, Ren Wang, Xiaoshuang Shi, Kaidi Xu. [Word-Sequence Entropy: Towards Uncertainty Estimation in Free-Form Medical Question Answering Applications](https://www.sciencedirect.com/science/article/abs/pii/S0952197624017111). <span style="color:red">*Engineering Applications of Artificial Intelligence (EAAI)*</span>, 2025.

1. **Zhiyuan Wang**, Jinhao Duan, Lu Cheng, Yue Zhang, Qingni Wang, Xiaoshuang Shi, Kaidi Xu, Hengtao Shen, Xiaofeng Zhu. [ConU: Conformal Uncertainty in Large Language Models with Correctness Coverage Guarantees](https://aclanthology.org/2024.findings-emnlp.404/). <span style="color:red">*Conference on Empirical Methods in Natural Language Processing (EMNLP)*</span>, Findings, 2024.

# 🏆 Honors and Awards
- National Scholarship (2021, 2022, 2025)
- UESTC “Academic Youth” Graduate Student Honor Award (2025)
- UESTC Outstanding Graduate Students (2024, 2025×2)
- UESTC Scholarship for Outstanding Students (2023, 2024, 2025)
- CQUPT Honours Degrees (2023)
- Provincial Merit Student (2022)
- CQUPT First-class Scholarship (2020, 2021, 2022)
- CQUPT Merit Student (2020, 2021, 2022)

# 👨‍🎓 Education
- *Sep 2026 - Present*, City University of Hong Kong (CityUHK), Doctor of Data Science.
- *Sep 2023 - Jun 2026*, University of Electronic Science and Technology of China (UESTC), Master of Computer Science and Technology.
- *Sep 2019 - Jun 2023*, Chongqing University of Posts and Telecommunications (CQUPT), Bachelor of Internet of Things Engineering (*Hons*, *Rank 1/154*).

# 💬 Academic Services
**Program Committee Member of Conferences:**
ICLR, NeurIPS, ACL, EMNLP, NAACL, EACL, AACL, AAAI, ACM MM, WWW, IJCAI, ICASSP, CIKM

**Journal Reviewer:**
- IEEE Transactions on Image Processing
- Transactions on Machine Learning Research
- Neural Networks
- ACM Computing Surveys
- Array
- Information Processing and Management
- Chemometrics and Intelligent Laboratory Systems
- Neuroscience Bulletin
- Measurement
- Advanced Engineering Informatics
- Knowledge-Based Systems



