// 第 13 课  筛选再求和
// 只把不少于 20 分钟的那些天加起来。练习数据的总和不会超出 u32。
// 运行  cargo run --example p13
// 验收  cargo test --example p13
// 提示  在 copied() 和 sum() 之间插入 filter，满足 >= 20 的才保留。

#[allow(unused_variables)]
fn passed_sum(days: &[u32]) -> u32 {
    // ↓ 先只改这两条箭头之间的代码
    days.iter().copied().sum()
    // ↑
}

fn main() {
    let result = passed_sum(&[5, 20, 25]);
    println!("{result:?}");
}

#[test]
fn check_p13() {
    assert_eq!(passed_sum(&[5, 20, 25]), 45);
    assert_eq!(passed_sum(&[1, 19]), 0);
    assert_eq!(passed_sum(&[]), 0);
}
