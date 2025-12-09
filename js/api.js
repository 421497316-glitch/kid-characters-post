// Nano Banana Pro API 调用封装
class NanoBananaAPI {
    constructor() {
        this.baseURL = 'https://api.kie.ai/api/v1/jobs';
        this.apiKey = null;
        this.loadApiKey();
    }

    // 加载 API 密钥
    loadApiKey() {
        this.apiKey = localStorage.getItem('nano_banana_api_key');
    }

    // 保存 API 密钥
    saveApiKey(apiKey) {
        localStorage.setItem('nano_banana_api_key', apiKey);
        this.apiKey = apiKey;
    }

    // 检查是否有 API 密钥
    hasApiKey() {
        return !!this.apiKey;
    }

    // 创建生成任务
    async createTask(prompt, options = {}) {
        const {
            aspect_ratio = '3:4',
            resolution = '1K',
            output_format = 'png'
        } = options;

        const requestBody = {
            model: 'nano-banana-pro',
            input: {
                prompt,
                image_input: [],
                aspect_ratio,
                resolution,
                output_format
            }
        };

        try {
            const response = await fetch(`${this.baseURL}/createTask`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`
                },
                body: JSON.stringify(requestBody)
            });

            const data = await response.json();

            if (data.code === 200) {
                return {
                    success: true,
                    taskId: data.data.taskId
                };
            } else {
                throw new Error(data.msg || '创建任务失败');
            }
        } catch (error) {
            console.error('创建任务错误:', error);
            return {
                success: false,
                error: error.message || '网络请求失败'
            };
        }
    }

    // 查询任务状态
    async queryTaskStatus(taskId) {
        try {
            const response = await fetch(`${this.baseURL}/recordInfo?taskId=${taskId}`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`
                }
            });

            const data = await response.json();

            if (data.code === 200) {
                return {
                    success: true,
                    data: {
                        taskId: data.data.taskId,
                        model: data.data.model,
                        state: data.data.state,
                        resultJson: data.data.resultJson,
                        failCode: data.data.failCode,
                        failMsg: data.data.failMsg,
                        costTime: data.data.costTime,
                        completeTime: data.data.completeTime,
                        createTime: data.data.createTime
                    }
                };
            } else {
                throw new Error(data.msg || '查询任务失败');
            }
        } catch (error) {
            console.error('查询任务状态错误:', error);
            return {
                success: false,
                error: error.message || '网络请求失败'
            };
        }
    }

    // 轮询任务直到完成
    async pollTaskUntilComplete(taskId, onProgress, maxAttempts = 60) {
        let attempts = 0;

        return new Promise((resolve, reject) => {
            const poll = async () => {
                attempts++;

                try {
                    const result = await this.queryTaskStatus(taskId);

                    if (!result.success) {
                        reject(new Error(result.error));
                        return;
                    }

                    const { state, resultJson, failMsg } = result.data;

                    // 更新进度
                    if (onProgress) {
                        onProgress({
                            state,
                            attempts,
                            maxAttempts
                        });
                    }

                    // 检查任务状态
                    if (state === 'success') {
                        // 解析结果
                        const resultData = JSON.parse(resultJson || '{}');
                        resolve({
                            success: true,
                            urls: resultData.resultUrls || [],
                            costTime: result.data.costTime
                        });
                    } else if (state === 'fail') {
                        reject(new Error(failMsg || '任务执行失败'));
                    } else if (state === 'waiting') {
                        // 继续等待
                        if (attempts >= maxAttempts) {
                            reject(new Error('任务超时'));
                        } else {
                            setTimeout(poll, 2000); // 2秒后再次查询
                        }
                    }
                } catch (error) {
                    reject(error);
                }
            };

            poll();
        });
    }

    // 生成识字小报（完整流程）
    async generatePoster(prompt, options = {}) {
        if (!this.hasApiKey()) {
            throw new Error('请先设置 API 密钥');
        }

        // 第一步：创建任务
        const createResult = await this.createTask(prompt, options);

        if (!createResult.success) {
            throw new Error(createResult.error);
        }

        // 第二步：轮询任务状态
        const { taskId } = createResult;

        return await this.pollTaskUntilComplete(
            taskId,
            options.onProgress,
            options.maxAttempts
        );
    }
}

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NanoBananaAPI;
}