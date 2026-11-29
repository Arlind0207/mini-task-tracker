const express = require('express');
const cors = require('cors');



const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let tasks = [
  { id: 1, title: 'Studiare Express e Node.js', completed: true },
  { id: 2, title: 'Creare il frontend del task tracker', completed: false }
];



app.get('/', (req, res) => {
  res.send('Il server del Mini Task Tracker è attivo!');
});


app.get('/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/tasks', (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'Il titolo del task è obbligatorio' });
  }

  const nuovoTask = {
    id: Date.now(), 
    title: title,
    completed: false
  };

  tasks.push(nuovoTask);

  res.status(201).json(nuovoTask);
});




app.listen(PORT, () => {
  console.log(`Server avviato su http://localhost:${PORT}`);
});