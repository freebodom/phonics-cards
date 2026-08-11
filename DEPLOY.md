# 部署说明

## 当前方案

项目部署在**腾讯云对象存储 COS + 内容分发网络 CDN**，以获得更稳定的国内访问体验。

## 前提条件

1. 一个已备案的域名（国内 CDN 必需）
2. 腾讯云账号并完成实名认证
3. 腾讯云 API 密钥（SecretId 和 SecretKey）
4. 已创建的 COS 存储桶
5. 已配置 CDN 加速域名并解析

## 云控制台操作步骤

### 1. 创建 COS 存储桶

- 登录 [腾讯云对象存储 COS 控制台](https://console.cloud.tencent.com/cos)
- 创建存储桶：
  - 地域：选择离你用户最近的地区，例如 `ap-shanghai`
  - 名称：`phonics-cards-assets`（或自定义）
  - 访问权限：**公共读私有写**
- 记录 Bucket 名称和 Region

### 2. 开启静态网站托管

- 进入存储桶的"基础配置" > "静态网站"
- 开启静态网站功能
- 默认首页：`index.html`
- 错误文档：`index.html`（用于支持前端路由刷新）

### 3. 配置 CDN 加速

- 进入 [CDN 控制台](https://console.cloud.tencent.com/cdn)
- 添加域名：
  - 源站类型：COS 源
  - 选择已创建的存储桶
  - 回源协议：HTTP（或 HTTPS）
- 配置 HTTPS 证书（可使用腾讯云免费证书）
- 缓存策略：
  - 静态资源（JS/CSS/图片/音视频）：30 天
  - HTML 文件：0 秒（避免缓存导致更新不生效）
- 在域名 DNS 服务商处添加 CNAME 记录，指向 CDN 加速域名

### 4. 获取腾讯云 API 密钥

- 进入 [API 密钥管理](https://console.cloud.tencent.com/cam/capi)
- 创建新的 SecretId 和 SecretKey
- 确保该账号有 COS 读写权限

## 本地部署

### 配置环境变量

复制示例文件：

```bash
cp .env.example .env
```

编辑 `.env`，填写你的腾讯云密钥和存储桶信息：

```bash
TENCENT_SECRET_ID=your_secret_id
TENCENT_SECRET_KEY=your_secret_key
COS_BUCKET=phonics-cards-assets
COS_REGION=ap-shanghai
```

### 手动部署

```bash
# 安装依赖
npm install

# 构建项目
npm run build

# 部署到 COS
npm run deploy:cos
```

或者一次性执行构建+部署：

```bash
npm run deploy:cos:build
```

## 自动部署（GitHub Actions）

项目已配置 `.github/workflows/deploy.yml`，每次推送代码到 `main` 或 `master` 分支时会自动部署。

### 配置 GitHub Secrets

在 GitHub 仓库 Settings > Secrets and variables > Actions 中添加以下 secrets：

| Name | Description |
|------|-------------|
| `TENCENT_SECRET_ID` | 腾讯云 SecretId |
| `TENCENT_SECRET_KEY` | 腾讯云 SecretKey |
| `COS_BUCKET` | COS 存储桶名称 |
| `COS_REGION` | COS 存储桶地域，例如 `ap-shanghai` |

## 验证部署

- 打开你的域名，确认页面正常访问
- 测试拼读分析、音频播放、视频播放等功能
- 直接刷新页面，确认前端路由正常（返回 `index.html`）

## 故障排查

### 401 错误

- 检查 CDN 回源配置是否正确
- 检查存储桶访问权限是否为公共读
- 检查 HTTPS 证书是否配置正确

### 部署失败

- 检查 API 密钥是否正确
- 检查 `COS_BUCKET` 和 `COS_REGION` 是否正确
- 确认 SecretId/SecretKey 有 COS 写入权限

### 文件不更新

- 检查 CDN 缓存策略
- 在 CDN 控制台手动刷新缓存
