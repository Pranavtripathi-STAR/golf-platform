export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className="text-4xl font-bold">Golf Charity Platform</h1>
      <p className="mt-4 text-lg">Win prizes. Track scores. Support charity.</p>

      <div className="mt-6 flex gap-4">
        <a href="/signup" className="px-4 py-2 bg-blue-500 text-white rounded">
          Signup
        </a>
        <a href="/login" className="px-4 py-2 bg-green-500 text-white rounded">
          Login
        </a>
      </div>
    </div>
  );
}