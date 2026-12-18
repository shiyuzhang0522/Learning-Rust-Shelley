use std::{env, fs};

fn report(text: &str) -> String {
    let mut total = 0_u64;
    let mut bad = 0;
    for line in text.lines() {
        let line = line.trim();
        if line.is_empty() {
            continue;
        }
        match line.parse::<u32>() {
            Ok(m) => total += u64::from(m),
            Err(_) => bad += 1,
        }
    }
    format!("共 {total} 分钟，无效 {bad} 行")
}

fn main() {
    let path = env::args()
        .nth(1)
        .unwrap_or_else(|| String::from("data/week.txt"));
    match fs::read_to_string(&path) {
        Ok(text) => println!("{}", report(&text)),
        Err(e) => {
            eprintln!("无法读取 {path}：{e}");
            std::process::exit(1);
        }
    }
}
