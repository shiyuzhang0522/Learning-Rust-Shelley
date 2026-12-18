// 第 10 课  离目标还差多久
// 补完方法，返回距离 30 分钟还差多少。已经达标则返回 0。
// 运行  cargo run --example p10
// 验收  cargo test --example p10
// 提示  先判断 self.minutes 是否已到 30，避免无符号整数出现负数。

struct Day {
    minutes: u32,
}
impl Day {
    fn remaining(&self) -> u32 {
        // ↓ 参考写法
        if self.minutes >= 30 {
            0
        } else {
            30 - self.minutes
        }
        // ↑
    }
}

fn main() {
    let result = Day { minutes: 18 }.remaining();
    println!("{result:?}");
}

#[test]
fn check_p10() {
    assert_eq!(Day { minutes: 18 }.remaining(), 12);
    assert_eq!(Day { minutes: 30 }.remaining(), 0);
    assert_eq!(Day { minutes: 40 }.remaining(), 0);
}
