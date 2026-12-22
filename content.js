// The site's editable academic record. † and * are rendered only in the on-page author line.
// Set citationAuthors or citationTitle when the archival proceedings differ from the profile.
const topics = [
  {id:"uncertainty", title:"Uncertainty Quantification", body:"How can we tell which parts of a generated answer might be hallucinated?", context:"My work examines uncertainty at the level of words, whole answers, and sets of candidate responses. I use these signals to detect unreliable answers and decide when to abstain."},
  {id:"conformal", title:"Conformal Prediction", body:"How can we limit errors among the questions a model chooses to answer?", context:"I study task-specific risk control using split conformal prediction, confidence bounds, and linear expectation constraints. Applications range from answer sets and selective prediction to medical image segmentation."},
  {id:"stability", title:"Threshold Stability", body:"How much can risk change when we choose an acceptance threshold from a new sample?", context:"I study the gap between the risk measured during calibration and the risk on new examples. Two sources of this gap are the choice of threshold and changes in the distribution of uncertainty scores."}
];

const news = [
  ["2026-12","One paper accepted at <strong>ICLR 2027</strong>."],
  ["2026-11","One paper accepted by <strong>Engineering Applications of Artificial Intelligence</strong>."],
  ["2026-08","Two papers accepted at <strong>EMNLP 2026</strong>."],
  ["2026-06","One paper accepted at <strong>MICCAI 2026</strong>."],
  ["2026-05","Received unanimous “Excellent” ratings in the Outstanding Master’s Thesis selection defense."],
  ["2026-05","Admitted to the PhD program in Data Science at <strong>CityUHK</strong>."],
  ["2026-05","Two papers accepted at <strong>ICML 2026</strong>."],
  ["2025-11","One paper accepted at <strong>AAAI 2026</strong>."],
  ["2025-10","Received the <strong>National Scholarship</strong> for Graduate Students."],
  ["2025-09","Invited to serve as an Area Chair for <strong>ICLR 2026</strong>."],
  ["2025-05","One paper accepted at <strong>ACL 2025</strong>."],
  ["2025-02","One paper accepted at <strong>ICLR 2025</strong>."],
  ["2025-01","One paper accepted by <strong>Engineering Applications of Artificial Intelligence</strong>."]
];

const papers = [
  {
    id:"s2rc", label:"S²RC", title:"Score-Stratified Risk Control for Large Language Models under Distribution Shift",
    authors:"Yuanchang Ye, Zhiyuan Wang, Hao Cheng, Weiyu Chen, Bhavya Kailkhura, Yu Liu, Kaidi Xu",
    venue:"Preprint", year:2026, arxiv:"2612.33482", topics:["stability","uncertainty"],
    key:"ye2026score", summary:"The mix of easy and hard questions can change after calibration. S²RC groups questions by uncertainty score and uses unlabeled scores from the new population to bound the error rate among accepted answers."
  },
  {
    id:"sclec", label:"SC-LEC", title:"Stability-Compensated Threshold Calibration for Selection-Conditioned Risk Control in Large Language Models",
    authors:"Zhiyuan Wang†, Yuanchang Ye†, Jiahao Yuan, Jinghao Duan, Xiaoshuang Shi, Weijun Xie, Ye Wei, Kaidi Xu",
    citationAuthors:"Zhiyuan Wang, Yuanchang Ye, Jiahao Yuan, Jinhao Duan, Xiaoshuang Shi, Weijun Xie, Ye Wei, Kaidi Xu",
    venue:"Preprint",year:2026,arxiv:"2611.21384",topics:["stability"],
    key:"wang2026stability",summary:"Choosing an acceptance threshold on the calibration sample can leave a gap between measured and population risk. SC-LEC examines this gap and adjusts calibration to account for the instability of the chosen threshold."
  },
  {
    id:"medical", label:"Medical AI",title:"Risk Control Across Routing and Specialist Models in Medical AI",
    authors:"Zhiyuan Wang†, Binyu Tan†, Yu Wang†, Junyi Shen, Li Jiang, Xiaofeng Zhu, Kaidi Xu, Heng Tao Shen, Xiaoshuang Shi",
    venue:"Preprint",year:2026,arxiv:"2612.35058",topics:["stability","conformal"],
    key:"wang2026routing",summary:"A specialist can give a plausible answer to a case that was routed to the wrong task. This study calibrates specialists on the cases the router actually assigns to them, counting accepted routing mistakes as errors."
  },
  {
    id:"balance", label:"BalanceRAG", title:"BalanceRAG: Joint Risk Calibration for Cascaded Retrieval-Augmented Generation",
    authors:"Zijun Jia, Yuanchang Ye, Sen Jia, Yiyao Qian, Haoning Wang, Baojie Chen, Diyin Tang, Jinsong Yu*, Zhiyuan Wang*",
    venue:"EMNLP",track:"Findings",year:2026,arxiv:"2605.20084",topics:["uncertainty","stability"],
    url:"https://aclanthology.org/2026.findings-emnlp.1391/",key:"jia-etal-2026-balancerag",
    booktitle:"Findings of the Association for Computational Linguistics: EMNLP 2026",
    pages:"29581--29609",doi:"10.18653/2026.findings-emnlp.1391",
    summary:"A language model may answer directly, retrieve external evidence, or abstain. BalanceRAG calibrates the two decision thresholds together to control errors among accepted answers and, optionally, how often the system retrieves evidence."
  },
  {
    id:"mird",label:"MiRD",title:"MiRD: Reliable Set-Valued Prediction for Open-Ended Question Answering via Miscoverage Risk Decomposition",
    authors:"Anqi Hu, Zijun Jia, Zhiyuan Wang*, Bo Fu*",
    venue:"EMNLP",track:"Main",year:2026,arxiv:"2605.27091",topics:["conformal"],
    url:"https://aclanthology.org/2026.emnlp-main.1948/",key:"hu-etal-2026-mird",
    booktitle:"Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing",
    pages:"44300--44320",doi:"10.18653/2026.emnlp-main.1948",
    summary:"A set of answers can miss the right response because the model never sampled it or because the selection rule discarded it. MiRD treats these as two sources of error and calibrates them in stages."
  },
  {
    id:"cls",label:"CLS",title:"Conformal 3D Lesion Segmentation with Balanced Risk Control",
    authors:"Binyu Tan†, Zhiyuan Wang†, Jinhao Duan, Kaidi Xu, Heng Tao Shen, Xiaoshuang Shi, Fumin Shen",
    citationAuthors:"Binyu Tan, Zhiyuan Wang, Jinhao Duan, Kaidi Xu, Heng Tao Shen, Fumin Shen, Xiaoshuang Shi",
    venue:"MICCAI",year:2026,topics:["conformal"],
    url:"https://papers.miccai.org/miccai-2026/0194-Paper2825.html",code:"https://github.com/binyutan/CLS",
    key:"tan2026conformal",booktitle:"Medical Image Computing and Computer Assisted Intervention -- MICCAI 2026",pages:"112--122",
    doi:"10.1007/978-3-032-38085-2_11",summary:"A fixed score threshold may omit parts of a lesion. This work uses held-out cases to calibrate how far a predicted 3D mask should expand to limit the risk of missing lesion voxels."
  },
  {
    id:"lec",label:"LEC",title:"LEC: Linear Expectation Constraints for Selection-Conditioned Risk Control in Selective Prediction and Routing Systems",
    authors:"Zhiyuan Wang, Aniri, Tianlong Chen, Yue Zhang, Heng Tao Shen, Xiaoshuang Shi, Kaidi Xu",
    venue:"ICML",track:"Regular",year:2026,arxiv:"2512.01556",topics:["stability","conformal"],
    url:"https://proceedings.mlr.press/v306/wang26a.html",key:"pmlr-v306-wang26a",
    booktitle:"Proceedings of the 43rd International Conference on Machine Learning",series:"Proceedings of Machine Learning Research",volume:"306",pages:"124814--124840",
    summary:"The set of answered questions changes with the acceptance policy. LEC rewrites an error-rate constraint on that set as a linear expectation, connecting calibration for selective prediction and routing."
  },
  {
    id:"coin",label:"COIN",title:"COIN: Uncertainty-Guarding Selective Question Answering for Foundation Models with Provable Risk Guarantees",
    authors:"Zhiyuan Wang, Jinhao Duan, Qingni Wang, Xiaofeng Zhu, Tianlong Chen, Xiaoshuang Shi, Kaidi Xu",
    venue:"AAAI",track:"Poster",year:2026,topics:["uncertainty","conformal"],
    url:"https://ojs.aaai.org/index.php/AAAI/article/view/40667",arxiv:"2506.20178",code:"https://github.com/Zhiyuan-GG/COIN-AAAI-2026",
    key:"wang2026coin",journal:"Proceedings of the AAAI Conference on Artificial Intelligence",pages:"33764--33772",volume:"40",number:"40",doi:"10.1609/aaai.v40i40.40667",
    summary:"COIN uses an uncertainty score to decide which questions a model should answer. It calibrates the decision with a confidence bound on the error rate among answered questions."
  },
  {
    id:"sconu",label:"SConU",title:"SConU: Selective Conformal Uncertainty in Large Language Models",
    authors:"Zhiyuan Wang†, Qingni Wang†, Yue Zhang, Tianlong Chen, Xiaofeng Zhu, Xiaoshuang Shi, Kaidi Xu",
    venue:"ACL",track:"Main",year:2025,topics:["conformal","uncertainty"],
    url:"https://aclanthology.org/2025.acl-long.934/",code:"https://github.com/Zhiyuan-GG/SConU",key:"wang-etal-2025-sconu",
    booktitle:"Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)",pages:"19052--19075",doi:"10.18653/v1/2025.acl-long.934",
    summary:"An unusual uncertainty score may signal that a question differs from the calibration examples. SConU uses conformal p-values to flag such cases before returning a set of answers."
  },
  {
    id:"wse",label:"Word-Sequence Entropy",title:"Word-Sequence Entropy: Towards Uncertainty Estimation in Free-Form Medical Question Answering Applications",
    citationTitle:"Word-Sequence Entropy: Towards uncertainty estimation in free-form medical question answering applications and beyond",
    authors:"Zhiyuan Wang, Jinhao Duan, Chenxi Yuan, Qingyu Chen, Tianlong Chen, Yue Zhang, Ren Wang, Xiaoshuang Shi, Kaidi Xu",
    venue:"EAAI",year:2025,topics:["uncertainty"],
    url:"https://www.sciencedirect.com/science/article/abs/pii/S0952197624017111",key:"wang2025word",
    journal:"Engineering Applications of Artificial Intelligence",volume:"139",pages:"109553",doi:"10.1016/j.engappai.2024.109553",
    summary:"Words differ in how much they contribute to the meaning of an answer. This work studies how word-level and sequence-level uncertainty can help identify unreliable free-form answers to medical questions."
  },
  {
    id:"conu",label:"ConU",title:"ConU: Conformal Uncertainty in Large Language Models with Correctness Coverage Guarantees",
    authors:"Zhiyuan Wang, Jinhao Duan, Lu Cheng, Yue Zhang, Qingni Wang, Xiaoshuang Shi, Kaidi Xu, Hengtao Shen, Xiaofeng Zhu",
    citationAuthors:"Zhiyuan Wang, Jinhao Duan, Lu Cheng, Yue Zhang, Qingni Wang, Xiaoshuang Shi, Kaidi Xu, Heng Tao Shen, Xiaofeng Zhu",
    venue:"EMNLP",track:"Findings",year:2024,topics:["conformal","uncertainty"],
    url:"https://aclanthology.org/2024.findings-emnlp.404/",code:"https://github.com/Zhiyuan-GG/Conformal-Uncertainty-Criterion",key:"wang-etal-2024-conu",
    booktitle:"Findings of the Association for Computational Linguistics: EMNLP 2024",
    pages:"6886--6898",doi:"10.18653/v1/2024.findings-emnlp.404",
    summary:"Many phrasings can answer the same question correctly. ConU combines answer consistency with conformal prediction to form sets of responses that aim to include at least one correct answer."
  }
];
const awards = [
  ["National Scholarship","2021, 2022, 2025"],
  ["UESTC “Academic Youth” Graduate Student Honor Award","2025"],
  ["UESTC Outstanding Graduate Student","2024, 2025 (twice)"],
  ["UESTC Scholarship for Outstanding Students","2023 – 2025"],
  ["CQUPT Honours Degree","2023"],
  ["Provincial Merit Student","2022"],
  ["CQUPT First-class Scholarship","2020 – 2022"],
  ["CQUPT Merit Student","2020 – 2022"]
];
const journals = ["IEEE Transactions on Image Processing", "Transactions on Machine Learning Research", "Neural Networks", "ACM Computing Surveys", "Array", "Information Processing and Management", "Chemometrics and Intelligent Laboratory Systems", "Neuroscience Bulletin", "Measurement", "Advanced Engineering Informatics", "Knowledge-Based Systems"];
