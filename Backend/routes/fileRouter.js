const express =require('express');

const fileRouter = express.Router();

const {uploadLocal,uploadCloud} = require('../middleware/uploadMiddleware');
const {diskUpload,cloudinaryUpload} = require('../controllers/fileController');

fileRouter.post('/local',uploadLocal.single('file'),diskUpload);
fileRouter.post('/cloud',uploadCloud.single('file'),cloudinaryUpload);

module.exports = fileRouter;