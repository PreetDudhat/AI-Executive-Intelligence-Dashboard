export default function LoginPage() {

  return (

    <main className="min-h-screen flex items-center justify-center">

      <div className="bg-white p-10 rounded-2xl shadow w-[400px]">

        <h1 className="text-3xl font-bold mb-6">
          Executive Login
        </h1>

        <form className="space-y-4">

          <input
            className="w-full border p-3 rounded-lg"
            placeholder="Email"
          />

          <input
            className="w-full border p-3 rounded-lg"
            type="password"
            placeholder="Password"
          />

          <button
            className="w-full bg-black text-white p-3 rounded-lg"
          >
            Login
          </button>

        </form>

      </div>

    </main>
  )
}