const http = require("http");

const MODEL_NAME = "Trivio-OC v1.0";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(`
    <html>
      <head>
        <title>Trivio Agent</title>
      </head>
      <body style="font-family: Arial; text-align: center; margin-top: 100px;">
        <h1>🚀 Trivio Agent Running</h1>
        <p>EC2 + Docker + Reverse Proxy Setup Working</p>
        <p><strong>Model:</strong> ${MODEL_NAME}</p>
      </body>
    </html>
  `);
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
