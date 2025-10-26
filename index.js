//functions that create a user, generate all users, delete a user, update a user
import express from 'express';
const app = express();
const port = 3000;
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

app.use(express.json());

//create a user
app.post('/users', async (req, res) => {
  try { 
    const firstName = req.body.firstName;
    const lastName = req.body.lastName;
    const email = req.body.email;
    const user = await prisma.user.create({
      data: {
        firstName, firstName,
        lastName, lastName,
        email, email,
      },
    });
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'An error occurred' });
  }
});

//get all users
app.get('/users', async (req, res) => {
  try { 
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'An error occurred' });
  }
});

//get a user by id
app.get('/users/:id', async (req, res) => {
  try { 
    const { id } = req.params;
    const user = await prisma.user.findUnique({
      where: {
        id,
      },
    });
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'An error occurred' });
  }
});

//delete a user
app.delete('/users/:id', async (req, res) => {
  try { 
    const { id } = req.params;
    await prisma.user.delete({
      where: {
        id,
      },
    });
    res.json({ message: 'User deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'An error occurred' });
  }
});

//update a user
app.put('/users/:id', async (req, res) => {
  try { 
    const { id } = req.params;
    const { firstName, lastName, email } = req.body;
    const user = await prisma.user.update({
      where: {
        id,
      },
      data: {
        firstName,
        lastName,
        email,
      },
    });
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'An error occurred' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
