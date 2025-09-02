// src/App.jsx
import SearchableUserList from './components/SearchableUserList';

function App() {
  return (
    <div className="min-h-screen bg-green-100 flex flex-col items-center pt-10 px-4">
      <h1 className="text-3xl font-bold mb-6">Searchable User List</h1>
      <SearchableUserList />
    </div>
  );
}

export default App;
