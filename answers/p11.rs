// 第 11 课  读懂第一天
// get(0) 返回 Option<&u32>。如果存在第一条记录，就返回它的数值，否则返回 0。
// 运行  cargo run --example p11
// 验收  cargo test --example p11
// 提示  用 match。Some(m) 里的 m 是引用，*m 能读出整数。

fn first(days: &[u32]) -> u32 {
    // ↓ 参考写法
    match days.get(0) {
        Some(m) => *m,
        None => 0,
    }
    // ↑
}

fn main() {
    let result = first(&[15, 20]);
    println!("{result:?}");
}

#[test]
fn check_p11() {
    assert_eq!(first(&[]), 0);
    assert_eq!(first(&[15, 20]), 15);
    assert_eq!(first(&[0]), 0);
}
