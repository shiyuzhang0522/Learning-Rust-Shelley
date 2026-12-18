mod goal {
    pub fn done(m: u32) -> bool {
        m >= 20
    }
}

use goal::done;

fn main() {
    println!("{}", done(20));
}

#[test]
fn at_goal() {
    assert!(done(20));
}
