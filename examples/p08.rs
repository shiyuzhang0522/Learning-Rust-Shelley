// 第 08 课  给笔记盖章
// 通过可变引用，在已有文字末尾追加一个 ✓，不要覆盖原文。
// 运行  cargo run --example p08
// 验收  cargo test --example p08
// 提示  对 s 调用 push_str，字符串使用英文双引号。

#[allow(unused_variables)]
fn stamp(s: &mut String) {
    // ↓ 先只改这两条箭头之间的代码
    s.push_str("");
    // ↑
}

fn main() {
    let result = {
        let mut note = String::from("学习");
        stamp(&mut note);
        note
    };
    println!("{result:?}");
}

#[test]
fn check_p08() {
    let mut note = String::from("阅读");
    stamp(&mut note);
    assert_eq!(note, "阅读✓");
    stamp(&mut note);
    assert_eq!(note, "阅读✓✓");
}
