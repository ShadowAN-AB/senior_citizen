import { Header } from "@/components/header"
import { FamilyConnectSection } from "@/components/family-connect-section"
import { Footer } from "@/components/footer"
import { GeminiChatbot } from "@/components/gemini-chatbot"

export const metadata = {
  title: "Get Help – DigiSaathi",
  description: "Connect with your family for digital assistance whenever you need help.",
}

export default function GetHelpPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <FamilyConnectSection />
      </main>
      <Footer />
      <GeminiChatbot />
    </div>
  )
}
