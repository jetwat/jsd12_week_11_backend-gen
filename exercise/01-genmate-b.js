const http = require("node:http");

const port = 3040;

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

const server = http.createServer((req, res) => {
    console.log("a+1", req);
    console.log("b+1", res);
    if (req.method === 'GET') {
        if (req.url === "/") {
            res.writeHead(200, {"content-type": "text/plain; charset=utf-8"});
            res.end("สวัสดีครับยินดีต้อนรับสู่ Genmate B");
        }
        if (req.url === '/users') {
            res.writeHead(200, {"content-type": "application/json"});
            res.end(JSON.stringify(genmateB));
        }
        if (req.url === '/randomGenmateB') {
            res.setHeader("Content-Type", "application/json; charset=utf-8");
            const randomNumber = Math.round(Math.random()*genmateB.length);
            res.end(JSON.stringify(genmateB[randomNumber]));
        }
    }
});

server.listen(port, () => {
    console.log(`server is running port ${port} 🌍`);
});

console.log(typeof server);