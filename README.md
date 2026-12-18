# 706 东京空房子
2026.12.20 至 2027.01.05 跨年活动日程。公开站点 https://emily95yi.github.io/706tokyo-kongfangzi/

## 管理报名
使用有仓库写入权限的 GitHub 账号，打开网页底部的「管理员设置」。点击 Run workflow，选择活动及「已满员」或「可报名」，再点击 Run workflow。工作流成功后，网站更新，满员场次隐藏报名入口。每项更改都保存在 status.json 的提交历史中。

## 内容
events.js 保存活动介绍、日程、会场及对应群码编号。assets 保存日程、详细海报和 14 个活动群码。可直接替换同名群码图片。无独立群码时使用海报上的微信号报名。修改 main 后自动部署到 GitHub Pages。
