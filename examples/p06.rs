// 第 06 课  从小时到分钟
// 给定小时 h 和额外分钟 m，返回总分钟数。例如 1 小时 15 分钟是 75 分钟。输入不超过一天。
// 运行  cargo run --example p06
// 验收  cargo test --example p06
// 提示  先乘再加，最后一个表达式不要带分号。

#[allow(unused_variables)]
fn to_minutes(h: u32, m: u32) -> u32 {
    // ↓ 先只改这两条箭头之间的代码
    h + m
    // ↑
}

fn main() {
    let result = to_minutes(1, 15);
    println!("{result:?}");
}

#[test]
fn check_p06() {
    assert_eq!(to_minutes(1, 15), 75);
    assert_eq!(to_minutes(0, 50), 50);
    assert_eq!(to_minutes(2, 0), 120);
}
