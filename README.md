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

网页文案集中在 [src/site-copy.ts](src/site-copy.ts)。在 GitHub 打开文件，点击铅笔，搜索网页原句或项目名，替换引号内的文字，再点 **Commit changes** 提交到 `main`。GitHub Actions 会自动部署。

- `profile` 和 `homeCards` 包含首页简介、联系方式与导览卡。
- `roles` 包含各岗位页的标题、简介和关键词。`ui` 包含各页顶部介绍、栏目、按钮和页脚文字。
- `experience`、`projects`、`research` 包含工作、教育、获奖、技能、项目和科研正文。中英文字段并排，例如 `title` 和 `titleEn`。
- 现职的通用描述是 `highlights`，嵌入式岗位的简短描述是 `roleHighlights.embedded`。

## 岗位页（`/roles/<key>/`，前台不显示入口）

- 直接通过独立网址打开岗位页。大模型应用用 `/roles/llm/`，算法 / 数据用 `/roles/algo/`，嵌入式 / 机器人用 `/roles/embedded/`。英文版在路径前加 `/en`。
- `src/site-copy.ts` 中每个条目的 `roles` 字段决定它出现在哪些岗位页，可填 `llm`、`algo` 或 `embedded`。
- 要更新岗位下载文件，在 `public/roles/` 上传同名 PDF。三个文件分别叫 `resume-llm.pdf`、`resume-algo.pdf` 和 `resume-embedded.pdf`。

## 简历 PDF 自动生成

`resume-zh.pdf` / `resume-en.pdf` 不再手工维护：`npm run build` 在 `astro build` 之后运行
`scripts/build-resumes.mjs`，用无头 Chrome 打开 `/cv/print/`、`/en/cv/print/` 两个打印页
（内容与简历页共用 `src/site-copy.ts`），自动产出中英文 PDF 到 `dist/`（并复制一份到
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
