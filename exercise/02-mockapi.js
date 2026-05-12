const express = require("express");
const cors = require("cors"); // added

const app = express();
app.use(cors()); // added
const port = 6767;
const genmateB = [
    {
        name: "ไวไว",
        jsd_number: '02',
        id: 2,
    },
    {
        name: "ชง",
        jsd_number: '02',
        id: 7,
    },
    {
        name: "มายด์",
        jsd_number: '08',
        id: 8,
    },
    {
        name: "อาม",
        jsd_number: '14',
        id: 14,
    },
    {
        name: "ตรี",
        jsd_number: '16',
        id: 16,
    },
    {
        name: "อ๊อด",
        jsd_number: '44',
        id: 44,
    },
];

// console.log("a+1", app);
app.get("/", (req, res) => {
    res.send("hello ggd");
});

app.get("/members", (req, res) => {
    res.send(genmateB);
});

app.listen(port, () => {
    console.log("server is running on:", port, "🌐");
})


