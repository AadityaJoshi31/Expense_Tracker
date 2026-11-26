import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";

export default function Home() {
  const { user, logout } = useAuth();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-semibold">Logged in as {user?.name}</h1>
      <p className="text-muted">{user?.email}</p>
      <div className="w-40">
        <Button variant="primary" onClick={logout}>Log out</Button>
      </div>
    </div>
  );
}