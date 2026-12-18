fn read(text: &str) -> Result<u32, String> {
    let n = text
        .trim()
        .parse::<u32>()
        .map_err(|_| String::from("请输入非负整数"))?;
    Ok(n)
}

fn main() {
    match read(" 25 ") {
        Ok(n) => println!("{n} 分钟"),
        Err(msg) => println!("出错了：{msg}"),
    }
}
