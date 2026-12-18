// 第 01 课  第一张名片
// 把双引号里面的文字改成 你好，Rust！ 保存后运行。注意中文逗号和感叹号。
// 运行  cargo run --example p01
// 验收  cargo test --example p01
// 提示  只改引号里的字，保留英文双引号。

fn message() -> &'static str {
    // ↓ 参考写法
    "你好，Rust！"
    // ↑
}

fn main() {
    let result = message();
    println!("{result}");
}

#[test]
fn check_p01() {
    assert_eq!(message(), "你好，Rust！");
}
