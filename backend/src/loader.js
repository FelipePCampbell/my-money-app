import server from "./config/server.js";
import "./config/database.js";
import routes from "./config/routes.js";

import errorHandler from "./api/common/errorHandler.js";

routes(server);

server.use(errorHandler);

console.log("LOADER ATIVO!!!");

const port = 3000;

server.listen(port, () => {
  console.log(`BACKEND is running on port ${port}`);
});
