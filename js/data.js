/**
 * ============================================================
 * 项目数据 — 修改每个项目的字段即可更新网站
 * ============================================================
 *
 * 字段说明：
 *   id            唯一标识（英文，不可重复）
 *   title         项目名称
 *   category      所属大分类（与 Links/ 下的文件夹名对应）
 *   categorySlug  分类英文别名
 *   theme         设计类型标签
 *   client        客户名称
 *   year          年份
 *   description   项目介绍文案
 *   hasLongImage  ★ 长图判定 — 设为 true 后：
 *                  1. 首页卡片显示「长图」徽章
 *                  2. 点击卡片直接进入手机框 mockup 预览
 *                  3. 详情页出现「手机框内查看长图」按钮
 *                  4. 适用于：推文长图、详情页、长海报等纵向滚动内容
 *   video         ★ 视频（可选）— 填写视频文件路径
 *   images        作品图片路径数组（相对于网站根目录）
 *
 * 视频使用示例：
 *   video: 'videos/my-project.mp4'  → 卡片显示播放按钮，弹出层展示视频播放器
 *
 * 长图判定规则（手动设置）：
 *   把 hasLongImage: true   → 走手机 mockup 预览流程
 *   把 hasLongImage: false  → 走普通详情页 + 灯箱画廊流程
 *   （默认所有项目都是 false，需要长图体验的才改为 true）
 */

/* ============================================================
   个人信息 — 修改这里更新关于我、社交链接
   ============================================================ */
var personalInfo = {
  name: '练珏均',
  role: 'AIGC设计师',
  tagline: '用视觉语言讲好每一个品牌故事',
  avatar: 'images/avatar.jpg',                        // 头像图片路径，留空则显示默认占位。请将头像图片命名为 avatar.jpg 放入 images/ 文件夹
  email: '1821298050@qq.com',   // 联系邮箱
  description: [
    '4A 乙方实战与抗压底色：3年高强度快节奏作业经验，服务屈臣氏、安利等头部大客户。具备极强的客情处理与抗压能力，面对反复修改仍能保证顶尖的视觉产出与风格统一。',
    '前沿 AIGC 驱动与降本增效：对 AIGC 技术保持极高的敏锐度与周级别迭代习惯。熟练将行业最前沿的图像生成模型、商业级渲染与控图技术实时落地于实战。将原本依赖外包的修图、3D 渲染、模特拍摄在全流程内部高效消化，以技术手段直接提升项目利润率。',
    'Vibe Coding 跨界技术全栈：具备前沿的 Vibe Coding 能力。擅长利用 AI 作为代码副驾驶，独立开发自动化工具与体验原型，用技术思维降维解决设计工作流中的效率瓶颈。',
    '团队赋能与商业比稿收割：曾主导内部 AI 辅助设计培训，将前沿工具流向团队复制，显著提升整体产出吞吐量。在提案阶段，能以极低成本交付海量成品级视觉 Demo，用速度与质感大幅斩获客户信任。'
  ],
  skills: [
    'Midjourney',
    'Stable Diffusion',
    '品牌 VI 设计',
    '包装设计',
    'Vibe Coding',
    'AI 工作流搭建'
  ],
  social: [
    { label: 'Be', title: 'Behance', url: '#' },
    { label: 'Ig', title: 'Instagram', url: '#' },
    { label: '红', title: '小红书', url: '#' }
  ]
};

/* ============================================================
   工作经历 — 按时间倒序排列
   ============================================================ */
var experiences = [
  {
    period: '2022.07 — 2025.04',
    company: '当时互动',
    role: '资深设计师',
    desc: '长期服务屈臣氏、安利纽崔莱等一线品牌客户，深入理解乙方服务流程。在CNY节点的 KV 及全套物料延展中，通过优化工作流，面对大促期间的海量需求始终保持 0 延期、高反馈质量。针对客户高频出现的「模特展示」「场景合成」需求，引入 AIGC 工作流，将原本需要购买商用素材或小型外包拍摄的环节转由内部 AI 生成解决，有效降低项目执行成本。组织内部分享会，教导团队用 AI 快速出 Demo、做参考图，帮助团队在提案阶段的视觉产出速度提升 50% 以上，增强公司在竞标时的视觉竞争力。'
  }
];

var projects = [
  // ==================== 包装设计 ====================
  {
    id: 'latsaqua',
    title: 'Letsaqua 防晒包装 VI 推导',
    category: '包装设计',
    categorySlug: 'packaging',
    theme: '化妆品包装',
    client: 'Letsaqua',
    year: '',
    description: '为 Letsaqua 防晒系列打造的完整包装视觉识别系统。从品牌标志推导入手，将「海洋防护」理念贯穿至瓶身结构、色彩体系及材质应用，建立统一且兼具辨识度的产品矩阵视觉语言。',
    hasLongImage: false,
    images: [
      'Links/包装设计/latsaqua/letsaqua防晒包装vi推导-03.jpg',
      'Links/包装设计/latsaqua/letsaqua防晒包装vi推导-09.jpg',
      'Links/包装设计/latsaqua/letsaqua防晒包装vi推导-13.jpg',
      'Links/包装设计/latsaqua/letsaqua防晒包装vi推导-14.jpg',
      'Links/包装设计/latsaqua/letsaqua防晒包装vi推导-25.jpg',
      'Links/包装设计/latsaqua/letsaqua防晒包装vi推导-29.jpg'
    ]
  },
  {
    id: 'liby',
    title: '立白香氛大师',
    category: '包装设计',
    categorySlug: 'packaging',
    theme: '日化包装',
    client: '立白',
    year: '',
    description: '为立白香氛大师系列打造的日化包装视觉升级。以「香氛」为核心切入点，通过柔和的色彩渐变与极简瓶身排版，传递高端香氛定位与清洁科技融合的品牌调性，有效区隔竞品、提升货架吸引力。',
    hasLongImage: false,
    images: [
      'Links/包装设计/立白香氛大师/T19604(5) 拷贝.jpg',
      'Links/包装设计/立白香氛大师/T19604(4) 拷贝.jpg',
      'Links/包装设计/立白香氛大师/10 拷贝.jpg',
      'Links/包装设计/立白香氛大师/02 拷贝.jpg',
      'Links/包装设计/立白香氛大师/09 拷贝.jpg'
    ]
  },

  // ==================== 屈臣氏 ====================
  {
    id: 'watsons-twins',
    title: 'TWINS 品牌活动',
    category: '屈臣氏',
    categorySlug: 'watsons',
    theme: '品牌活动视觉',
    client: '屈臣氏',
    year: '',
    description: '屈臣氏 TWINS 主题活动全渠道视觉设计。涵盖门店海报、冰箱贴、线上 banner 等多尺寸物料，通过统一的视觉符号与色彩体系，确保线上线下触点的一致性与活动氛围的完整传达。',
    hasLongImage: false,
    images: [
      'Links/屈臣氏/TWINS/900x600 拷贝.jpg',
      'Links/屈臣氏/TWINS/500x400 拷贝.jpg',
      'Links/屈臣氏/TWINS/10cmX25cm冰箱贴-定稿 拷贝.jpg'
    ]
  },
  {
    id: 'watsons-cny',
    title: 'CNY 春节营销',
    category: '屈臣氏',
    categorySlug: 'watsons',
    theme: '节日营销',
    client: '屈臣氏',
    year: '',
    description: '屈臣氏春节 CNY 营销全案视觉设计。从主 KV 到终端货架物料、瓶贴、弹窗、价格海报，覆盖全链路消费者触点。以大红色系与新年元素为核心，兼顾节日氛围与品牌调性，支撑大促期间的高转化需求。',
    hasLongImage: false,
    images: [
      'Links/屈臣氏/CNY/cny-kv.jpg',
      'Links/屈臣氏/CNY/弹窗 拷贝1.jpg',
      'Links/屈臣氏/CNY/弹窗 拷贝11.jpg',
      'Links/屈臣氏/CNY/瓶贴效果 拷贝.jpg',
      'Links/屈臣氏/CNY/价格海报320mm×595mm.jpg',
      'Links/屈臣氏/CNY/货架条175mmx52mm.jpg',
      'Links/屈臣氏/CNY/瓶贴68.2mmx73mm.jpg',
      'Links/屈臣氏/CNY/千手观音顶牌28.5cmX39cm.jpg'
    ]
  },
  {
    id: 'watsons-tea',
    title: '茶旅人',
    category: '屈臣氏',
    categorySlug: 'watsons',
    theme: '品牌视觉',
    client: '屈臣氏',
    year: '',
    description: '屈臣氏茶旅人系列品牌视觉设计。以茶叶的自然肌理与水墨笔触为灵感，构建清新、雅致的东方茶饮视觉体系，涵盖主 KV 及社交传播物料，传递「以茶为旅」的品牌意境。',
    hasLongImage: false,
    images: [
      'Links/屈臣氏/茶旅人/jx3-p1.jpg',
      'Links/屈臣氏/茶旅人/jx3-p5.jpg',
      'Links/屈臣氏/茶旅人/jx3-p6.jpg',
      'Links/屈臣氏/茶旅人/xiuxian-p1.jpg',
      'Links/屈臣氏/茶旅人/xiuxian-p4.jpg'
    ]
  },
  {
    id: 'watsons-wuwa',
    title: '鸣潮 × 屈臣氏 联名',
    category: '屈臣氏',
    categorySlug: 'watsons',
    theme: 'IP 联名',
    client: '屈臣氏 × 鸣潮',
    year: '',
    description: '屈臣氏与《鸣潮》游戏 IP 联名全案设计。从联名 KV、四款角色单人海报，到苏打水产品包装、纸箱、周边礼盒、吧唧、透卡、杯垫、立牌手机支架等全品类延展，精准还原游戏美术风格，以二次元视觉语言打通 Z 世代消费场景。',
    hasLongImage: false,
    images: [
      'Links/屈臣氏/鸣朝联名/【鸣潮】屈臣氏联动kv(定稿).jpg',
      'Links/屈臣氏/鸣朝联名/全家福 拷贝.jpg',
      'Links/屈臣氏/鸣朝联名/单人海报布兰特.jpg',
      'Links/屈臣氏/鸣朝联名/单人海报守岸人.jpg',
      'Links/屈臣氏/鸣朝联名/单人海报相里要.jpg',
      'Links/屈臣氏/鸣朝联名/单人海报赞妮.jpg',
      'Links/屈臣氏/鸣朝联名/相里要-绿色产品包装-500ml-效果图.jpg',
      'Links/屈臣氏/鸣朝联名/布兰特款纸箱.jpg',
      'Links/屈臣氏/鸣朝联名/相里要周边礼盒效果图-2.jpg',
      'Links/屈臣氏/鸣朝联名/圆形吧唧布兰特.jpg',
      'Links/屈臣氏/鸣朝联名/圆形吧唧守岸人.jpg',
      'Links/屈臣氏/鸣朝联名/圆形吧唧相里要.jpg',
      'Links/屈臣氏/鸣朝联名/圆形吧唧赞妮.jpg',
      'Links/屈臣氏/鸣朝联名/相里要-透卡平面图.jpg',
      'Links/屈臣氏/鸣朝联名/相里要-杯垫平面图.jpg',
      'Links/屈臣氏/鸣朝联名/相里要-立牌手机支架效果图.jpg'
    ]
  },
  {
    id: 'watsons-biquan',
    title: '碧泉',
    category: '屈臣氏',
    categorySlug: 'watsons',
    theme: '产品视觉',
    client: '屈臣氏',
    year: '',
    description: '屈臣氏碧泉系列产品视觉升级。围绕不同口味打造差异化色彩体系，涵盖主 KV、联名展架及社交传播物料。通过趣味文案与清新的水果视觉元素，强化产品「年轻、有趣、有态度」的社交人格。',
    hasLongImage: false,
    images: [
      'Links/屈臣氏/碧泉/kv 拷贝.jpg',
      'Links/屈臣氏/碧泉/kv-4 拷贝.jpg',
      'Links/屈臣氏/碧泉/kv-2 拷贝_1.jpg',
      'Links/屈臣氏/碧泉/kv-1 拷贝_1.jpg',
      'Links/屈臣氏/碧泉/80x200cm碧泉联名展架 拷贝.jpg',
      'Links/屈臣氏/碧泉/不要烦.jpg',
      'Links/屈臣氏/碧泉/少找茬.jpg',
      'Links/屈臣氏/碧泉/关我茶事.jpg',
      'Links/屈臣氏/碧泉/桃子.jpg',
      'Links/屈臣氏/碧泉/老树 拷贝.jpg'
    ]
  },

  // ==================== 凤凰网 ====================
  {
    id: 'ifeng',
    title: '凤凰网 节日海报',
    category: '凤凰网',
    categorySlug: 'ifeng',
    theme: '节日海报',
    client: '凤凰网',
    year: '',
    description: '为凤凰网打造的一系列节日借势海报，涵盖中秋、国庆等重大节点。每张海报以定制插画与创意字体为核心，结合品牌合作方元素（携程、伊利、洽洽、波司登等），在节日氛围中巧妙传递品牌信息，兼顾艺术性与传播效率。',
    hasLongImage: false,
    images: [
      'Links/凤凰网/0903中秋-定稿.jpg',
      'Links/凤凰网/7红旗 拷贝.jpg',
      'Links/凤凰网/10伊利 拷贝.jpg',
      'Links/凤凰网/3洽洽 拷贝.jpg',
      'Links/凤凰网/2携程·旅游 拷贝.jpg',
      'Links/凤凰网/15波司登 拷贝.jpg'
    ]
  },

  // ==================== 推文（长图） ====================
  {
    id: 'social-posts',
    title: '长图设计',
    category: '推文',
    categorySlug: 'social',
    theme: '社媒长图',
    client: '多品牌',
    year: '',
    description: '品牌社媒长图设计合集，覆盖节日营销、综艺预热、产品推广等多场景。以纵向叙事构建阅读节奏，通过信息层级梳理与视觉引导线设计，在长图滑动中兼顾视觉冲击力与内容可读性，适配微信公众号、小红书等主流社媒平台。',
    hasLongImage: true,
    images: [
      'Links/推文/鸣潮推文推广.jpg',
      'Links/推文/茶旅人推广.jpg',
      'Links/推文/碧泉推广-04.jpg',
      'Links/推文/碧泉推广-05.jpg',
      'Links/推文/(蒸馏制法) 650mLx24详情页.jpg',
      'Links/推文/焦糖味苏打水p10 拷贝2.jpg'
    ]
  },

  // ==================== 沙漠邮局 ====================
  {
    id: 'desert-post',
    title: '沙漠邮局 品牌 VI',
    category: '沙漠邮局',
    categorySlug: 'desert',
    theme: '品牌 VI',
    client: '沙漠邮局',
    year: '',
    description: '沙漠邮局品牌视觉识别系统全案。以「沙漠中最孤独的邮局」为核心故事线，将沙漠肌理、信封纹理、邮戳印记等元素融入 VI 体系，构建兼具粗粝质感与浪漫情怀的旅行文创品牌视觉。',
    hasLongImage: false,
    images: [
      'Links/沙漠邮局/kv.jpg',
      'Links/沙漠邮局/kv_1.jpg',
      'Links/沙漠邮局/2.jpg',
      'Links/沙漠邮局/desert-p3.jpg',
      'Links/沙漠邮局/desert-p4.jpg',
      'Links/沙漠邮局/desert-p5.jpg',
      'Links/沙漠邮局/desert-p6.jpg',
      'Links/沙漠邮局/desert-p7.jpg',
      'Links/沙漠邮局/desert-p8.jpg'
    ]
  },

  // ==================== SW ====================
  {
    id: 'sw',
    title: 'SW 品牌视觉',
    category: 'SW',
    categorySlug: 'sw-brand',
    theme: '品牌视觉',
    client: 'SW',
    year: '',
    description: 'SW 品牌视觉设计。以简洁现代的视觉语言构建品牌形象，通过克制的色彩搭配与精确的版式控制，传递品牌专业、高效、值得信赖的调性，适配多场景应用需求。',
    hasLongImage: false,
    images: [
      'Links/sw/kv-1-1.jpg',
      'Links/sw/kv-1-3.jpg',
      'Links/sw/kv-1-4.jpg'
    ]
  },

  // ==================== 视频作品 ====================
  {
    id: 'video-showreel',
    title: '视频作品集',
    category: '视频作品',
    categorySlug: 'video',
    theme: '视频合集',
    client: '',
    year: '',
    description: '动态视觉作品合集，涵盖品牌宣传片、活动快剪、产品展示等视频内容。擅长运用 AI 工具辅助视频后期制作，在保证视觉品质的同时显著缩短剪辑与特效环节的制作周期。',
    hasLongImage: false,
    videos: [
      { title: '成片', src: 'videos/成片.mp4', vertical: false },
      { title: '夏日成片', src: 'videos/夏日成片.mp4', vertical: false },
      { title: '怀旧成片', src: 'videos/怀旧成片.mp4', vertical: false },
      { title: '5月26日', src: 'videos/5月26日.mp4', vertical: false },
      { title: '太阳神', src: 'videos/太阳神.mp4', vertical: false },
      { title: '安利', src: 'videos/安利.mp4', vertical: false }
    ],
    images: []
  },

  // ==================== 中国金币 ====================
  {
    id: 'chinagold',
    title: '中国金币',
    category: '中国金币',
    categorySlug: 'gold',
    theme: '品牌视觉',
    client: '中国金币',
    year: '',
    description: '中国金币品牌视觉设计。以贵金属的质感与光影为灵感，将传统文化图腾进行现代化演绎，在保持权威感与厚重感的同时，注入当代设计语言，使百年金币文化焕发新的视觉生命力。',
    hasLongImage: false,
    images: [
      'Links/中国金币/图层 5.jpg',
      'Links/中国金币/图层 4.jpg',
      'Links/中国金币/图层 3 拷贝.jpg',
      'Links/中国金币/图层 2 拷贝.jpg'
    ]
  }
];

// 从 projects 中提取去重的分类列表
var categories = [...new Set(projects.map(p => p.category))];

// 每个分类的 slug 映射
const categorySlugMap = {};
projects.forEach(p => {
  if (!categorySlugMap[p.categorySlug]) {
    categorySlugMap[p.categorySlug] = p.category;
  }
});
