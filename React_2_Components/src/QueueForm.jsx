import { useState } from 'react';

function QueueForm({ onAdd }) {
  const [name, setName] = useState('');
  const [service, setService] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !service.trim()) return;
    onAdd({ name, service });
    setName('');
    setService('');
  };

  return (
    <div className="bg-white shadow rounded-lg p-6 h-fit sticky top-4">
      <h2 className="text-xl font-semibold mb-4">Add to Queue</h2>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          placeholder="Customer Name"
          onChange={(e) => setName(e.target.value)}
          className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Select Service</option>
          <option value="training">Training</option>
          <option value="consulting">Consulting</option>
          <option value="payment">Payment</option>
        </select>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Customer
        </button>
      </form>
    </div>
  );
}

export default QueueForm;
