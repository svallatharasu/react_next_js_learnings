import QueueForm from './QueueForm.jsx';
import DisplayComponent from './DisplayComponent.jsx';
import { useState } from 'react';
import "./App.css"

function App() {
  const [queue, setQueue] = useState([]);

  const addToQueue = (customer) => {
    setQueue([...queue, { id: Date.now(), ...customer, status: 'waiting' }]);
  };

  const updateStatus = (id, newStatus) => {
    setQueue(queue.map((c) => (c.id === id ? { ...c, status: newStatus } : c)));
  };

  const removeFromQueue = (id) => {
    setQueue(queue.filter((c) => c.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <header className="bg-blue-600 text-white rounded-lg p-6 mb-6 text-center">
        <h1 className="text-3xl font-bold">Queue Management System</h1>
        <p className="mt-2">Manage your customers efficiently</p>
      </header>

      <main className="grid md:grid-cols-2 gap-6">
        <QueueForm onAdd={addToQueue} />
        <DisplayComponent
          queue={queue}
          onUpdate={updateStatus}
          onRemove={removeFromQueue}
        />
      </main>
    </div>
  );
}

export default App;
