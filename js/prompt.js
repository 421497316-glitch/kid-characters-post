// 提示词生成引擎
class PromptGenerator {
    constructor() {
        this.template = `请生成一张儿童识字小报《{{主题}}》，竖版 A4，学习小报版式，适合 5–9 岁孩子认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：《{{标题}}》
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 {{主题}} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「{{主题}}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1. **核心区域 A（主要对象）**：表现 {{主题}} 的核心活动。
2. **核心区域 B（配套设施）**：展示相关的工具或物品。
3. **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 {{主题}} 匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单（Generated Content）

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

**1. 核心角色与设施：**
{{核心词汇}}

**2. 常见物品/工具：**
{{物品词汇}}

**3. 环境与装饰：**
{{环境词汇}}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、识字标注规则

对上述清单中的物体，贴上中文识字标签：
* **格式**：两行制（第一行拼音带声调，第二行简体汉字）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;
    }

    // 格式化词汇为字符串
    formatVocabulary(vocabulary) {
        return vocabulary.map(item => `${item.pinyin} ${item.chinese}`).join('、');
    }

    // 生成完整提示词
    generatePrompt(theme, title, vocabulary) {
        let prompt = this.template;

        // 替换基本信息
        prompt = prompt.replace(/{{主题}}/g, theme);
        prompt = prompt.replace(/{{标题}}/g, title);

        // 替换词汇列表
        const coreVocab = this.formatVocabulary(vocabulary.core);
        const itemsVocab = this.formatVocabulary(vocabulary.items);
        const envVocab = this.formatVocabulary(vocabulary.env);

        prompt = prompt.replace('{{核心词汇}}', coreVocab);
        prompt = prompt.replace('{{物品词汇}}', itemsVocab);
        prompt = prompt.replace('{{环境词汇}}', envVocab);

        return prompt;
    }

    // 自动生成词汇（用于自定义主题）
    generateVocabulary(scene) {
        // 这里可以实现更智能的词汇联想逻辑
        // 目前返回基础词汇
        return {
            core: [
                { chinese: scene, pinyin: this.generatePinyin(scene) }
            ],
            items: [
                { chinese: "桌子", pinyin: "zhuō zi" },
                { chinese: "椅子", pinyin: "yǐ zi" },
                { chinese: "窗户", pinyin: "chuāng hu" }
            ],
            env: [
                { chinese: "门", pinyin: "mén" },
                { chinese: "墙", pinyin: "qiáng" }
            ]
        };
    }

    // 简单的拼音生成（实际项目中建议使用专门的拼音库）
    generatePinyin(chinese) {
        // 这里只是一个占位符，实际应该使用拼音库
        // 或者预定义的汉字-拼音映射
        return "pinyin";
    }
}

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PromptGenerator;
}