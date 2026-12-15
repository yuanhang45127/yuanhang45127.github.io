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

所有内容都是 `src/content/` 下的 Markdown 文件，**一个条目一个文件，中英文字段并排**（`title` / `titleEn`、`highlights` / `highlightsEn`）：

- `src/content/research/` — 科研经历（`category: master | undergrad` 控制分组，`order` 控制排序）
- `src/content/experience/` — 工作（`kind: work`）、教育（`kind: education`）、获奖（`kind: award`）、技能（`kind: skill`）
- `src/content/projects/` — 独立项目
- 首页简介、联系方式：`src/config.ts`
- 导航、按钮等界面文字：`src/i18n/ui.ts`

改完 `git push`，GitHub Actions 自动构建部署，约 1 分钟上线。

## 岗位页（`/roles/<key>/`，前台不显示入口）

- 三个独立网址：`/roles/llm/`（大模型应用）、`/roles/algo/`（算法 / 数据）、`/roles/embedded/`（嵌入式 / 机器人），英文对应 `/en/roles/<key>/`；前台不放岗位切换入口，直接访问对应网址即可。
- 条目是否出现在某个岗位页由 frontmatter 的 `roles` 控制（`projects/`、`research/`、`experience/` 的工作、技能、获奖都支持），可选值 `llm` / `algo` / `embedded`。
- 岗位标题、简介、标签与对应 PDF 路径在 `src/config.ts` 的 `roles` 里定义。
- 岗位简历 PDF 放在 `public/roles/resume-{llm,algo,embedded}.pdf`，与 `My_Research/刘远航-简历-社招-*.pdf` 对应；更新简历后同步拷贝到 `public/roles/` 再 push。

## 简历 PDF 自动生成

`resume-zh.pdf` / `resume-en.pdf` 不再手工维护：`npm run build` 在 `astro build` 之后运行
`scripts/build-resumes.mjs`，用无头 Chrome 打开 `/cv/print/`、`/en/cv/print/` 两个打印页
（内容与简历页共用 `src/content/` 数据），自动产出中英文 PDF 到 `dist/`（并复制一份到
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
