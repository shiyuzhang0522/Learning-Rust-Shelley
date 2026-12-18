# 🦀 Rust 自习室

一套给编程初学者的中文互动课程。从让电脑打印「你好」开始，最后写出一个能读文件、识别错误输入、统计学习时长的命令行工具。

**[下载完整课程 ZIP](https://github.com/shiyuzhang0522/Learning-Rust-Shelley/archive/refs/heads/main.zip)** · [学习路线](#学习路线) · [动手做第一题](#动手做第一题) · [贡献者](#contributors)

## 先打开第一课

1. 下载并解压整个项目，双击文件夹里的 `index.html`。只看课程、做小测，有浏览器就够了，可以离线学习。
2. 在第 1 课点「再说一句」。先猜屏幕会显示几行，再点「查看结果」。
3. 往下读「拆开来读」，做完两道选择题和一道代码填空。三题全对后，左侧进度会自动更新。

![第 1 课界面。左侧是课程目录，右侧可以切换三段 Rust 代码，预测并查看输出。](docs/course.png)

网页中的 **45 个示例**展示预先编译的输出或报错。想改代码、看自己的运行结果，就做每课末尾的本机练习。网页进度保存在当前浏览器里，换浏览器或移动网页文件后可能需要重新记录。

## 学习路线

每次学一课，留出时间亲手改几行代码。遇到报错时，先找出是哪一行触发的，再看提示。

| 课次 | 主题 | 学完后试着独立完成 |
| --- | --- | --- |
| 01–03 | 输出、变量、类型与计算 | 算出 52 分钟可以完成几个 25 分钟的专注时段，还剩几分钟 |
| 04–06 | 条件、循环与函数 | 写一个函数，统计四天的学习时长 |
| 07–09 | 所有权、借用、向量与切片 | 让函数读取一份笔记，调用后仍能使用原文 |
| 10–13 | 结构体、枚举、错误处理与迭代器 | 区分休息日、漏记和格式错误，筛出达标的日子 |
| 14–15 | 模块、自动测试与文件处理 | 为统计规则写边界测试，生成学习周报 |

<details>
<summary>预览第 7 课 · 为什么写了 <code>let b = a;</code>，就不能再读 a？</summary>

当 `a` 拥有一个 `String` 时，赋值会把这份字符串的所有权交给 `b`。试着切换「交给 b」「再读 a」「复制一份」，点「查看结果」，再按「下一步」观察每一行执行后谁还能使用这份笔记。

![所有权演示的第 2 步。代码高亮 let b = a，图中 a 已移出，b 持有笔记。](docs/ownership.png)

</details>

## 动手做第一题

先按 [Rust 官方安装指南](https://www.rust-lang.org/tools/install) 安装 Rust 和 Cargo。Cargo 是帮你编译、运行和测试 Rust 程序的工具。这个项目使用 Rust 2024 版语法，无需额外安装第三方库。

**第一步，进入项目目录。** 在解压后能看到 `Cargo.toml` 的文件夹打开终端。Mac 用户也可以先打开「终端」，输入 `cd `（末尾留一个空格），把文件夹拖进窗口，再按回车。

<details>
<summary>已经装好 Git？也可以用命令下载并进入项目</summary>

```sh
git clone https://github.com/shiyuzhang0522/Learning-Rust-Shelley.git
cd Learning-Rust-Shelley
```

</details>

**第二步，运行示范。** 下面的 `l01` 以小写字母 L 开头。看到 `你好，Rust！` 就说明程序跑起来了。

```sh
cargo run --example l01
```

**第三步，改自己的练习。** 用代码编辑器打开 [examples/p01.rs](examples/p01.rs)，找到两个箭头之间的 `"你好"`，改成 `"你好，Rust！"`。保留英文双引号，逗号和感叹号用中文。保存文件后，在终端逐行运行下面两条命令。

```sh
cargo run --example p01
cargo test --example p01
```

- 看到 `1 passed`，就回到网页，在本机练习底部勾选完成。
- 看到 `FAILED`，先对照 `left`（你的输出）和 `right`（期望输出）。第一题尤其要注意标点。
- 看到 `could not find Cargo.toml`，回到第一步，检查终端所在的文件夹。

> **检查自己的作业要带题号。** 例如第 2 题用 `cargo test --example p02`。单独运行 `cargo test` 检查的是 15 份参考答案。练习的初始代码故意留有问题，修改前测试失败是正常的。

## 结课项目 · 学习周报

打开 [data/week.txt](data/week.txt)，每行代表一天的学习分钟数。空行跳过，无法解析为非负整数的记录算作无效。先手算一次，再运行[完整示范](examples/l15.rs)。

```sh
cargo run --example l15 -- data/week.txt
```

```text
共 90 分钟，无效 1 行
```

最后挑战 [第 15 题](examples/p15.rs)，让程序多算出一个数字——学习至少 20 分钟的天数。样例里有 20、15、30、25 四条有效记录，恰好 20 分钟也算达标，所以答案是 **3 天**。

## 项目文件

| 位置 | 用途 |
| --- | --- |
| `index.html` | 离线课程、随堂小测、学习进度和报错速查 |
| [examples/](examples/) | `l01.rs` 到 `l15.rs` 是课堂示范，`p01.rs` 到 `p15.rs` 是你要动手改的练习 |
| [answers/](answers/) | 每道练习的完整参考答案，建议先试着自己写 |
| [data/](data/) | 学习周报的两份样例数据 |
| [web/](web/) 和 [tools/build.mjs](tools/build.mjs) | 课程源码和网页生成脚本，供维护者使用 |

<details>
<summary>如何修改课程或提交改进</summary>

发现错别字、讲解不清或测试异常，欢迎[提交 Issue](https://github.com/shiyuzhang0522/Learning-Rust-Shelley/issues/new)。请注明课号、操作步骤、预期结果和实际结果。

修改课程时，请编辑 [web/lessons.mjs](web/lessons.mjs) 或同目录的页面源码。安装 Node.js、Rust 和 rustfmt 后，在项目根目录执行以下命令。

```sh
node tools/build.mjs
cargo test
```

构建脚本会验证示例和参考答案，重新生成 `index.html`。如果改动了课堂示范代码，使用 `node tools/build.mjs --examples` 同步更新 `examples/l*.rs`。该命令会覆盖示范文件，保留 `p` 开头的练习。

</details>

## Contributors

| 贡献者 | 负责内容 |
| --- | --- |
| [Shelley (@shiyuzhang0522)](https://github.com/shiyuzhang0522) | 项目发起人，确定零基础学习目标、互动练习形式与开源方向 |
| **OpenAI Codex**（AI 编程助手） | 编写中文讲义、互动演示、练习与参考答案，开发课程网页并验证示例和测试 |

课程内容和代码采用 [MIT 许可证](LICENSE)。
