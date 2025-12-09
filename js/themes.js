// 完整的主题库配置
const themeLibrary = {
  categories: [
    {
      name: "生活场所",
      icon: "🏢",
      themes: [
        {
          id: "supermarket",
          name: "超市",
          icon: "🛒",
          titles: ["快乐购物", "走进超市", "超市探险", "购物小达人"],
          description: "学习超市里的常用词汇",
          vocabulary: {
            core: [
              { chinese: "收银员", pinyin: "shōu yín yuán" },
              { chinese: "货架", pinyin: "huò jià" },
              { chinese: "购物车", pinyin: "gòu wù chē" },
              { chinese: "收银台", pinyin: "shōu yín tái" },
              { chinese: "商品", pinyin: "shāng pǐn" }
            ],
            items: [
              { chinese: "苹果", pinyin: "píng guǒ" },
              { chinese: "牛奶", pinyin: "niú nǎi" },
              { chinese: "面包", pinyin: "miàn bāo" },
              { chinese: "鸡蛋", pinyin: "jī dàn" },
              { chinese: "香蕉", pinyin: "xiāng jiāo" },
              { chinese: "饼干", pinyin: "bǐng gān" },
              { chinese: "果汁", pinyin: "guǒ zhī" },
              { chinese: "酸奶", pinyin: "suān nǎi" }
            ],
            env: [
              { chinese: "入口", pinyin: "rù kǒu" },
              { chinese: "出口", pinyin: "chū kǒu" },
              { chinese: "灯", pinyin: "dēng" },
              { chinese: "墙", pinyin: "qiáng" },
              { chinese: "地板", pinyin: "dì bǎn" },
              { chinese: "价签", pinyin: "jià qiān" },
              { chinese: "广告牌", pinyin: "guǎng gào pái" }
            ]
          }
        },
        {
          id: "hospital",
          name: "医院",
          icon: "🏥",
          titles: ["快乐医院", "医院探秘", "小小医生", "健康小卫士"],
          description: "了解医院环境和医疗用品",
          vocabulary: {
            core: [
              { chinese: "医生", pinyin: "yī shēng" },
              { chinese: "护士", pinyin: "hù shi" },
              { chinese: "病床", pinyin: "bìng chuáng" },
              { chinese: "救护车", pinyin: "jiù hù chē" },
              { chinese: "医院", pinyin: "yī yuàn" }
            ],
            items: [
              { chinese: "听诊器", pinyin: "tīng zhěn qì" },
              { chinese: "体温计", pinyin: "tǐ wēn jì" },
              { chinese: "药片", pinyin: "yào piàn" },
              { chinese: "针筒", pinyin: "zhēn tǒng" },
              { chinese: "绷带", pinyin: "bēng dài" },
              { chinese: "口罩", pinyin: "kǒu zhào" },
              { chinese: "洗手液", pinyin: "xǐ shǒu yè" },
              { chinese: "病历本", pinyin: "bìng lì běn" }
            ],
            env: [
              { chinese: "挂号处", pinyin: "guà hào chù" },
              { chinese: "药房", pinyin: "yào fáng" },
              { chinese: "急诊室", pinyin: "jí zhěn shì" },
              { chinese: "候诊区", pinyin: "hòu zhěn qū" },
              { chinese: "手术室", pinyin: "shǒu shù shì" },
              { chinese: "走廊", pinyin: "zǒu láng" },
              { chinese: "电梯", pinyin: "diàn tī" }
            ]
          }
        }
      ]
    },
    {
      name: "自然环境",
      icon: "🌳",
      themes: [
        {
          id: "park",
          name: "公园",
          icon: "🌲",
          titles: ["公园游玩", "快乐公园", "公园里的秘密", "自然乐园"],
          description: "探索公园的自然美景",
          vocabulary: {
            core: [
              { chinese: "树木", pinyin: "shù mù" },
              { chinese: "花朵", pinyin: "huā duǒ" },
              { chinese: "草地", pinyin: "cǎo dì" },
              { chinese: "小桥", pinyin: "xiǎo qiáo" },
              { chinese: "长椅", pinyin: "cháng yǐ" }
            ],
            items: [
              { chinese: "蝴蝶", pinyin: "hú dié" },
              { chinese: "小鸟", pinyin: "xiǎo niǎo" },
              { chinese: "松鼠", pinyin: "sōng shǔ" },
              { chinese: "气球", pinyin: "qì qiú" },
              { chinese: "风筝", pinyin: "fēng zheng" },
              { chinese: "秋千", pinyin: "qiū qiān" },
              { chinese: "滑梯", pinyin: "huá tī" },
              { chinese: "跷跷板", pinyin: "qiāo qiāo bǎn" }
            ],
            env: [
              { chinese: "大门", pinyin: "dà mén" },
              { chinese: "小路", pinyin: "xiǎo lù" },
              { chinese: "池塘", pinyin: "chí táng" },
              { chinese: "假山", pinyin: "jiǎ shān" },
              { chinese: "路灯", pinyin: "lù dēng" },
              { chinese: "垃圾桶", pinyin: "lā jī tǒng" },
              { chinese: "指示牌", pinyin: "zhǐ shì pái" }
            ]
          }
        }
      ]
    },
    {
      name: "交通出行",
      icon: "🚗",
      themes: [
        {
          id: "airport",
          name: "机场",
          icon: "✈️",
          titles: ["机场探险", "蓝天飞翔", "小小飞行员", "旅行起点"],
          description: "体验机场的旅行氛围",
          vocabulary: {
            core: [
              { chinese: "飞机", pinyin: "fēi jī" },
              { chinese: "机场", pinyin: "jī chǎng" },
              { chinese: "跑道", pinyin: "pǎo dào" },
              { chinese: "航站楼", pinyin: "háng zhàn lóu" },
              { chinese: "行李", pinyin: "xíng li" }
            ],
            items: [
              { chinese: "机票", pinyin: "jī piào" },
              { chinese: "护照", pinyin: "hù zhào" },
              { chinese: "行李箱", pinyin: "xíng li xiāng" },
              { chinese: "安检", pinyin: "ān jiǎn" },
              { chinese: "登机牌", pinyin: "dēng jī pái" },
              { chinese: "推车", pinyin: "tuī chē" },
              { chinese: "耳机", pinyin: "ěr jī" },
              { chinese: "枕头", pinyin: "zhěn tou" }
            ],
            env: [
              { chinese: "候机厅", pinyin: "hòu jī tīng" },
              { chinese: "登机口", pinyin: "dēng jī kǒu" },
              { chinese: "传送带", pinyin: "chuán sòng dài" },
              { chinese: "免税店", pinyin: "miǎn shuì diàn" },
              { chinese: "餐厅", pinyin: "cān tīng" },
              { chinese: "洗手间", pinyin: "xǐ shǒu jiān" },
              { chinese: "指示牌", pinyin: "zhǐ shì pái" }
            ]
          }
        },
        {
          id: "bus",
          name: "公交车",
          icon: "🚌",
          titles: ["公交之旅", "城市探索", "快乐乘车", "文明出行"],
          description: "学习公交出行知识",
          vocabulary: {
            core: [
              { chinese: "公交车", pinyin: "gōng jiāo chē" },
              { chinese: "司机", pinyin: "sī jī" },
              { chinese: "乘客", pinyin: "chéng kè" },
              { chinese: "座位", pinyin: "zuò wèi" },
              { chinese: "站台", pinyin: "zhàn tái" }
            ],
            items: [
              { chinese: "公交卡", pinyin: "gōng jiāo kǎ" },
              { chinese: "硬币", pinyin: "yìng bì" },
              { chinese: "方向盘", pinyin: "fāng xiàng pán" },
              { chinese: "扶手", pinyin: "fú shǒu" },
              { chinese: "下车铃", pinyin: "xià chē líng" },
              { chinese: "爱心座位", pinyin: "ài xīn zuò wèi" },
              { chinese: "报纸", pinyin: "bào zhǐ" },
              { chinese: "书包", pinyin: "shū bāo" }
            ],
            env: [
              { chinese: "站牌", pinyin: "zhàn pái" },
              { chinese: "马路", pinyin: "mǎ lù" },
              { chinese: "红绿灯", pinyin: "hóng lǜ dēng" },
              { chinese: "人行道", pinyin: "rén xíng dào" },
              { chinese: "候车亭", pinyin: "hòu chē tíng" },
              { chinese: "垃圾桶", pinyin: "lā jī tǒng" },
              { chinese: "广告牌", pinyin: "guǎng gào pái" }
            ]
          }
        }
      ]
    },
    {
      name: "学习教育",
      icon: "📚",
      themes: [
        {
          id: "library",
          name: "图书馆",
          icon: "📖",
          titles: ["书的海洋", "快乐阅读", "图书馆奇遇", "知识宝库"],
          description: "在书的海洋里遨游",
          vocabulary: {
            core: [
              { chinese: "图书", pinyin: "tú shū" },
              { chinese: "书架", pinyin: "shū jià" },
              { chinese: "图书馆", pinyin: "tú shū guǎn" },
              { chinese: "管理员", pinyin: "guǎn lǐ yuán" },
              { chinese: "读者", pinyin: "dú zhě" }
            ],
            items: [
              { chinese: "童话书", pinyin: "tóng huà shū" },
              { chinese: "科普书", pinyin: "kē pǔ shū" },
              { chinese: "绘本", pinyin: "huì běn" },
              { chinese: "借书卡", pinyin: "jiè shū kǎ" },
              { chinese: "书签", pinyin: "shū qiān" },
              { chinese: "放大镜", pinyin: "fàng dà jìng" },
              { chinese: "电脑", pinyin: "diàn nǎo" },
              { chinese: "打印机", pinyin: "dǎ yìn jī" }
            ],
            env: [
              { chinese: "阅览区", pinyin: "yuè lǎn qū" },
              { chinese: "服务台", pinyin: "fú wù tái" },
              { chinese: "自助借还", pinyin: "zì zhù jiè huán" },
              { chinese: "电梯", pinyin: "diàn tī" },
              { chinese: "楼梯", pinyin: "lóu tī" },
              { chinese: "安静标志", pinyin: "ān jìng biāo zhì" },
              { chinese: "开馆时间", pinyin: "kāi guǎn shí jiān" }
            ]
          }
        },
        {
          id: "school",
          name: "学校",
          icon: "🏫",
          titles: ["快乐校园", "我们的学校", "学习天地", "校园生活"],
          description: "熟悉的校园环境",
          vocabulary: {
            core: [
              { chinese: "学校", pinyin: "xué xiào" },
              { chinese: "老师", pinyin: "lǎo shī" },
              { chinese: "同学", pinyin: "tóng xué" },
              { chinese: "教室", pinyin: "jiào shì" },
              { chinese: "黑板", pinyin: "hēi bǎn" }
            ],
            items: [
              { chinese: "课本", pinyin: "kè běn" },
              { chinese: "书包", pinyin: "shū bāo" },
              { chinese: "铅笔", pinyin: "qiān bǐ" },
              { chinese: "橡皮", pinyin: "xiàng pí" },
              { chinese: "尺子", pinyin: "chǐ zi" },
              { chinese: "作业本", pinyin: "zuò yè běn" },
              { chinese: "奖状", pinyin: "jiǎng zhuàng" },
              { chinese: "红领巾", pinyin: "hóng lǐng jīn" }
            ],
            env: [
              { chinese: "操场", pinyin: "cāo chǎng" },
              { chinese: "旗杆", pinyin: "qí gān" },
              { chinese: "校长室", pinyin: "xiào zhǎng shì" },
              { chinese: "医务室", pinyin: "yī wù shì" },
              { chinese: "食堂", pinyin: "shí táng" },
              { chinese: "大门", pinyin: "dà mén" },
              { chinese: "走廊", pinyin: "zǒu láng" }
            ]
          }
        }
      ]
    },
    {
      name: "动物世界",
      icon: "🦁",
      themes: [
        {
          id: "zoo",
          name: "动物园",
          icon: "🐯",
          titles: ["动物朋友", "动物园游记", "奇妙动物", "自然精灵"],
          description: "认识可爱的动物们",
          vocabulary: {
            core: [
              { chinese: "动物", pinyin: "dòng wù" },
              { chinese: "动物园", pinyin: "dòng wù yuán" },
              { chinese: "饲养员", pinyin: "sì yǎng yuán" },
              { chinese: "笼子", pinyin: "lóng zi" },
              { chinese: "游客", pinyin: "yóu kè" }
            ],
            items: [
              { chinese: "熊猫", pinyin: "xióng māo" },
              { chinese: "老虎", pinyin: "lǎo hǔ" },
              { chinese: "狮子", pinyin: "shī zi" },
              { chinese: "猴子", pinyin: "hóu zi" },
              { chinese: "大象", pinyin: "dà xiàng" },
              { chinese: "长颈鹿", pinyin: "cháng jǐng lù" },
              { chinese: "企鹅", pinyin: "qǐ é" },
              { chinese: "海豚", pinyin: "hǎi tún" }
            ],
            env: [
              { chinese: "猴山", pinyin: "hóu shān" },
              { chinese: "鸟舍", pinyin: "niǎo shè" },
              { chinese: "水族馆", pinyin: "shuǐ zú guǎn" },
              { chinese: "表演场", pinyin: "biǎo yǎn chǎng" },
              { chinese: "餐厅", pinyin: "cān tīng" },
              { chinese: "纪念品店", pinyin: "jì niàn pǐn diàn" },
              { chinese: "指示牌", pinyin: "zhǐ shì pái" }
            ]
          }
        }
      ]
    }
  ]
};

// 导出主题库
if (typeof module !== 'undefined' && module.exports) {
  module.exports = themeLibrary;
}