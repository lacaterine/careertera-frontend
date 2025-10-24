// src/features/auth/components/LoginForm.tsx
import { useLogin } from "@/features/auth/hooks/useLogin";

export default function LoginForm() {
  const {
    email,
    password,
    remember,
    loading,
    setEmail,
    setPassword,
    setRemember,
    handleSubmit,
  } = useLogin();

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto mt-20 p-6 bg-white shadow-lg rounded-xl space-y-4"
      aria-label="Login form"
    >
      <h2 className="text-2xl font-semibold text-center text-gray-800">
        Sign In
      </h2>

      <label className="block">
        <span className="sr-only">Email address</span>
        <input
          type="email"
          placeholder="Email address"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoFocus
        />
      </label>

      <label className="block">
        <span className="sr-only">Password</span>
        <input
          type="password"
          placeholder="Password"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </label>

      <div className="flex items-center">
        <input
          type="checkbox"
          id="rememberMe"
          checked={remember}
          onChange={(e) => setRemember(e.target.checked)}
          className="w-4 h-4"
        />
        <label htmlFor="rememberMe" className="ml-2 text-sm text-gray-700">
          Remember me
        </label>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
      >
        {loading ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}
