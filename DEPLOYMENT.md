---
AIGC:
    ContentProducer: Minimax Agent AI
    ContentPropagator: Minimax Agent AI
    Label: AIGC
    ProduceID: "00000000000000000000000000000000"
    PropagateID: "00000000000000000000000000000000"
    ReservedCode1: 3045022100a4e0eb09b28eef20edddd20b9578386b8f829163bd4101e14037b5a90918cb1e022041d368b1bba10250726a478b5d222c2dc9800a8a798050180693078751e98815
    ReservedCode2: 3046022100d7bafcf4a6cb5707c31afc95f94e0811ce3ab67e3880bfde4f1d5227c104c7810221008b7b48dbbaead29b8c5763f08b8907f866dec0bda6e2acb574214fd5a657c682
---

# 智能技术标书编制系统 - 生产环境部署配置

## 方式一：Vercel 部署（推荐）

Vercel 是最简单的方式，特别适合 React 前端项目。

### 部署步骤

1. **安装 Vercel CLI**（可选，也可通过 GitHub 直接部署）

```bash
npm install -g vercel
```

2. **登录 Vercel**

```bash
vercel login
```

3. **部署项目**

```bash
cd /workspace/auto-tender-agent
vercel
```

4. **配置环境变量**

在 Vercel 控制台中，进入项目设置，添加以下环境变量：

| 变量名 | 说明 | 示例值 |
|--------|------|--------|
| VITE_DEEPSEEK_API_KEY | DeepSeek API Key | sk-xxxxxxxx |

### 通过 GitHub 部署

1. 将代码推送到 GitHub 仓库
2. 登录 [Vercel](https://vercel.com)
3. 点击 "New Project"，选择 GitHub 仓库
4. 配置环境变量
5. 点击 "Deploy"

---

## 方式二：Docker 部署

适用于有自己的服务器（云服务器/VPS）的用户。

### 使用预构建镜像

```bash
# 拉取镜像
docker pull your-registry/auto-tender-agent:latest

# 运行容器
docker run -d \
  --name auto-tender-agent \
  -p 80:80 \
  -e VITE_DEEPSEEK_API_KEY=your-api-key \
  your-registry/auto-tender-agent:latest
```

### 本地构建镜像

```bash
# 构建镜像
docker build -t auto-tender-agent:latest .

# 运行容器
docker run -d \
  --name auto-tender-agent \
  -p 80:80 \
  -e VITE_DEEPSEEK_API_KEY=your-api-key \
  auto-tender-agent:latest
```

### Docker Compose 部署

```yaml
version: '3.8'

services:
  auto-tender-agent:
    build: .
    ports:
      - "80:80"
    environment:
      - VITE_DEEPSEEK_API_KEY=${VITE_DEEPSEEK_API_KEY}
    restart: unless-stopped
```

---

## 方式三：传统服务器部署（Nginx）

适用于有独立服务器的用户。

### 构建生产版本

```bash
cd /workspace/auto-tender-agent
npm install
npm run build
```

### 使用 Nginx 部署

1. 安装 Nginx
2. 配置 Nginx（参考 nginx.conf）
3. 将 dist 目录内容复制到 /var/www/auto-tender-agent
4. 重启 Nginx

```bash
# 复制构建产物
sudo cp -r dist/* /var/www/auto-tender-agent/

# 重启 Nginx
sudo systemctl restart nginx
```

---

## 环境变量配置

| 变量名 | 必需 | 说明 |
|--------|------|------|
| VITE_DEEPSEEK_API_KEY | 否 | DeepSeek API Key，不配置则使用演示模式 |

---

## DeepSeek API 申请

1. 访问 [DeepSeek 开放平台](https://platform.deepseek.com/)
2. 注册账号并完成实名认证
3. 在控制台创建 API Key
4. 充值即可使用（价格约 ¥1/百万 tokens）

---

## 安全建议

1. **启用 HTTPS**：使用 Let's Encrypt 或购买 SSL 证书
2. **配置防火墙**：只开放 80/443 端口
3. **定期更新**：保持系统和依赖更新到最新版本
4. **日志监控**：配置日志收集和告警
5. **备份策略**：定期备份数据和配置

---

## 技术支持

如需进一步帮助，请联系技术支持团队。
