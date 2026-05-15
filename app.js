const http = require("http");

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");

    const data = {
        name: "Abo Ali",
        message: "أول API شغال بـ Node.js",
        status: "success"
    };

    res.end(JSON.stringify(data));
});

server.listen(3000, () => {
    console.log("API running on http://localhost:3000");
});