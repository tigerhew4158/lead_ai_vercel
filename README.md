# LEAD AI 思维教学平台 Demo - Vercel Ready

这是纯前端静态测试版，可直接上传到 Vercel。

## Vercel 部署方式

### 方法一：直接拖拉上传
1. 到 https://vercel.com/new
2. 选择 Add New Project 或直接上传项目
3. 上传整个 `lead_ai_vercel_ready` 文件夹
4. Framework Preset 选择 `Other`
5. Build Command 留空
6. Output Directory 留空或设为 `.`
7. Deploy

### 方法二：GitHub
1. 把本文件夹内容上传到 GitHub repository 根目录
2. Vercel Import Project
3. Framework Preset 选择 `Other`
4. Build Command 留空
5. Output Directory 留空或 `.`
6. Deploy

## 测试账号

总管理员：
- 账号：admin
- 密码：admin123

学校管理员：
- 培智小学：pzadmin / pz123
- 新华小学：xhadmin / xh123
- 明智小学：mzadmin / mz123

老师：
- lee / 123456

学生：
- s001 / 123456

## 注意

目前为前端 localStorage 测试版，新增、修改、上传记录会存在浏览器本机。换浏览器或清除缓存后会重置。正式上线需要接数据库、账号认证、文件储存与后端 API。
