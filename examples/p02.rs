// 第 02 课  再学十分钟
// minutes 是已经学过的分钟数。把它增加 10，再交回新值。练习输入均为 0 到 1000。
// 运行  cargo run --example p02
// 验收  cargo test --example p02
// 提示  先给 m 加 mut，再把第二行的注释符 // 去掉。

#[allow(unused_variables)]
fn extend(minutes: u32) -> u32 {
    // ↓ 先只改这两条箭头之间的代码
    let m = minutes;
    // m += 10;
    m
    // ↑
}

fn main() {
    let result = extend(15);
    println!("{result:?}");
}

#[test]
fn check_p02() {
    assert_eq!(extend(15), 25);
    assert_eq!(extend(0), 10);
    assert_eq!(extend(27), 37);
}
