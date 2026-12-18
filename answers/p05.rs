// 第 05 课  四天的总时长
// 用 for 把四天的分钟数加起来。每天在 0 到 1440 之间。
// 运行  cargo run --example p05
// 验收  cargo test --example p05
// 提示  把第一次赋值放在循环外，每次取一个 m 加到 total。

fn sum(days: [u32; 4]) -> u32 {
    // ↓ 参考写法
    let mut total = 0;
    for m in days {
        total += m;
    }
    total
    // ↑
}

fn main() {
    let result = sum([10, 0, 5, 20]);
    println!("{result:?}");
}

#[test]
fn check_p05() {
    assert_eq!(sum([10, 0, 5, 20]), 35);
    assert_eq!(sum([1, 2, 3, 4]), 10);
    assert_eq!(sum([0; 4]), 0);
}
