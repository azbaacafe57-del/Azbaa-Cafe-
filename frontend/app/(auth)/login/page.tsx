export default function LoginPage() {
  return (
    <div className="min-h-screen grid place-items-center p-6">
      <form className="glass max-w-md w-full p-8 space-y-4">
        <h1 className="text-2xl font-semibold">AZBAA Cafe Login</h1>
        <input className="w-full p-3 rounded bg-black/40" placeholder="Email" />
        <input className="w-full p-3 rounded bg-black/40" type="password" placeholder="Password" />
        <button className="w-full bg-red-600 hover:bg-red-500 rounded p-3">Sign in</button>
      </form>
    </div>
  );
}
