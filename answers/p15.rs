// 第 15 课  毕业练习 · 升级周报
// 传入多行文字，返回一个元组（总分钟数，达标天数，无效行数）。空行跳过。每个可解析成 u32 的数都计入总数，至少 20 算达标，其余非空且解析失败的行算无效。练习数据小于一万行。
// 运行  cargo run --example p15
// 验收  cargo test --example p15
// 提示  先只写总数，再在 Ok 分支用 if 计达标天数，最后加上 Err 分支。分别用空文本和恰好 20 分钟测试。

fn stats(text: &str) -> (u64, usize, usize) {
    // ↓ 参考写法
    let mut total = 0_u64;
    let mut passed = 0;
    let mut bad = 0;
    for line in text.lines() {
        let line = line.trim();
        if line.is_empty() {
            continue;
        }
        match line.parse::<u32>() {
            Ok(m) => {
                total += u64::from(m);
                if m >= 20 {
                    passed += 1;
                }
            }
            Err(_) => bad += 1,
        }
    }
    (total, passed, bad)
    // ↑
}

fn main() {
    let result = stats(include_str!("../data/week.txt"));
    println!("{result:?}");
}

#[test]
fn check_p15() {
    assert_eq!(stats(""), (0, 0, 0));
    assert_eq!(stats(" 19 \n20\n21\n0\n\n-3\nabc"), (60, 2, 2));
    assert_eq!(stats(include_str!("../data/week.txt")), (90, 3, 1));
    assert_eq!(stats("4294967295\n1"), (4294967296, 1, 0));
}
