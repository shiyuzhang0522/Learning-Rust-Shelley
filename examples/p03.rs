// 第 03 课  还剩几分钟
// 每 25 分钟为一轮。给定总分钟数，求完成整轮后剩下的分钟数。
// 运行  cargo run --example p03
// 验收  cargo test --example p03
// 提示  52 分钟能做两轮，还剩 2。求的是余数。

#[allow(unused_variables)]
fn leftover(minutes: u32) -> u32 {
    // ↓ 先只改这两条箭头之间的代码
    minutes / 25
    // ↑
}

fn main() {
    let result = leftover(52);
    println!("{result:?}");
}

#[test]
fn check_p03() {
    assert_eq!(leftover(52), 2);
    assert_eq!(leftover(25), 0);
    assert_eq!(leftover(9), 9);
}
