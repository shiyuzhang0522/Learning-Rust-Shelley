// 第 07 课  两份独立的笔记
// 让 b 成为 a 的独立副本，交回两份内容。圆括号把两个值组成一对，叫元组。
// 运行  cargo run --example p07
// 验收  cargo test --example p07
// 提示  先把 String::new() 这个空字符串换成 a，读一次报错，再试 a.clone()。

fn copies(a: String) -> (String, String) {
    // ↓ 参考写法
    let b = a.clone();
    (a, b)
    // ↑
}

fn main() {
    let result = copies(String::from("笔记"));
    println!("{result:?}");
}

#[test]
fn check_p07() {
    for word in ["笔记", "Rust"] {
        assert_eq!(
            copies(String::from(word)),
            (String::from(word), String::from(word))
        );
    }
}
