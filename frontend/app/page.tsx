export default function Home() {
  return (
    <main className="min-h-screen p-8 bg-gray-100">
      <h1 className="text-4xl font-bold mb-8">
        AI Executive Dashboard
      </h1>

      <div className="grid grid-cols-4 gap-4">

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-sm text-gray-500">
            Revenue
          </h2>

          <p className="text-3xl font-bold">
            $2.4M
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-sm text-gray-500">
            Meetings Today
          </h2>

          <p className="text-3xl font-bold">
            5
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-sm text-gray-500">
            Active Users
          </h2>

          <p className="text-3xl font-bold">
            18,492
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-sm text-gray-500">
            AI Alerts
          </h2>

          <p className="text-3xl font-bold">
            3
          </p>
        </div>

      </div>
    </main>
  );
}