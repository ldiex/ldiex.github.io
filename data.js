const SECTION_ICONS = {
  publications: 'fa-solid fa-book-open',
  education: 'fa-solid fa-graduation-cap',
  experience: 'fa-solid fa-briefcase',
  awards: 'fa-solid fa-award',
  services: 'fa-solid fa-handshake-angle'
};

const socialLinks = [
  {
    label: 'Email',
    url: 'mailto:distex.lin@gmail.com',
    viewBox: '0 0 512 512',
    path: 'M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48H48zM0 176V384c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V176L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z'
  },
  {
    label: 'Google Scholar',
    url: 'https://scholar.google.com/citations?user=NpiqoikAAAAJ',
    viewBox: '0 0 24 24',
    path: 'M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z'
  },
  {
    label: 'Semantic Scholar',
    url: 'https://www.semanticscholar.org/author/Tianlin-Pan/2364935984',
    viewBox: '0 0 24 24',
    path: 'M24 8.609c-.848.536-1.436.83-2.146 1.245-4.152 2.509-8.15 5.295-11.247 8.981l-1.488 1.817-4.568-7.268c1.021.814 3.564 3.098 4.603 3.599l3.356-2.526c2.336-1.644 8.946-5.226 11.49-5.848ZM8.046 15.201c.346.277.692.537.969.744.761-3.668.121-7.613-1.886-11.039 3.374-.052 6.731-.087 10.105-.139a14.794 14.794 0 0 1 1.298 5.295c.294-.156.588-.294.883-.433-.104-1.868-.641-3.91-1.662-6.263-4.602-.018-9.188-.018-13.79-.018 2.993 3.547 4.36 7.839 4.083 11.853Zm-.623-.484c.087.086.191.155.277.225-.138-3.409-1.419-6.887-3.824-9.881H1.73c3.098 2.855 4.984 6.299 5.693 9.656Zm-.744-.658c.104.087.208.173.329.277-.9-2.526-2.492-5.018-4.741-7.198H0c2.89 2.076 5.122 4.481 6.679 6.921Z'
  },
  {
    label: 'GitHub',
    url: 'https://github.com/ldiex/',
    viewBox: '0 0 24 24',
    path: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12'
  },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/tianlin-pan/',
    viewBox: '-1.2 -1.2 26.4 26.4',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'
  }
];

const publications = [
  {
    id: 'cotraining',
    title: 'When Co-Training Becomes Redundant: Update Geometry in Unified Multimodal Reinforcement Learning',
    image: '',
    authors: [
      { name: 'Tianlin Pan', isSelf: true },
      { name: 'Lianyu Pang', url: 'https://scholar.google.com/citations?user=Ld-2assAAAAJ&hl=en' },
      { name: 'Bo Yang', url: 'https://borisyang326.github.io/' },
      { name: 'Cheng Da', url: 'https://scholar.google.com/citations?hl=en&user=A1FqXioAAAAJ' },
      { name: 'Changqian Yu', url: 'https://yu-changqian.github.io/' },
      { name: 'Kun Gai', url: 'https://scholar.google.com/citations?user=PXO4ygEAAAAJ&hl=zh-CN' },
      { name: 'Wenhan Luo', url: 'https://whluo.github.io/' }
    ],
    venue: 'Coming Soon, 2026',
    links: [],
    highlighted: false
  },
  {
    id: 'normguard',
    title: 'NormGuard: Reward-Preserving Norm Constraints in Flow-Matching Reinforcement Learning',
    image: 'images/rewardpreserving.png',
    authors: [
      { name: 'Tianlin Pan', isSelf: true, equal: true },
      { name: 'Lianyu Pang', url: 'https://scholar.google.com/citations?user=Ld-2assAAAAJ&hl=en', equal: true },
      { name: 'Cheng Da', url: 'https://scholar.google.com/citations?hl=en&user=A1FqXioAAAAJ' },
      { name: 'Huan Yang', url: 'https://hyang0511.github.io/' },
      { name: 'Changqian Yu', url: 'https://yu-changqian.github.io/' },
      { name: 'Kun Gai', url: 'https://scholar.google.com/citations?user=PXO4ygEAAAAJ&hl=zh-CN' },
      { name: 'Wenhan Luo', url: 'https://whluo.github.io/' }
    ],
    venue: 'ICLR 2027',
    links: [
      { type: 'arxiv', url: 'https://arxiv.org/abs/2606.27771', icon: 'fa-solid fa-file-lines', text: 'Paper' }
    ],
    highlighted: true
  },
  {
    id: 'maskalign',
    title: 'MaskAlign: Token-Subset Representation Alignment for Efficient Diffusion Training',
    image: 'images/maskalign.png',
    authors: [
      { name: 'Lianyu Pang', url: 'https://scholar.google.com/citations?user=Ld-2assAAAAJ&hl=en', equal: true },
      { name: 'Tianlin Pan', isSelf: true, equal: true },
      { name: 'Cheng Da', url: 'https://scholar.google.com/citations?hl=en&user=A1FqXioAAAAJ' },
      { name: 'Changqian Yu', url: 'https://yu-changqian.github.io/' },
      { name: 'Huan Yang', url: 'https://hyang0511.github.io/' },
      { name: 'Kun Gai', url: 'https://scholar.google.com/citations?user=PXO4ygEAAAAJ&hl=zh-CN' },
      { name: 'Song Guo', url: 'https://cse.hkust.edu.hk/~songguo/' },
      { name: 'Wenhan Luo', url: 'https://whluo.github.io/' }
    ],
    venue: 'arXiv Preprint, 2026',
    links: [
      { type: 'arxiv', url: 'https://arxiv.org/abs/2606.08788', icon: 'fa-solid fa-file-lines', text: 'Paper' }
    ],
    highlighted: false
  },
  {
    id: 'nova',
    title: 'NOVA: Sparse Control, Dense Synthesis for Pair-Free Video Editing',
    image: 'images/nova.png',
    authors: [
      { name: 'Tianlin Pan', isSelf: true },
      { name: 'Jiayi Dai', url: 'https://openreview.net/profile?id=~Jiayi_Dai5' },
      { name: 'Chenpu Yuan', url: 'https://openreview.net/profile?id=~Chenpu_Yuan2' },
      { name: 'Zhengyao Lv', url: 'https://scholar.google.com/citations?user=FkkaUgwAAAAJ&hl=en' },
      { name: 'Binxin Yang', url: 'https://binxinyang.github.io/' },
      { name: 'Hubery Yin', url: 'https://openreview.net/profile?id=~Hubery_Yin1' },
      { name: 'Chen Li', url: 'https://scholar.google.com/citations?user=WDJL3gYAAAAJ&hl=zh-CN' },
      { name: 'Jing Lyu', url: 'https://openreview.net/profile?id=~Jing_LYU2' },
      { name: 'Caifeng Shan', url: 'https://caifeng-shan.github.io/' },
      { name: 'Chenyang Si', url: 'https://chenyangsi.top/' }
    ],
    venue: 'CVPR 2026',
    links: [
      { type: 'arxiv', url: 'https://arxiv.org/abs/2603.02802', icon: 'fa-solid fa-file-pdf', text: 'Paper' },
      { type: 'code', url: 'https://github.com/WeChatCV/NovaEdit', icon: 'fa-brands fa-github', text: 'Code' }
    ],
    highlighted: true
  },
  {
    id: 'stableworld',
    title: 'StableWorld: Towards Stable and Consistent Long Interactive Video Generation',
    image: 'images/stableworld.png',
    authors: [
      { name: 'Ying Yang', url: 'https://github.com/xbyym' },
      { name: 'Zhengyao Lv', url: 'https://scholar.google.com/citations?user=FkkaUgwAAAAJ&hl=en' },
      { name: 'Tianlin Pan', isSelf: true },
      { name: 'Haofan Wang', url: 'https://haofanwang.github.io/' },
      { name: 'Binxin Yang', url: 'https://binxinyang.github.io/' },
      { name: 'Hubery Yin', url: 'https://openreview.net/profile?id=~Hubery_Yin1' },
      { name: 'Chen Li', url: 'https://scholar.google.com/citations?user=WDJL3gYAAAAJ&hl=zh-CN' },
      { name: 'Ziwei Liu', url: 'https://liuziwei7.github.io/' },
      { name: 'Chenyang Si', url: 'https://chenyangsi.top/' }
    ],
    venue: 'arXiv Preprint, 2026',
    links: [
      { type: 'project', url: 'https://sd-world.github.io/', icon: 'fa-solid fa-globe', text: 'Project' },
      { type: 'arxiv', url: 'https://arxiv.org/abs/2601.15281', icon: 'fa-solid fa-file-pdf', text: 'Paper' },
      { type: 'code', url: 'https://github.com/xbyym/StableWorld', icon: 'fa-brands fa-github', text: 'Code' }
    ],
    highlighted: false
  },
  {
    id: 'multiworld',
    title: 'MultiWorld: A Multi-View World Model with Spatiotemporally Synchronized Interaction',
    image: '',
    authors: [
      { name: 'Jiayi Dai' },
      { name: 'Zhengyao Lv' },
      { name: 'Chenpu Yuan' },
      { name: 'Xiansong Song' },
      { name: 'Haofan Wang' },
      { name: 'Tianlin Pan', isSelf: true },
      { name: 'Yueming Lyu' },
      { name: 'Youjin Lee' },
      { name: 'Jaeyun Jeong' },
      { name: 'Zikun Liu' },
      { name: 'Liang Wang' },
      { name: 'Chenyang Si' }
    ],
    venue: 'ACMMM 2026',
    links: [],
    highlighted: false
  },
  {
    id: 'diversear',
    title: 'Boosting Diversity in Bitwise Autoregressive Image Generation',
    image: 'images/diverse_ar.png',
    authors: [
      { name: 'Ying Yang', url: 'https://openreview.net/profile?id=%7EYing_Yang2', equal: true },
      { name: 'Zhengyao Lv', url: 'https://scholar.google.com/citations?user=FkkaUgwAAAAJ&hl=en', equal: true },
      { name: 'Tianlin Pan', isSelf: true },
      { name: 'Haofan Wang', url: 'https://haofanwang.github.io/' },
      { name: 'Binxing Yang', url: 'https://binxinyang.github.io/' },
      { name: 'Hubery Yin', url: 'https://openreview.net/profile?id=~Hubery_Yin1' },
      { name: 'Chen Li', url: 'https://scholar.google.com/citations?user=WDJL3gYAAAAJ&hl=zh-CN' },
      { name: 'Chenyang Si', url: 'https://chenyangsi.github.io/' }
    ],
    venue: 'CVPR 2026 Findings',
    links: [
      { type: 'project', url: 'https://diverse-ar.github.io/', icon: 'fa-solid fa-globe', text: 'Project' },
      { type: 'arxiv', url: 'https://arxiv.org/abs/2512.02931', icon: 'fa-solid fa-file-pdf', text: 'Paper' },
      { type: 'code', url: 'https://github.com/xbyym/DiverseAR', icon: 'fa-brands fa-github', text: 'Code' }
    ],
    highlighted: false
  },
  {
    id: 'taca',
    title: 'Rethinking Cross-Modal Interaction in Multimodal Diffusion Transformers',
    image: 'images/taca.png',
    authors: [
      { name: 'Zhengyao Lv', url: 'https://scholar.google.com/citations?user=FkkaUgwAAAAJ&hl=en', equal: true },
      { name: 'Tianlin Pan', isSelf: true, equal: true },
      { name: 'Chenyang Si', url: 'https://chenyangsi.github.io/' },
      { name: 'Zhaoxi Chen', url: 'https://frozenburning.github.io/' },
      { name: 'Wangmeng Zuo', url: 'https://homepage.hit.edu.cn/wangmengzuo' },
      { name: 'Ziwei Liu', url: 'https://liuziwei7.github.io/' },
      { name: 'Kwan-Yee K. Wong', url: 'https://i.cs.hku.hk/~kykwong/' }
    ],
    venue: 'ICCV 2025',
    links: [
      { type: 'project', url: 'https://vchitect.github.io/TACA/', icon: 'fa-solid fa-globe', text: 'Project' },
      { type: 'arxiv', url: 'https://arxiv.org/abs/2506.07986', icon: 'fa-solid fa-file-pdf', text: 'Paper' },
      { type: 'code', url: 'https://github.com/Vchitect/TACA', icon: 'fa-brands fa-github', text: 'Code' }
    ],
    highlighted: true
  },
  {
    id: 'dcm',
    title: 'Dual-Expert Consistency Model for Efficient and High-Quality Video Generation',
    image: 'images/dcm.jpg',
    authors: [
      { name: 'Zhengyao Lv', url: 'https://scholar.google.com/citations?user=FkkaUgwAAAAJ&hl=en', equal: true },
      { name: 'Chenyang Si', url: 'https://chenyangsi.github.io/', equal: true },
      { name: 'Tianlin Pan', isSelf: true },
      { name: 'Zhaoxi Chen', url: 'https://frozenburning.github.io/' },
      { name: 'Kwan-Yee K. Wong', url: 'https://i.cs.hku.hk/~kykwong/' },
      { name: 'Yu Qiao', url: 'https://mmlab.siat.ac.cn/yuqiao' },
      { name: 'Ziwei Liu', url: 'https://liuziwei7.github.io/' }
    ],
    venue: 'ICCV 2025',
    links: [
      { type: 'project', url: 'https://vchitect.github.io/DCM/', icon: 'fa-solid fa-globe', text: 'Project' },
      { type: 'arxiv', url: 'https://arxiv.org/abs/2506.03123', icon: 'fa-solid fa-file-pdf', text: 'Paper' },
      { type: 'code', url: 'https://github.com/Vchitect/DCM', icon: 'fa-brands fa-github', text: 'Code' }
    ],
    highlighted: false
  }
];

const experiences = [
  {
    id: 'dreamx',
    category: 'industry',
    logo: 'images/logos/alibaba.svg',
    organization: 'DreamX Team, AMAP, Alibaba Group',
    date: '2026.11 - Present',
    direction: 'Video World Model'
  },
  {
    id: 'kling',
    category: 'industry',
    logo: 'images/logos/kling.svg',
    logoClass: 'bio-logo--kling',
    organization: 'KlingAI Research',
    role: '',
    date: '2026.03 - 2026.10',
    direction: 'Reinforcement Learning; Unified Models',
    description: 'Advised by <a href="https://scholar.google.com/citations?hl=en&user=A1FqXioAAAAJ">Cheng Da</a>, <a href="https://hyang0511.github.io/">Huan Yang</a> and <a href="https://yu-changqian.github.io/">Changqian Yu</a>'
  },
  {
    id: 'tencent',
    category: 'industry',
    logo: 'images/logos/wechat.svg',
    organization: 'WeChat, Tencent Inc.',
    role: '',
    date: '2025.08 - 2026.03',
    direction: 'Video Editing Models',
    description: 'Advised by <a href="https://binxinyang.github.io/">Binxin Yang</a> and <a href="https://scholar.google.com/citations?user=WDJL3gYAAAAJ&hl=zh-CN">Chen Li</a>'
  },
  {
    id: 'nju',
    category: 'academia',
    logo: 'images/logos/nju.svg',
    logoClass: 'bio-logo--nju',
    organization: 'PRLab@Nanjing University',
    role: '',
    date: '2025.03 - 2026.03',
    description: 'Advised by <a href="https://chenyangsi.top/">Chenyang Si</a>'
  },
  {
    id: 'ntu',
    category: 'academia',
    logo: 'images/logos/ntu.svg',
    organization: 'MMLab@Nanyang Technological University',
    role: '',
    date: '2024.11 - 2025.03',
    description: 'Advised by <a href="https://chenyangsi.top/">Chenyang Si</a> and <a href="https://liuziwei7.github.io/">Ziwei Liu</a>'
  }
];

const education = [
  {
    id: 'hkust',
    logo: 'images/logos/hkust.svg',
    logoClass: 'bio-logo--hkust',
    school: 'The Hong Kong University of Science and Technology (HKUST)',
    date: '2027 - 2031 (Expected)',
    degree: 'Ph.D. in Electrical and Computer Engineering',
    location: 'Hong Kong, China',
    detail: 'Advised by <a href="https://whluo.github.io/">Wenhan Luo</a> (main) and <a href="https://ling-pan.github.io/">Ling Pan</a> (co-)'
  },
  {
    id: 'ucas',
    logo: 'images/logos/ucas.svg',
    school: 'University of Chinese Academy of Sciences (UCAS)',
    date: '2023 - 2027 (Expected)',
    degree: 'B.E. in Artificial Intelligence',
    location: 'Beijing, China',
    detail: 'GPA: 3.94/4.00'
  }
];

const awards = [
  {
    year: '2026',
    text: 'SenseTime Scholarship',
    detail: 'Top 30 students across China',
    isStrong: true
  },
  {
    year: '2025',
    text: 'National Scholarship',
    detail: 'Ministry of Education, China',
    isStrong: true
  },
  {
    year: '2025',
    text: 'Undergraduate "Qiyan" Program Grant',
    detail: 'Project Leader, Funded by Beijing Natural Science Foundation',
    isStrong: false
  },
  {
    year: '2025',
    text: 'First-Level Scholarship',
    detail: 'Top 5%, University of Chinese Academy of Sciences',
    isStrong: false
  }
];

const services = [
  {
    role: 'Teaching Assistant',
    detail: '<em>Introduction to Computer Sciences</em>, 25 Spring, UCAS'
  },
  {
    role: 'Conference Reviewer',
    detail: 'CVPR 2026; ECCV 2026; ICLR 2026, 2027'
  },
  {
    role: 'Journal Reviewer',
    detail: 'IEEE TVCG; IEEE TIP'
  }
];
