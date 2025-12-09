// 主应用程序
class KidsLiteracyApp {
    constructor() {
        this.api = new NanoBananaAPI();
        this.promptGenerator = new PromptGenerator();
        this.selectedTheme = null;
        this.selectedTitle = '';
        this.history = [];

        // 加载历史记录
        this.loadHistory();

        // 初始化界面
        this.initUI();
    }

    // 初始化界面
    initUI() {
        // 渲染分类标签
        this.renderCategories();

        // 绑定事件
        this.bindEvents();

        // 检查 API 密钥
        this.checkApiKey();

        // 渲染历史记录
        this.renderHistory();
    }

    // 渲染分类标签
    renderCategories() {
        const categoryTabs = document.getElementById('categoryTabs');
        categoryTabs.innerHTML = '';

        themeLibrary.categories.forEach((category, index) => {
            const tab = document.createElement('div');
            tab.className = `category-tab ${index === 0 ? 'active' : ''}`;
            tab.innerHTML = `${category.icon} ${category.name}`;
            tab.dataset.category = index;

            tab.addEventListener('click', () => {
                this.selectCategory(index);
            });

            categoryTabs.appendChild(tab);
        });

        // 默认显示第一个分类的主题
        this.renderThemes(0);
    }

    // 选择分类
    selectCategory(categoryIndex) {
        // 更新标签状态
        document.querySelectorAll('.category-tab').forEach((tab, index) => {
            tab.classList.toggle('active', index === categoryIndex);
        });

        // 渲染对应主题
        this.renderThemes(categoryIndex);
    }

    // 渲染主题卡片
    renderThemes(categoryIndex) {
        const themeCards = document.getElementById('themeCards');
        const category = themeLibrary.categories[categoryIndex];

        themeCards.innerHTML = '';

        category.themes.forEach(theme => {
            const card = document.createElement('div');
            card.className = 'theme-card';
            card.innerHTML = `
                <div class="theme-card-header">
                    <span class="theme-icon">${theme.icon}</span>
                    <span class="theme-card-title">${theme.name}</span>
                </div>
                <div class="theme-card-description">${theme.description}</div>
            `;

            card.addEventListener('click', () => {
                this.selectTheme(theme);
            });

            themeCards.appendChild(card);
        });
    }

    // 选择主题
    selectTheme(theme) {
        // 更新选中状态
        document.querySelectorAll('.theme-card').forEach(card => {
            card.classList.remove('selected');
        });
        event.currentTarget.classList.add('selected');

        // 保存选中的主题
        this.selectedTheme = theme;

        // 更新标题下拉框
        this.updateTitleSelect(theme);

        // 更新标题预览
        if (theme.titles.length > 0) {
            this.selectedTitle = theme.titles[0];
            this.updateTitlePreview();
        }

        // 启用生成按钮
        this.checkGenerateButton();
    }

    // 更新标题选择下拉框
    updateTitleSelect(theme) {
        const titleSelect = document.getElementById('titleSelect');
        titleSelect.innerHTML = '<option value="">选择预设标题...</option>';

        theme.titles.forEach(title => {
            const option = document.createElement('option');
            option.value = title;
            option.textContent = title;
            titleSelect.appendChild(option);
        });
    }

    // 绑定事件
    bindEvents() {
        // 标题选择
        document.getElementById('titleSelect').addEventListener('change', (e) => {
            this.selectedTitle = e.target.value;
            document.getElementById('customTitleInput').value = '';
            this.updateTitlePreview();
        });

        // 自定义标题输入
        document.getElementById('customTitleInput').addEventListener('input', (e) => {
            this.selectedTitle = e.target.value;
            document.getElementById('titleSelect').value = '';
            this.updateTitlePreview();
        });

        // 自定义主题
        document.getElementById('customScene').addEventListener('input', () => {
            document.querySelectorAll('.theme-card').forEach(card => {
                card.classList.remove('selected');
            });
            this.selectedTheme = null;
            this.checkGenerateButton();
        });

        // API 密钥保存
        document.getElementById('saveApiKey').addEventListener('click', () => {
            this.saveApiKey();
        });

        // 生成按钮
        document.getElementById('generateBtn').addEventListener('click', () => {
            this.generatePoster();
        });

        // 下载按钮
        document.getElementById('downloadBtn').addEventListener('click', () => {
            this.downloadImage();
        });

        // 重新生成按钮
        document.getElementById('regenerateBtn').addEventListener('click', () => {
            this.regeneratePoster();
        });

        // 清空历史
        document.getElementById('clearHistory').addEventListener('click', () => {
            this.clearHistory();
        });
    }

    // 更新标题预览
    updateTitlePreview() {
        const previewText = document.getElementById('previewText');
        if (this.selectedTitle) {
            previewText.textContent = `《${this.selectedTitle}》`;
        } else {
            previewText.textContent = '请输入标题';
        }
    }

    // 检查是否可以生成
    checkGenerateButton() {
        const generateBtn = document.getElementById('generateBtn');
        const canGenerate = this.api.hasApiKey() &&
                          this.selectedTitle &&
                          (this.selectedTheme || document.getElementById('customScene').value);

        generateBtn.disabled = !canGenerate;
    }

    // 检查 API 密钥
    checkApiKey() {
        if (this.api.hasApiKey()) {
            document.getElementById('apiKey').value = '已设置';
            document.getElementById('apiKey').type = 'text';
        }
        this.checkGenerateButton();
    }

    // 保存 API 密钥
    saveApiKey() {
        const apiKeyInput = document.getElementById('apiKey');
        const apiKey = apiKeyInput.value;

        if (!apiKey || apiKey === '已设置') {
            this.showError('请输入有效的 API 密钥');
            return;
        }

        this.api.saveApiKey(apiKey);
        apiKeyInput.value = '已设置';
        apiKeyInput.type = 'text';
        this.checkGenerateButton();
        this.showSuccess('API 密钥已保存');
    }

    // 生成识字小报
    async generatePoster() {
        try {
            this.showGenerating(true);
            this.hideError();

            // 获取主题信息
            let theme, title, vocabulary;

            if (this.selectedTheme) {
                // 预制主题
                theme = this.selectedTheme.name;
                title = this.selectedTitle;
                vocabulary = this.selectedTheme.vocabulary;
            } else {
                // 自定义主题
                theme = document.getElementById('customScene').value;
                title = this.selectedTitle;
                vocabulary = this.promptGenerator.generateVocabulary(theme);
            }

            // 生成提示词
            const prompt = this.promptGenerator.generatePrompt(theme, title, vocabulary);

            // 获取高级选项
            const options = {
                aspect_ratio: document.getElementById('aspectRatio').value,
                resolution: document.getElementById('resolution').value,
                output_format: document.getElementById('outputFormat').value,
                onProgress: (progress) => {
                    this.updateProgress(progress);
                }
            };

            // 调用 API 生成
            const result = await this.api.generatePoster(prompt, options);

            if (result.success && result.urls.length > 0) {
                this.showResult(result.urls[0]);
                this.addToHistory(theme, title, result.urls[0]);
            } else {
                throw new Error('生成失败，未返回图片地址');
            }

        } catch (error) {
            console.error('生成错误:', error);
            this.showError(error.message);
        } finally {
            this.showGenerating(false);
        }
    }

    // 显示生成状态
    showGenerating(isGenerating) {
        const generateBtn = document.getElementById('generateBtn');
        const btnText = generateBtn.querySelector('.btn-text');
        const btnLoading = generateBtn.querySelector('.btn-loading');

        if (isGenerating) {
            btnText.style.display = 'none';
            btnLoading.style.display = 'inline-flex';
            generateBtn.disabled = true;
        } else {
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
            this.checkGenerateButton();
        }
    }

    // 更新进度
    updateProgress(progress) {
        const progressBar = document.getElementById('progressBar');
        const progressFill = progressBar.querySelector('.progress-fill');
        const progressText = progressBar.querySelector('.progress-text');

        progressBar.style.display = 'block';

        const percentage = (progress.attempts / progress.maxAttempts) * 100;
        progressFill.style.width = `${percentage}%`;

        const stateMap = {
            'waiting': '正在生成中...',
            'success': '生成成功！',
            'fail': '生成失败'
        };

        progressText.textContent = stateMap[progress.state] || `处理中 (${progress.attempts}/${progress.maxAttempts})`;
    }

    // 显示结果
    showResult(imageUrl) {
        const resultSection = document.getElementById('resultSection');
        const resultImage = document.getElementById('resultImage');

        resultImage.src = imageUrl;
        resultSection.style.display = 'block';

        // 隐藏进度条
        document.getElementById('progressBar').style.display = 'none';

        // 滚动到结果区域
        resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // 下载图片
    downloadImage() {
        const resultImage = document.getElementById('resultImage');
        const link = document.createElement('a');
        link.href = resultImage.src;
        link.download = `识字小报-${this.selectedTitle || '未命名'}-${Date.now()}.png`;
        link.target = '_blank';
        link.click();
    }

    // 重新生成
    regeneratePoster() {
        this.generatePoster();
    }

    // 添加到历史记录
    addToHistory(theme, title, imageUrl) {
        const historyItem = {
            id: Date.now(),
            theme,
            title,
            imageUrl,
            date: new Date().toLocaleString('zh-CN')
        };

        // 添加到数组开头
        this.history.unshift(historyItem);

        // 限制历史记录数量
        if (this.history.length > 20) {
            this.history = this.history.slice(0, 20);
        }

        // 保存到本地存储
        this.saveHistory();

        // 更新显示
        this.renderHistory();
    }

    // 渲染历史记录
    renderHistory() {
        const historyList = document.getElementById('historyList');

        if (this.history.length === 0) {
            historyList.innerHTML = '<div style="color: var(--text-secondary); text-align: center; grid-column: 1 / -1;">暂无历史记录</div>';
            return;
        }

        historyList.innerHTML = '';

        this.history.forEach(item => {
            const historyEl = document.createElement('div');
            historyEl.className = 'history-item';
            historyEl.innerHTML = `
                <img src="${item.imageUrl}" alt="${item.title}" class="history-item-image" loading="lazy">
                <div class="history-item-info">
                    <div class="history-item-title">${item.title}</div>
                    <div class="history-item-date">${item.date}</div>
                </div>
            `;

            historyEl.addEventListener('click', () => {
                this.showResult(item.imageUrl);
                // 滚动到结果区域
                document.getElementById('resultSection').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            });

            historyList.appendChild(historyEl);
        });
    }

    // 加载历史记录
    loadHistory() {
        const saved = localStorage.getItem('literacy_poster_history');
        if (saved) {
            try {
                this.history = JSON.parse(saved);
            } catch (e) {
                this.history = [];
            }
        }
    }

    // 保存历史记录
    saveHistory() {
        localStorage.setItem('literacy_poster_history', JSON.stringify(this.history));
    }

    // 清空历史记录
    clearHistory() {
        if (confirm('确定要清空所有历史记录吗？')) {
            this.history = [];
            this.saveHistory();
            this.renderHistory();
        }
    }

    // 显示错误信息
    showError(message) {
        const errorMessage = document.getElementById('errorMessage');
        const errorText = errorMessage.querySelector('.error-text');

        errorText.textContent = message;
        errorMessage.style.display = 'flex';
    }

    // 隐藏错误信息
    hideError() {
        document.getElementById('errorMessage').style.display = 'none';
    }

    // 显示成功信息
    showSuccess(message) {
        // 临时显示成功提示
        const successEl = document.createElement('div');
        successEl.className = 'success-message';
        successEl.textContent = message;
        successEl.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            background: var(--success);
            color: white;
            border-radius: var(--radius);
            box-shadow: var(--shadow);
            z-index: 1000;
        `;

        document.body.appendChild(successEl);

        setTimeout(() => {
            successEl.remove();
        }, 3000);
    }
}

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', () => {
    new KidsLiteracyApp();
});