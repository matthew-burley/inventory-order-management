import InventoryUploader from "./components/InventoryUploader";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="p-4 shadow bg-white">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-semibold">Inventory Dashboard</h1>
          <nav className="space-x-4">
            <a className="text-sm" href="#">Projects</a>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6">
        <InventoryUploader />
      </main>
    </div>
  );
}
