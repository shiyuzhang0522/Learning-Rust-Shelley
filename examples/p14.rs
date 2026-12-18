// 第 14 课  把边界写进测试
// 修正模块里的规则，让至少 30 分钟就达标。再到文件末尾自己加一条检查 29 分钟不达标的断言。
// 运行  cargo run --example p14
// 验收  cargo test --example p14
// 提示  先按原样跑测试，观察失败位置。修好后用 assert!(!passed(29)); 补上边界下方的一例。

#[allow(unused_variables)]
mod goal {
    pub fn passed(m: u32) -> bool {
        // ↓ 先只改这两条箭头之间的代码
        m > 30
        // ↑
    }
}
use goal::passed;

fn main() {
    let result = passed(30);
    println!("{result:?}");
}

#[test]
fn check_p14() {
    assert!(passed(30));
    assert!(passed(31));
}
