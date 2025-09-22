const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  if (req.body && Object.keys(req.body).length > 0) {
    console.log('Request body:', JSON.stringify(req.body, null, 2));
  }
  next();
});

// Routes
// GET /schedule - Get all schedule entries
app.get('/schedule', async (req, res) => {
  try {
    console.log('Fetching all schedule entries...');
    const entries = await prisma.scheduleEntry.findMany({
      orderBy: [
        { dayOfWeek: 'asc' },
        { startTime: 'asc' }
      ]
    });
    console.log(`Found ${entries.length} schedule entries`);
    res.json(entries);
  } catch (error) {
    console.error('Error fetching schedule entries:', error);
    res.status(500).json({ error: 'Failed to fetch schedule entries' });
  }
});

// POST /schedule - Create a new schedule entry
app.post('/schedule', async (req, res) => {
  try {
    const { title, dayOfWeek, startTime, endTime, location, description } = req.body;
    
    // Validate required fields
    if (!title || !dayOfWeek || !startTime || !endTime || !location) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const entry = await prisma.scheduleEntry.create({
      data: {
        title,
        dayOfWeek,
        startTime,
        endTime,
        location,
        description: description || null
      }
    });

    res.status(201).json(entry);
  } catch (error) {
    console.error('Error creating schedule entry:', error);
    res.status(500).json({ error: 'Failed to create schedule entry' });
  }
});

// PUT /schedule/:id - Update a schedule entry
app.put('/schedule/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, dayOfWeek, startTime, endTime, location, description } = req.body;

    // Validate required fields
    if (!title || !dayOfWeek || !startTime || !endTime || !location) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const entry = await prisma.scheduleEntry.update({
      where: { id: parseInt(id) },
      data: {
        title,
        dayOfWeek,
        startTime,
        endTime,
        location,
        description: description || null
      }
    });

    res.json(entry);
  } catch (error) {
    console.error('Error updating schedule entry:', error);
    if (error.code === 'P2025') {
      res.status(404).json({ error: 'Schedule entry not found' });
    } else {
      res.status(500).json({ error: 'Failed to update schedule entry' });
    }
  }
});

// DELETE /schedule/:id - Delete a schedule entry
app.delete('/schedule/:id', async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.scheduleEntry.delete({
      where: { id: parseInt(id) }
    });

    res.status(204).send();
  } catch (error) {
    console.error('Error deleting schedule entry:', error);
    if (error.code === 'P2025') {
      res.status(404).json({ error: 'Schedule entry not found' });
    } else {
      res.status(500).json({ error: 'Failed to delete schedule entry' });
    }
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Graceful shutdown
process.on('beforeExit', async () => {
  await prisma.$disconnect();
});
