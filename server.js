import { createServer } from "http";

const server = createServer((req, res) => {
  switch (req.url) {
    case "/":
      res.write("node.js");
      break;
    case "/courses":
      res.write("Frontend + Backend");
      break;
    default:
      res.write("404 not found");
  }
  res.end();
});

server.listen(3003);
