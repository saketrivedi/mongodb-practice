const mongoose = require("mongoose");
const Chat = require("./models/chat");

main()
    .then(() => {
        console.log("Connected to MongoDB");
        initDB();
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

async function initDB() {
    await Chat.deleteMany({});

    const allChats = [
        {
            from: "Neha",
            to: "Priya",
            msg: "Send me your exam sheets.",
            created_at: new Date(),
        },
        {
            from: "Rahul",
            to: "Aman",
            msg: "Let's meet tomorrow.",
            created_at: new Date(),
        },
        {
            from: "Priya",
            to: "Neha",
            msg: "Sure, I'll send them.",
            created_at: new Date(),
        },
        {
            from: "Ankit",
            to: "Riya",
            msg: "Have you completed the project?",
            created_at: new Date(),
        },
        {
            from: "Riya",
            to: "Ankit",
            msg: "Almost done.",
            created_at: new Date(),
        },
    ];

    await Chat.insertMany(allChats);

    console.log("Database initialized successfully!");
    mongoose.connection.close();
}