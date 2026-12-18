fn main() {
    let minutes = 20;
    let msg = if minutes >= 20 {
        "达标"
    } else {
        "继续加油"
    };
    println!("{msg}");
}
