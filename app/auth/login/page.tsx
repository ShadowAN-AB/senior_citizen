import { LoginForm } from "@/components/family-connect/components/login-form"

interface LoginPageProps {
  searchParams?: Promise<{ returnTo?: string }>
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const resolvedSearchParams = await searchParams
  const returnTo = resolvedSearchParams?.returnTo || "/get-help"

  return (
    <main className="flex min-h-screen items-center justify-center bg-secondary px-4 py-10">
      <LoginForm returnTo={returnTo} />
    </main>
  )
}
