fn report(day: Option<u32>) {
    match day {
        Some(0) => println!("休息日"),
        Some(m) => println!("学习 {m} 分钟"),
        None => println!("还没记录"),
    }
}

fn main() {
    report(Some(25));
}
