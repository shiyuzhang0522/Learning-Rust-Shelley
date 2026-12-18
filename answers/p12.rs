// 第 12 课  清理输入
// 把文字两端的空白去掉，再尝试解析为 u32。成功返回 Ok(数值)，失败返回 Err("格式错误")。
// 运行  cargo run --example p12
// 验收  cargo test --example p12
// 提示  match text.trim().parse::<u32>()，分别处理 Ok(n) 和 Err(_) 。

fn parse(text: &str) -> Result<u32, &'static str> {
    // ↓ 参考写法
    match text.trim().parse::<u32>() {
        Ok(n) => Ok(n),
        Err(_) => Err("格式错误"),
    }
    // ↑
}

fn main() {
    let result = parse(" 45 ");
    println!("{result:?}");
}

#[test]
fn check_p12() {
    assert_eq!(parse(" 45 "), Ok(45));
    assert_eq!(parse("-1"), Err("格式错误"));
    assert_eq!(parse("abc"), Err("格式错误"));
    assert_eq!(parse("0"), Ok(0));
}
