import type { UpiGuide } from "@/components/upi-payments/types"
import { ArrowRightLeft, CreditCard, QrCode, ReceiptText, ShieldCheck, Smartphone } from "lucide-react"
import { UPI_APPS } from "@/components/upi-payments/data/upi-apps"

export const UPI_GUIDES: UpiGuide[] = [
  {
    title: "Install and Register",
    description: "Set up a UPI app using your bank-linked mobile number.",
    icon: Smartphone,
    apps: UPI_APPS,
    steps: [
      {
        text: "Install a trusted app like Google Pay, PhonePe, or Paytm",
        videoUrl: "https://www.youtube.com/results?search_query=how+to+install+upi+app+india",
        thumbnailUrl: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=400&h=220&fit=crop",
      },
      {
        text: "Use SIM that is linked with your bank account",
        videoUrl: "https://www.youtube.com/results?search_query=upi+register+with+mobile+number",
        thumbnailUrl: "https://images.unsplash.com/photo-1529074963764-98f45c47344b?w=400&h=220&fit=crop",
      },
      {
        text: "Verify phone number automatically",
        videoUrl: "https://www.youtube.com/results?search_query=upi+mobile+verification+step",
        thumbnailUrl: "https://images.unsplash.com/photo-1526378800651-c32d170fe6f8?w=400&h=220&fit=crop",
      },
      {
        text: "Select your bank from the list",
        videoUrl: "https://www.youtube.com/results?search_query=select+bank+in+upi+app",
        thumbnailUrl: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=400&h=220&fit=crop",
      },
    ],
  },
  {
    title: "Create UPI PIN",
    description: "Your UPI PIN is your secret payment password.",
    icon: CreditCard,
    steps: [
      {
        text: "Enter last 6 digits of debit card",
        videoUrl: "https://www.youtube.com/results?search_query=create+upi+pin+debit+card",
        thumbnailUrl: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=400&h=220&fit=crop",
      },
      {
        text: "Enter card expiry date",
        videoUrl: "https://www.youtube.com/results?search_query=upi+pin+setup+card+expiry",
        thumbnailUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=220&fit=crop",
      },
      {
        text: "Set a 4 or 6 digit UPI PIN",
        videoUrl: "https://www.youtube.com/results?search_query=how+to+set+upi+pin+securely",
        thumbnailUrl: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=220&fit=crop",
      },
      {
        text: "Never share UPI PIN with anyone",
        videoUrl: "https://www.youtube.com/results?search_query=upi+pin+safety+tips",
        thumbnailUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=220&fit=crop",
      },
    ],
  },
  {
    title: "Pay by QR Code",
    description: "Scan and pay at shops in seconds.",
    icon: QrCode,
    steps: [
      {
        text: "Tap Scan in UPI app",
        videoUrl: "https://www.youtube.com/results?search_query=upi+scan+and+pay+tutorial",
        thumbnailUrl: "https://images.unsplash.com/photo-1611174743420-3d7df880ce32?w=400&h=220&fit=crop",
      },
      {
        text: "Scan shop QR code",
        videoUrl: "https://www.youtube.com/results?search_query=how+to+scan+qr+code+payment",
        thumbnailUrl: "https://images.unsplash.com/photo-1639754390580-2e7437267698?w=400&h=220&fit=crop",
      },
      {
        text: "Check receiver name before paying",
        videoUrl: "https://www.youtube.com/results?search_query=verify+upi+receiver+name+before+payment",
        thumbnailUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&h=220&fit=crop",
      },
      {
        text: "Enter amount and UPI PIN",
        videoUrl: "https://www.youtube.com/results?search_query=upi+payment+final+step+pin",
        thumbnailUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=220&fit=crop",
      },
    ],
  },
  {
    title: "Send Money to Family",
    description: "Transfer money directly to bank account or UPI ID.",
    icon: ArrowRightLeft,
    steps: [
      {
        text: "Tap Pay or Send",
        videoUrl: "https://www.youtube.com/results?search_query=send+money+using+upi+step+by+step",
        thumbnailUrl: "https://images.unsplash.com/photo-1563013544-4d396ad4f53a?w=400&h=220&fit=crop",
      },
      {
        text: "Choose contact, UPI ID, or bank account",
        videoUrl: "https://www.youtube.com/results?search_query=send+money+to+upi+id+or+bank+account",
        thumbnailUrl: "https://images.unsplash.com/photo-1554224154-22dec7ec8818?w=400&h=220&fit=crop",
      },
      {
        text: "Enter amount carefully",
        videoUrl: "https://www.youtube.com/results?search_query=upi+amount+entry+tips",
        thumbnailUrl: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&h=220&fit=crop",
      },
      {
        text: "Confirm name and then enter UPI PIN",
        videoUrl: "https://www.youtube.com/results?search_query=confirm+upi+receiver+then+pay",
        thumbnailUrl: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&h=220&fit=crop",
      },
    ],
  },
  {
    title: "Check History and Receipts",
    description: "Track all payments and keep proof when needed.",
    icon: ReceiptText,
    steps: [
      {
        text: "Open transaction history",
        videoUrl: "https://www.youtube.com/results?search_query=upi+transaction+history+check",
        thumbnailUrl: "https://images.unsplash.com/photo-1554224155-3a589877462f?w=400&h=220&fit=crop",
      },
      {
        text: "Check status: Success or Pending",
        videoUrl: "https://www.youtube.com/results?search_query=upi+payment+success+pending+status",
        thumbnailUrl: "https://images.unsplash.com/photo-1618044619888-009e412ff12a?w=400&h=220&fit=crop",
      },
      {
        text: "Take screenshot of important payments",
        videoUrl: "https://www.youtube.com/results?search_query=save+upi+payment+receipt",
        thumbnailUrl: "https://images.unsplash.com/photo-1616627452154-95f0a1f9a6d5?w=400&h=220&fit=crop",
      },
      {
        text: "Share receipt only with trusted person",
        videoUrl: "https://www.youtube.com/results?search_query=upi+receipt+sharing+safety",
        thumbnailUrl: "https://images.unsplash.com/photo-1529078155058-5d716f45d604?w=400&h=220&fit=crop",
      },
    ],
  },
  {
    title: "Avoid UPI Scams",
    description: "Most scams happen through urgency and fake links.",
    icon: ShieldCheck,
    steps: [
      {
        text: "Never enter UPI PIN to receive money",
        videoUrl: "https://www.youtube.com/results?search_query=upi+scam+never+enter+pin+to+receive+money",
        thumbnailUrl: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=400&h=220&fit=crop",
      },
      {
        text: "Do not accept unknown collect requests",
        videoUrl: "https://www.youtube.com/results?search_query=upi+collect+request+fraud+awareness",
        thumbnailUrl: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=400&h=220&fit=crop",
      },
      {
        text: "Avoid remote access apps for banking help",
        videoUrl: "https://www.youtube.com/results?search_query=remote+access+app+banking+scam",
        thumbnailUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=220&fit=crop",
      },
      {
        text: "Call bank helpline if money is debited wrongly",
        videoUrl: "https://www.youtube.com/results?search_query=report+upi+fraud+bank+helpline",
        thumbnailUrl: "https://images.unsplash.com/photo-1580894908361-967195033215?w=400&h=220&fit=crop",
      },
    ],
  },
]
