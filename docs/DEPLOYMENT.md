# DigitalScopeLab — Deployment Runbook

> 目标服务器：搬瓦工 VPS · Ubuntu · Nginx。主站为纯静态 SSG 产物。
> 核心原则：**主站发布不影响任何既有子域名服务**。

## 1. 发布模型（重要）

```text
常规静态版本发布 = 零 Nginx 操作
  本地 build → 上传新 release → 验证 → 切换 current symlink → Smoke Test
  （即时生效；回滚 = 切回旧 symlink）

仅当以下 Nginx 配置本身变更时才 reload：
  server block / 安全响应头 / CSP / 缓存规则 / TLS / 证书 / 域名 / include
  执行：sudo nginx -t && sudo systemctl reload nginx
  注意：reload 作用于整棵配置树的优雅重载（graceful），不是"只 reload 某个 vhost"。
```

## 2. 服务器目录布局

```text
/var/www/digitalscopelab/
├── releases/
│   ├── v0.1.0/          # 每次构建一个独立目录（带版本号）
│   └── v0.1.1/
└── current -> releases/v0.1.0   # Nginx root 指向此 symlink
```

## 3. 发布步骤

```bash
# 本地
npm run build                                  # 类型检查 + vite-ssg + sitemap
npm run preview                               # 本地冒烟（可选但推荐）

# 上传（rsync 带版本号目录）
rsync -avz --delete dist/ user@server:/var/www/digitalscopelab/releases/v0.1.0/

# 服务器：验证关键文件存在后原子切换
ssh user@server 'ls /var/www/digitalscopelab/releases/v0.1.0/index.html'
ssh user@server 'ln -sfn /var/www/digitalscopelab/releases/v0.1.0 /var/www/digitalscopelab/current'

# Smoke Test（无需登录服务器的快速验证）
curl -s https://digitalscopelab.com/ | grep -o "看清系统"          # 中文树
curl -s https://digitalscopelab.com/en | grep -o "See clearly"     # 英文树
curl -s -o /dev/null -w "%{http_code}" https://digitalscopelab.com/products          # 200
curl -s -o /dev/null -w "%{http_code}" https://digitalscopelab.com/en/products       # 200
```

> v0.1.1 起站点为双语双树（`/` 与 `/en`）。Nginx 配置**无需变更**：既有
> `try_files $uri $uri/ =404` 已覆盖 `/en/*` 嵌套静态文件；sitemap 自动包含
> 两语言全部 10 个正式 URL。

### 回滚

```bash
ssh user@server 'ln -sfn /var/www/digitalscopelab/releases/v0.0.9 /var/www/digitalscopelab/current'
# 秒级生效，无需任何 Nginx 操作
```

## 4. Nginx 配置

样例文件：[nginx/digitalscopelab.conf.sample](./nginx/digitalscopelab.conf.sample)

要点：

- 独立 server block，root 指向 `current` symlink；**不与既有 vhost 共享配置**。
- `http → https` 与 `www → apex` 301。
- `/assets/`（内容哈希文件名）一年 immutable 缓存；`index.html` no-cache。
- 安全响应头见样例；CSP 中 FOUC 内联脚本哈希以当前 `dist/index.html` 实际内容计算：

```bash
# 重新计算内联脚本哈希（脚本变更后必须更新 CSP）
node -e "const h=require('crypto'),f=require('fs');const m=f.readFileSync('dist/index.html','utf8').match(/<script>([\s\S]*?)<\/script>/);console.log('sha256-'+h.createHash('sha256').update(m[1]).digest('base64'))"
```

当前值（v0.1.0）：`sha256-EKZjGGYT+wRqh2GcSvbLZP9jIVHk9oOa+obg1CnhHks=`

- SSG 产物为真实 `.html` 文件：`try_files $uri $uri/ =404`，404 落 `404.html`。

### 首次上线（需要 reload 的操作）

```bash
sudo cp docs/nginx/digitalscopelab.conf.sample /etc/nginx/sites-available/digitalscopelab.com
sudo ln -s /etc/nginx/sites-available/digitalscopelab.com /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

> 首次上线建议非高峰执行；修改前备份 `/etc/nginx/sites-enabled/` 现状。

## 5. 证书（certbot）

```bash
sudo certbot --nginx -d digitalscopelab.com -d www.digitalscopelab.com
# 仅为本站两个域名签发，不触碰其他 vhost 的证书
# 续期：certbot 定时任务自动处理；可 sudo certbot renew --dry-run 验证
```

## 6. 故障排查

| 症状 | 检查 |
| --- | --- |
| 切换后仍是旧版 | `ls -l /var/www/digitalscopelab/current` 指向；浏览器强刷（index.html no-cache 生效前） |
| 静态资源 404 | release 目录上传不完整（rsync 是否 `--delete` 且退出码 0） |
| 白屏 + CSP 报错 | FOUC 脚本变更后未更新 CSP 哈希（§4） |
| 其他子域名异常 | 与本次发布无关——主站发布不触碰它们；查各自 vhost 日志 |

## 7. 发布前检查单

```text
[ ] npm run lint / typecheck / test / build 全绿
[ ] dist/index.html 含真实预渲染内容与完整 meta
[ ] dist/sitemap.xml 存在且 URL 正确
[ ] 版本号与 git tag 一致
[ ] （若脚本/样式内联变更）更新 CSP 哈希
```
