import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WellnessPlanSection } from "@/components/wellness-plan-section"
import { getAuthenticatedUserIdFromSessionToken, SESSION_COOKIE_NAME } from "@/lib/auth/session"

export default async function WellnessPlanPage() {
  const cookieStore = await cookies()
  const sessionToken = cookieStore.get(SESSION_COOKIE_NAME)?.value
  const userId = await getAuthenticatedUserIdFromSessionToken(sessionToken)

  if (!userId) {
    redirect("/auth/login?returnTo=/wellness-plan")
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <WellnessPlanSection />
      </main>
      <Footer />
    </div>
  )
}