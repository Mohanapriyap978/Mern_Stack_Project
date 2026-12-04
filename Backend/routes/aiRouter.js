const express = require('express');

const aiRouter = express.Router();

const {askOpenRouter} = require('../controllers/aiController');

aiRouter.post('/openrouter',askOpenRouter);

module.exports = aiRouter;