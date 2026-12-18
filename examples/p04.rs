// 第 04 课  门槛算不算
// 学满 30 分钟就达标。修好这个判断，让它在刚好 30 时也能返回 true。
// 运行  cargo run --example p04
// 验收  cargo test --example p04
// 提示  试一试 29、30、31。单独一个 > 包含 30 吗？

#[allow(unused_variables)]
fn passed(m: u32) -> bool {
    // ↓ 先只改这两条箭头之间的代码
    m > 30
    // ↑
}

fn main() {
    let result = passed(30);
    println!("{result:?}");
}

#[test]
fn check_p04() {
    assert!(!passed(29));
    assert!(passed(30));
    assert!(passed(31));
}
