fn show(s: &str) {
    println!("读到：{s}");
}

fn main() {
    let note = String::from("学 Rust");
    show(&note);
    println!("原文：{note}");
}
