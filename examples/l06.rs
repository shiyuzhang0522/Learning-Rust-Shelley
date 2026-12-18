fn minutes(rounds: i32) -> i32 {
    rounds * 25
}

fn main() {
    let time = minutes(2);
    println!("{time}");
}
