const express = require("express");
const cors = require('cors');
const app = express();
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ limit: '7mb', extended: false }));
app.use(cors());

app.get("/users", (req, res) => {
    const randomNames = [
        "Aarav", "Vihaan", "Ishaan", "Kabir", "Arjun", "Aditya", "Rohan",
        "Raghav", "Krishna", "Dev", "Aryan", "Shiv", "Yash", "Raj", "Kunal",
        "Ayaan", "Samar", "Tanish", "Reyansh", "Om", "Nikhil", "Ritvik",
        "Manav", "Tejas", "Varun", "Rishi", "Ansh", "Karan", "Mihir",
        "Neil", "Rajat", "Nirav", "Amit", "Harsh", "Aadi", "Shaan", "Vivaan",
        "Dhruv", "Ritesh", "Sarthak", "Parth", "Pranav", "Tanuj", "Tanay",
        "Atharv", "Laksh", "Ayush", "Ronav", "Hriday", "Jai"
    ];

    const data = Array.from({ length: 50 }, (_, i) => ({
        id: i + 1,
        name: randomNames[Math.floor(Math.random() * randomNames.length)]
    }))

    res.send(data)
})

app.post("/user", (req, res) => {
    res.send({"message": "Successfully created"})
})

app.put("/user/1", (req, res) => {
    res.send({"message": "Successfully updated"})
})

app.patch("/user/1", (req, res) => {
    res.send({"message": "Successfully updated"})
})

app.delete("/user/1", (req, res) => {
    res.send({"message": "Successfully deleted"})
})

app.listen(1000, () => console.log(`App listening PORT : 1000`));