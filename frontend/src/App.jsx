import { useState, useEffect } from 'react';

function App() {
  // 2. Stati per la lista dei task e per il testo del nuovo task
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState('');

  // 3. Carica i task dal backend appena la pagina si apre
  useEffect(() => {
    fetch('http://localhost:3000/tasks')
      .then((res) => res.json())
      .then((data) => {
        setTasks(data); 
      })
      .catch((err) => console.error('Errore nel caricamento:', err));
  }, []); 

  // 4. Funzione chiamata quando si invia il form per aggiungere un task
  const handleAddTask = (e) => {
    e.preventDefault(); 

    // Se l'input è vuoto (o ha solo spazi), non fare nulla
    if (!newTitle.trim()) return;

    fetch('http://localhost:3000/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title: newTitle }),
    })
      .then((res) => res.json())
      .then((createdTask) => {
        setTasks([...tasks, createdTask]);
        setNewTitle('');
      })
      .catch((err) => console.error('Errore nella creazione:', err));
  };

  
  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Mini Task Tracker</h1>

      <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Scrivi un nuovo task..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          style={{ flex: 1, padding: '8px' }}
        />
        <button type="submit" style={{ padding: '8px 16px' }}>
          Aggiungi
        </button>
      </form>

      <ul>
        {tasks.map((task) => (
          <li key={task.id} style={{ marginBottom: '8px' }}>
            {task.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
