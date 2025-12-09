# 儿童识字小报生成器 - 部署指南

## 项目概述

这是一个纯前端的 Web 应用，用于生成儿童识字小报。项目使用 HTML + CSS + JavaScript 开发，集成了 Nano Banana Pro API 进行图像生成。

## 部署方式

### 1. 本地运行

直接在浏览器中打开 `index.html` 文件即可运行：
```bash
# 使用浏览器打开
open index.html

# 或使用 Python 启动本地服务器
python -m http.server 8000
# 然后访问 http://localhost:8000
```

### 2. GitHub Pages 部署

1. 将项目推送到 GitHub 仓库
2. 在仓库设置中启用 GitHub Pages
3. 选择 `main` 分支作为源
4. 访问 `https://[username].github.io/[repo-name]`

### 3. Netlify 部署

1. 登录 Netlify
2. 点击 "New site from Git"
3. 连接 GitHub 仓库
4. 设置构建命令（可选，因为是纯静态文件）
5. 部署完成

### 4. Vercel 部署

1. 登录 Vercel
2. 点击 "New Project"
3. 导入 GitHub 仓库
4. 框架预设选择 "Other"
5. 部署完成

### 5. 静态文件服务器

使用任何静态文件服务器（如 Nginx、Apache、Caddy 等）：
- 将所有文件上传到服务器
- 配置服务器指向项目根目录
- 确保 MIME 类型正确配置

## 配置说明

### API 密钥配置

首次使用前，用户需要：
1. 访问 https://kie.ai/api-key 获取 API 密钥
2. 在应用的"API 设置"中输入密钥
3. 密钥会保存在浏览器的 localStorage 中

### 自定义域名

如果使用自定义域名，需要配置 CORS。确保 API 域名在白名单中，或配置反向代理。

## 性能优化建议

1. **启用 Gzip 压缩**
2. **配置 CDN 加速**
3. **添加缓存策略**
4. **图片懒加载**（已实现）
5. **代码压缩**（生产环境）

## 故障排除

### 常见问题

1. **API 调用失败**
   - 检查 API 密钥是否正确
   - 确认网络连接正常
   - 查看 API 服务状态

2. **跨域问题**
   - 确保 API 支持 CORS
   - 或使用服务器代理

3. **图片生成失败**
   - 检查提示词是否符合规范
   - 确认 API 配额是否充足

### 调试模式

打开 `test.html` 可以测试各项功能：
- 模块加载测试
- API 连接测试
- 主题库测试
- 提示词生成测试

## 安全注意事项

1. **API 密钥安全**
   - 密钥只存储在客户端
   - 不会传输到服务器
   - 建议定期更换密钥

2. **输入验证**
   - 对用户输入进行基本过滤
   - 防止 XSS 攻击

3. **频率限制**
   - 客户端实现基础频率控制
   - 避免频繁调用 API

## 更新维护

1. **主题库更新**
   - 编辑 `js/themes.js` 添加新主题
   - 保持数据格式一致

2. **样式调整**
   - 修改 `css/style.css`
   - 保持响应式设计

3. **功能扩展**
   - 新增 JavaScript 模块
   - 保持代码结构清晰

## 联系支持

如遇到问题，请：
1. 查看控制台错误日志
2. 运行 `test.html` 进行诊断
3. 检查 API 文档：[api-nano-banana-pro.md](ai-docs/api-nano-banana-pro.md)

## 许可证

本项目仅供学习和研究使用。请遵守相关 API 使用条款。