import LoginForm from "../../components/login-form";
import { heading } from "../../components/styles";

export default async function LoginPage({ searchParams }) {
  const { error } = await searchParams;
  const notice = error === "not-admin" ? "This account is not an admin." : null;

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-sm bg-stone-800 border border-stone-700 p-8 space-y-6">
        <h1 className={heading}>Admin sign in</h1>
        <LoginForm notice={notice} />
      </div>
    </main>
  );
}