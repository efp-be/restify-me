import http from 'http';

import { config } from './config/index.config.js';
import { router } from './services/router.service.js';

const server = http.createServer(router);

server.listen(config.port, () => {
  console.log(`Server is running on port ${config.port}`);
});
