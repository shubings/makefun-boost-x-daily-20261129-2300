# makefun-boost-x-daily-20261129-2300

[![make.fun](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/shubings/makefun-boost-x-daily-20261129-2300/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/shubings/makefun-boost-x-daily-20261129-2300/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)

参赛作品：make.fun 赏金“Boost make.fun's newest posts on X”（boost-x-daily-20261129-2300），截止 2026-12-01 12:00 北京时间。

- X 账号：@juilezhao（公开账号），每条帖子引用或直接回复 @makefunai 的不同帖子；帖池起点为 floor post https://x.com/makefunai/status/2126921423385944263；每条帖子自带 make.fun 或 @makefunai 以及本人的 play code。
- 帖子地址：见仓库根目录 POSTS.json（最多 4 条）。
- 程序：main.ts（Node 22，只用标准库），把根目录的 POSTS.json 复制到输出目录，退出码 0。本地运行：`mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`

状态更新：2026-11-30 晚，4 条帖子已由 @JuileZhaoli 发出，POSTS.json 已换成真实地址，见下。
这次的四条回复各有不同写法：第一条聊西瓜游戏的玩法，第二条聊最佳游戏赏金，第三条聊 Fastlane，第四条聊 TikTok 广告赏金。每条都带了 make.fun 或 @makefunai，以及 play code makefun-gumdrop-daybreak-ladybug。
程序现在会先数一数 POSTS.json 里有几条、每条是不是 X 的帖子链接，数不对或链接不对就报错停下，数对了才复制。
