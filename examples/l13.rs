fn main() {
    let days = vec![10, 20, 0, 30];
    let passed = days.iter().copied().filter(|m| *m >= 20);
    let result = passed.count();
    println!("{result:?}");
}
