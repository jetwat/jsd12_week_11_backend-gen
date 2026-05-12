const http = require("http");

const port = 3030;

const menu = [
    {
        name: "ข้าวผัด",
        price: 50,
        id: 1,
    },
    {
        name: "ผัดกระเพรา",
        price: 60,
        id: 2,
    },
    {
        name: "ส้มตำ",
        price: 40,
        id: 3,
    },
    {
        name: "เสต็ก",
        price: 120,
        id: 4,
    },
    {
        name: "ตำหลวงพระบางแซลมอน",
        price: 320,
        id: 5,
    },
    {
        name: "โอโทโร่",
        price: 500,
        id: 6,
    },
    {
        name: "แกงกะหรี่หมูทอด",
        price: 80,
        id: 7,
    },
];

const server = http.createServer((req, res) => {
    
  console.log("a-3", req.url);
  console.log("a-2", req.method);
  console.log("a-1", req.headers);

  if (req.method === 'GET') {
    // console.log("a", req.method);
    if (req.url === "/") {
        const head1 = res.writeHead(200, {"content-type": "text/plain; charset=utf-8"});
        // console.log("b+1", head1);
        res.end("สวัสดีครับยินดีต้อนรับสู่ร้าน Generation");
    }
    if (req.url === '/menus') {
        res.writeHead(200, {"content-type": "application/json"});
        res.end(JSON.stringify(menu));
    }
    if (req.url === '/randomMenu') {
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        const randomNumber = Math.round(Math.random()*menu.length);
        res.end(JSON.stringify(menu[randomNumber]));
    }
}
});

server.listen(port, () => {
  console.log(`server is running port ${port} 🌍`);
});


// // test
// Server.listen()
// Server.method()
// console.log()
// console.log(http);