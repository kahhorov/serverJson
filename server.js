import jsonServer from "json-server";
import cors from "cors";

const server = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults();

server.use(cors());
server.use(jsonServer.bodyParser);
server.use(middlewares);
server.use("/api", router);

// PORTni 5000 qilib qo'ydik
const PORT = process.env.PORT || 5001;

server.listen(PORT, () => {
  console.log(`🚀 JSON Server is running on port ${PORT}`);
});
