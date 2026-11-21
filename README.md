# WizKitchor 产品展示 + 博客网站：零成本自建完整指南

这套方案 **不花一分钱**（你已有的域名续费除外）：

| 环节 | 用的是什么 | 费用 |
| --- | --- | --- |
| 代码托管 | GitHub 公共仓库 | 免费 |
| 网站托管 / CDN / SSL | Cloudflare Pages | 免费 |
| 域名 | 你自己的域名 | 已有 |
| 建站程序 | 纯 HTML + CSS + JS（本目录） | 免费 |

不需要买主机、不需要买模板、不需要数据库、不需要 WordPress。
全站是静态文件，打开速度快，也没有服务器维护成本。

---

## 步骤 1：认识本地文件（并先在本地预览）

项目目录：`C:/Users/81450/WorkBuddy/2026-11-21-12-50-48/wizkitchor`

```
wizkitchor/
├── index.html              首页：品牌介绍 + 精选产品 + 最新文章 + 联系方式
├── products.html           产品列表（带分类筛选）
├── product.html            产品详情（由 ?id= 参数决定显示哪个产品）
├── blog.html               博客列表（带分类筛选）
├── post.html               文章详情（由 ?id= 参数决定显示哪篇文章）
├── about.html              品牌故事 + 联系方式
├── 404.html                自定义 404 页面
├── robots.txt              告诉搜索引擎可以抓取哪些页面
├── sitemap.xml             站点地图（提交给搜索引擎用）
├── .nojekyll               防止 GitHub Pages 忽略下划线开头的文件
└── assets/
    ├── css/style.css       全站样式（改配色、字体、布局在这里）
    ├── js/data.js          ★ 全站内容数据（改产品、文章、联系方式在这里）
    ├── js/main.js          页面渲染与筛选逻辑（一般不用改）
    └── images/*.svg        本地配图（直接换成你的产品照片即可）
```

**本地预览命令**（在项目目录下执行）：

```bash
cd "C:/Users/81450/WorkBuddy/2026-11-21-12-50-48/wizkitchor"
python -m http.server 8080
```

> 如果 `python` 不可用，把命令换成 `py -m http.server 8080`。
> 也可以用 VS Code 的 Live Server 插件，或者直接双击 `index.html`（部分浏览器对本地文件有限制，推荐用上面的本地服务）。

浏览器打开：<http://localhost:8080>

---

## 步骤 2：把内容换成你自己的（核心代码）

**所有日常改动都只改 `assets/js/data.js` 这一个文件**，改完保存、刷新网页就能看到。

### 2.1 联系方式（文件中 `CONTACT` 对象）

```js
const CONTACT = {
  brand: "WizKitchor",
  email: "minimarvel2025@gmail.com",
  phone: "+1-213-9240676",
  phoneHref: "+12139240676",
  location: "Los Angeles, CA, USA"
};
```

页面上所有带 `data-contact` 标记的位置都会自动替换成这里的值。
如果要把邮箱改成别的，只改这里一处即可；HTML 里保留的初始文字只是为了在 JavaScript 未加载时也能显示。

### 2.2 增加一个产品（复制下面这段，粘到 `PRODUCTS` 数组里）

```js
{
  id: "my-new-product",              // 唯一英文标识，不要和别的重复
  name: "My New Product",
  category: "Cooking",               // 分类名，会自动出现在筛选按钮上
  tagline: "Short, catchy line.",
  description: "What it does and why it is useful.",
  image: "assets/images/product-cooker.svg",  // 卡片/详情页主图，换成你的图片路径
  gallery: [                         // 可选：详情页多图，点击缩略图可切换
    "assets/images/product-cooker.svg",
    "assets/images/my-product-2.jpg"
  ],
  badge: "New",                      // 没有角标就写 ""
  features: [
    "First key feature",
    "Second key feature"
  ],
  specs: [
    ["Capacity", "5 L"],
    ["Power", "1200 W"]
  ]
}
```

注意：

- 每个产品对象之间要有英文逗号 `,`，最后一个对象后面不要加逗号。
- `id` 只能包含英文字母、数字和短横线；产品详情页地址就是 `product.html?id=my-new-product`。
- 图片建议用 JPG/PNG，放在 `assets/images/` 下，例如 `assets/images/my-product.jpg`。

### 2.3 增加一篇博客文章（复制下面这段，粘到 `POSTS` 数组里）

```js
{
  id: "my-first-post",
  title: "My First Article",
  date: "2026-11-21",                // 格式：年-月-日，列表按日期倒序显示
  category: "Guides",                // 分类名，自动生成筛选按钮
  readTime: "4 min read",
  cover: "assets/images/blog-scale.svg",
  excerpt: "A one-sentence summary shown on the list page.",
  content: `
    <p>第一段正文。</p>
    <h2>小标题</h2>
    <p>正文支持常见 HTML 标签：strong、em、ul、li、a 等。</p>
    <ul><li>要点一</li><li>要点二</li></ul>
  `
}
```

文章详情页地址是 `post.html?id=my-first-post`。

### 2.4 改页面上的固定文字

导航、标题、按钮等固定文字直接写在各个 `.html` 文件里。
用记事本或 VS Code 打开对应页面，搜索要改的英文句子替换即可，例如：

```html
<a class="brand" href="index.html"><span class="brand-mark">W</span> WizKitchor</a>
<h1>Thoughtful tools for the way you really cook.</h1>
```

改配色在 `assets/css/style.css` 文件开头：

```css
:root {
  --bg: #fbf9f6;        /* 页面背景 */
  --ink: #1f2823;       /* 正文颜色 */
  --accent: #cf6a3a;    /* 主色调：按钮、强调文字 */
  --sage: #4c7a63;      /* 辅助色 */
}
```

---

## 步骤 3：把代码上传到 GitHub

### 方式 A：完全不用命令行（最简单）

1. 注册并登录 <https://github.com>
2. 点右上角 `+` → `New repository`
3. `Repository name` 填 `wizkitchor`，选 `Public`，**不要**勾选任何初始化选项（不要 Add README / .gitignore / license）
4. 点 `Create repository`
5. 在仓库页面点 `uploading an existing file`
6. 把 `wizkitchor` 文件夹里的**全部文件和子文件夹**拖进去（是文件夹里的内容，不是把文件夹整个拖进去）
7. 拉到页面底部，填 commit message 例如 `Initial site`，点 `Commit changes`

### 方式 B：用 Git 命令行（以后更新更方便）

```bash
cd "C:/Users/81450/WorkBuddy/2026-11-21-12-50-48/wizkitchor"
git init
git add .
git commit -m "Initial WizKitchor site"
git branch -M main
git remote add origin https://github.com/你的用户名/wizkitchor.git
git push -u origin main
```

> 第一行路径换成你自己实际存放网站的位置；`你的用户名` 换成你的 GitHub 用户名。
> 第一次推送时 GitHub 可能会弹出登录授权窗口，按提示完成即可。

---

## 步骤 4：用 Cloudflare Pages 免费上线

1. 注册并登录 <https://dash.cloudflare.com>
2. 左侧菜单进入 **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
3. 选择 GitHub，按提示授权 Cloudflare 访问你的仓库（只选 `wizkitchor` 这一个仓库即可）
4. 填写构建配置（**这几项照抄**）：

```
Project name:          wizkitchor
Production branch:     main
Build command:         （留空，不要填任何内容）
Build output directory: /
Root directory:        /
Environment variables: 不需要添加
```

5. 点 **Save and Deploy**，等待 1～2 分钟
6. 部署成功后会得到一个免费网址，例如 `https://wizkitchor.pages.dev`，先打开它确认页面正常

> 因为我们用的是纯静态文件，所以不需要构建命令，也不会产生任何费用或构建分钟数消耗。

---

## 步骤 5：绑定你自己的域名

### 推荐做法：把域名的 DNS 托管到 Cloudflare（免费）

Cloudflare Pages 的**根域名**（例如 `yourdomain.com`）要求该域名在**同一个 Cloudflare 账户**里，所以推荐把域名的 NS 记录迁到 Cloudflare：

1. Cloudflare 控制台 → **Add a site** → 输入你的域名 → 选 **Free** 计划
2. Cloudflare 扫描现有 DNS 记录 → 确认
3. Cloudflare 会给你两个 NS 地址，类似：

```
xxx.ns.cloudflare.com
yyy.ns.cloudflare.com
```

4. 登录你买域名的服务商（GoDaddy / Namecheap / 阿里云 / 腾讯云等），找到 **Nameservers / DNS 管理**，把原来的 NS 改成上面两个地址并保存
5. 等待生效（通常几分钟到几小时，最长 24 小时），Cloudflare 会发邮件通知 "active"
6. 回到 **Workers & Pages → wizkitchor → Settings → Custom domains → Add custom domain**，输入你的域名
7. Cloudflare 会自动添加所需解析记录并免费签发 SSL 证书
8. 在 **SSL/TLS → Overview** 选 **Full (Strict)**；在 **Edge Certificates** 打开 **Always Use HTTPS**

如果不需要根域名，只想用子域名（例如 `www.yourdomain.com` 或 `blog.yourdomain.com`），可以不迁 NS，直接在原 DNS 服务商添加一条记录：

| 类型 | 名称 | 值 |
| --- | --- | --- |
| CNAME | `www`（或 `blog`） | `wizkitchor.pages.dev` |

> 注意：把域名从 GitHub Pages 等旧托管迁走时，记得删掉旧的 A / CNAME 记录，避免冲突。

### 备用方案：不用 Cloudflare，直接用 GitHub Pages

如果不想碰 Cloudflare，GitHub 也能免费托管并绑定域名：

1. 仓库页面 → **Settings** → **Pages**
2. **Build and deployment** → Source 选 **Deploy from a branch**
3. Branch 选 `main`，目录选 `/ (root)` → **Save**
4. 几分钟后访问 `https://你的用户名.github.io/wizkitchor/`
5. 同一页面 **Custom domain** 输入你的域名 → **Save**（GitHub 会自动在仓库根目录生成 `CNAME` 文件，**不要删除它**）
6. 到你的 DNS 服务商添加解析记录：

根域名（`yourdomain.com`）添加 4 条 A 记录：

```
@    A    185.199.108.153
@    A    185.199.109.153
@    A    185.199.110.153
@    A    185.199.111.153
```

`www` 子域名添加 1 条 CNAME 记录：

```
www  CNAME  你的用户名.github.io
```

7. 回到 GitHub Pages 设置页，勾选 **Enforce HTTPS**（DNS 生效后才可勾选，可能需要等 24 小时）

> GitHub 官方明确不建议使用通配符解析（如 `*.yourdomain.com`），会有域名被接管的安全风险。

---

## 步骤 6：上线前检查清单

- [ ] <https://你的域名> 能打开首页，图片正常显示
- [ ] 依次点开 Products → 任一产品详情 → Enquire 按钮（会打开邮件客户端并填好收件人）
- [ ] Blog → 任一文章，正文与图片正常
- [ ] About 页面邮箱和电话正确，点击可发邮件 / 拨号
- [ ] 手机浏览器打开检查排版（菜单可展开）
- [ ] 随便访问一个不存在的地址，能看到自定义 404 页面
- [ ] 地址栏是小锁标志（HTTPS）

把 `sitemap.xml` 里的 `https://your-domain.com` 全部替换成你的真实域名，然后提交到 Google Search Console / Bing Webmaster Tools，有助于搜索引擎收录。

---

## 步骤 7：以后怎么更新网站（日常流程）

```bash
# 1. 修改内容：编辑 assets/js/data.js 或某个 HTML 文件

# 2. 提交并推送（Cloudflare Pages / GitHub Pages 会自动重新部署）
cd "C:/Users/81450/WorkBuddy/2026-11-21-12-50-48/wizkitchor"
git add .
git commit -m "Update products and blog posts"
git push
```

如果是用网页方式上传的，就在 GitHub 仓库里点对应文件 → 铅笔图标编辑 → Commit changes，效果一样。
通常 1～2 分钟后线上就会更新。

---

## 步骤 8：常见问题排查

| 现象 | 原因与解决 |
| --- | --- |
| 页面空白、产品/文章列表不显示 | `data.js` 里有语法错误。打开浏览器开发者工具（F12）看 Console 报错，重点检查逗号、引号是否成对 |
| 点产品详情显示 "Product not found" | 链接里的 `id` 和 `data.js` 中的 `id` 不一致，或包含中文/空格 |
| 新文章没出现在列表 | 检查 `date` 格式必须是 `YYYY-MM-DD`，以及对象是否在 `POSTS` 数组内 |
| 域名打不开 | 先 `ping 你的域名` 看解析是否生效；DNS 最长需要 24 小时传播 |
| 提示证书错误 | HTTPS 证书签发需要时间，等几小时后重试；确认 Cloudflare SSL 模式不是 Flexible |
| 联系表单没有后端也能用吗 | 能。我们用的是 `mailto:` 链接，点击后打开访客自己的邮件客户端，不需要服务器，也不花钱 |

---

## 费用总结

- GitHub 公共仓库：**0 元**
- Cloudflare Pages（含 CDN、不限流量、自动 SSL）：**0 元**
- 网站代码与配图：**0 元**（本地 SVG，无图片版权和外链成本）
- 唯一已有支出：你的域名年费

如果后续想加联系表单的数据库、用户注册或在线支付，那才需要后端服务；当前的产品展示 + 博客场景完全不需要。
