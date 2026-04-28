const getStatusColor = (status) => {
  switch (status) {
    case 'waiting':
      return 'text-yellow-500';
    case 'serving':
      return 'text-green-500';
    case 'completed':
      return 'text-gray-400 line-through';
    default:
      return 'text-gray-800';
  }
};

function DisplayComponent({ queue, onUpdate, onRemove }) {
  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">Customer Queue List</h2>
      {queue.length === 0 ? (
        <p className="text-gray-500">No Customer Data</p>
      ) : (
        <div className="space-y-4">
          {queue.map((customer) => (
            <div
              key={customer.id}
              className="flex justify-between items-center p-4 bg-gray-50 rounded-lg shadow-sm"
            >
              <div>
                <h3 className="font-medium text-lg">{customer.name}</h3>
                <p className="text-gray-600">{customer.service}</p>
                <span
                  className={`${getStatusColor(customer.status)} font-semibold`}
                >
                  {customer.status}
                </span>
              </div>
              <div className="flex gap-2">
                {customer.status === 'waiting' && (
                  <button
                    onClick={() => onUpdate(customer.id, 'serving')}
                    className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                  >
                    Serve
                  </button>
                )}
                {customer.status === 'serving' && (
                  <button
                    onClick={() => onUpdate(customer.id, 'completed')}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                  >
                    Completed
                  </button>
                )}
                <button
                  onClick={() => onRemove(customer.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DisplayComponent;
