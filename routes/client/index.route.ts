
import { Express } from 'express';

import { tourRoutes } from './tuor.route';

const clientRoutes = (app: Express): void => {
    
    app.use("/tuors", tourRoutes)

};

export default clientRoutes;
