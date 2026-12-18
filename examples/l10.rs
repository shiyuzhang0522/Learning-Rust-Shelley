struct Study {
    topic: String,
    minutes: u32,
}

impl Study {
    fn done(&self) -> bool {
        self.minutes >= 20
    }
}

fn main() {
    let day = Study {
        topic: String::from("Rust"),
        minutes: 25,
    };
    println!("{} 达标了吗？{}", day.topic, day.done());
}
