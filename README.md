# personal-site

刘远航的个人网站 —— Astro + GitHub Pages，中英双语，学术简约风格。

设计规格见 `docs/superpowers/specs/2026-11-23-personal-site-design.md`。

## 本地开发

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 产物在 dist/
```

## 更新内容（最常用）

- **三个岗位页和对应 PDF**各自使用一份独立文稿，互不引用、互不影响：
  - 大模型应用 / 算法数据：`src/content/roles/llm-zh.md`（中文页和 PDF） / `llm-en.md`（英文页）
  - 嵌入式 / 机器人：`src/content/roles/embedded-zh.md` / `embedded-en.md`
  - 图像识别 / 自动驾驶感知：`src/content/roles/cars-zh.md` / `cars-en.md`，下载文件为 `public/roles/resume-cars.pdf`，更新文稿时同步替换单页 PDF。
- 每份岗位文稿顶部是 `label`、`title`、`summary`、`focus`，下面是 Markdown 正文。同一个项目在两个岗位下可以写不同长度和措辞；改一份不会改变另一个岗位。
- 首页、科研、工作、项目和通用简历共用内容集中在 `src/site-copy.ts`（`profile`、`homeSections`、`ui`、`experience`、`projects`、`research`），导航与按钮等界面文字也在其中的 `ui`。
- 编辑完成后提交到 `main`，GitHub Actions 自动构建部署。

## 岗位页（`/roles/<key>/`，前台不显示入口）

- 三个独立网址：`/roles/llm/`（大模型应用 / 算法数据）、`/roles/embedded/`（嵌入式 / 机器人）、`/roles/cars/`（感知算法），英文对应 `/en/roles/<key>/`；前台不放岗位切换入口，直接访问对应网址即可。旧 `/roles/algo/` 自动跳转到合并后的 `/roles/llm/`。
- 正文和页面顶部文字全部来自 `src/content/roles/<key>-zh.md` 或 `<key>-en.md`，不再从共享经历库按标签拼接。
- llm 和 embedded 的中文岗位 PDF（`dist/roles/resume-<key>.pdf`）在构建时由对应中文文稿经 `/roles/print/<key>/` 打印页自动生成，无需手工上传。

## 简历 PDF 自动生成

`resume-zh.pdf` / `resume-en.pdf` 以及 llm 和 embedded 两个岗位 PDF 都不再手工维护：`npm run build` 在 `astro build` 之后运行
`scripts/build-resumes.mjs`，用无头 Chrome 打开 `/cv/print/`、`/en/cv/print/` 和 `/roles/print/<key>/` 打印页
（通用简历与简历页共用 `src/site-copy.ts`，岗位简历读取各自的 `src/content/roles/<key>-zh.md`），自动产出 PDF 到 `dist/`（并复制一份到
`public/` 供本地 dev 预览，已加入 `.gitignore`）。改内容后重新 build 即可同步 PDF。

- 打印版式：`src/components/pages/CvPrint.astro` + `src/styles/resume-print.css`
- 需要本机有 Chrome / Chromium；找不到时可设环境变量 `CHROME_PATH=/path/to/chrome`
- CI（`ubuntu-latest`）使用系统 Chrome；若缺少中文字体，构建脚本会自动 `apt-get install fonts-noto-cjk`

## 部署

一次 `git push`，GitHub Actions 自动部署到**两处**（见 `.github/workflows/deploy.yml`）：

1. **47 服务器（主站）**：`https://me.obsidianlyh.top` —— nginx 静态托管 `/opt/personal-site`（站点配置 `/etc/nginx/sites-available/personal-site`，泛域名证书 `*.obsidianlyh.top`）
2. **GitHub Pages（镜像）**：`https://<用户名>.github.io/` —— 需先在仓库 Settings → Pages → Source 选 **GitHub Actions**

### GitHub 仓库需要的 secrets（Settings → Secrets and variables → Actions）

| Secret | 值 |
|--------|-----|
| `SERVER_HOST` | `47.120.76.240` |
| `SERVER_USER` | `root` |
| `SERVER_PATH` | `/opt/personal-site` |
| `SERVER_SSH_KEY` | 本机 `~/.ssh/github-actions-personal-site` 的完整内容（含首尾两行） |

### DNS

`me.obsidianlyh.top` 需一条 A 记录：`me` → `47.120.76.240`（阿里云 DNS 控制台）。

## 换视觉风格

样式全部在 `src/styles/global.css`（学术简约主题），内容与样式完全分离——换风格只需替换这一个文件。
