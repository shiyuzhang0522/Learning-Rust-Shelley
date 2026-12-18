// 第 09 课  只加前两天
// 接收一个切片，把开头两天的时长相加。已知至少两天，每天不超过 1440 分钟。
// 运行  cargo run --example p09
// 验收  cargo test --example p09
// 提示  下标从 0 开始。别把第三天也算进去。

#[allow(unused_variables)]
fn first_two(days: &[u32]) -> u32 {
    // ↓ 先只改这两条箭头之间的代码
    days[0]
    // ↑
}

fn main() {
    let result = first_two(&[12, 18, 25]);
    println!("{result:?}");
}

#[test]
fn check_p09() {
    assert_eq!(first_two(&[12, 18, 25]), 30);
    assert_eq!(first_two(&[0, 7]), 7);
    assert_eq!(first_two(&[11, 0, 9]), 11);
}
