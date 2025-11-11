require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
const authRoutes = require('../routes/auth');
const meRoute = require('./routes/me');

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes(prisma));
app.use('/me', meRoute(prisma));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
