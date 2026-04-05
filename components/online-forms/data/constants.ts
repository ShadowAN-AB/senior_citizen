import type { OnlineFormsGuide } from "@/components/online-forms/types"
import { CalendarCheck2, FileText, SearchCheck, ShieldCheck, UserCheck } from "lucide-react"

export const ONLINE_FORMS_GUIDES: OnlineFormsGuide[] = [
  {
    title: "Before You Start",
    description: "Keep your details ready so filling forms becomes smooth and stress-free.",
    icon: UserCheck,
    steps: [
      {
        text: "Keep Aadhaar card and mobile number nearby",
        videoUrl: "https://www.youtube.com/results?search_query=documents+needed+before+online+form+india",
        thumbnailUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=220&fit=crop",
      },
      {
        text: "Use your own phone number for OTP messages",
        videoUrl: "https://www.youtube.com/results?search_query=otp+verification+for+online+forms",
        thumbnailUrl: "https://images.unsplash.com/photo-1516321165247-4aa89a48be28?w=400&h=220&fit=crop",
      },
      {
        text: "Keep spelling of name exactly as documents",
        videoUrl: "https://www.youtube.com/results?search_query=avoid+name+mismatch+in+online+forms",
        thumbnailUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=220&fit=crop",
      },
      {
        text: "Use a good internet connection",
        videoUrl: "https://www.youtube.com/results?search_query=stable+internet+while+filling+online+forms",
        thumbnailUrl: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&h=220&fit=crop",
      },
    ],
  },
  {
    title: "Open the Correct Website",
    description: "Always use official websites to avoid fraud and fake forms.",
    icon: SearchCheck,
    steps: [
      {
        text: "Type the website address carefully",
        videoUrl: "https://www.youtube.com/results?search_query=how+to+open+official+government+website",
        thumbnailUrl: "https://images.unsplash.com/photo-1551808525-51a94da548ce?w=400&h=220&fit=crop",
      },
      {
        text: "Check for 'https' and lock symbol",
        videoUrl: "https://www.youtube.com/results?search_query=https+lock+symbol+website+safety",
        thumbnailUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&h=220&fit=crop",
      },
      {
        text: "Do not click unknown links from messages",
        videoUrl: "https://www.youtube.com/results?search_query=avoid+phishing+links+sms+india",
        thumbnailUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=220&fit=crop",
      },
      {
        text: "If unsure, ask family to verify URL",
        videoUrl: "https://www.youtube.com/results?search_query=verify+website+url+before+filling+form",
        thumbnailUrl: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=400&h=220&fit=crop",
      },
    ],
  },
  {
    title: "Fill and Submit the Form",
    description: "Complete each section slowly and review once before final submit.",
    icon: FileText,
    steps: [
      {
        text: "Enter name, date of birth, and address carefully",
        videoUrl: "https://www.youtube.com/results?search_query=how+to+fill+online+application+form+correctly",
        thumbnailUrl: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&h=220&fit=crop",
      },
      {
        text: "Upload required documents if asked",
        videoUrl: "https://www.youtube.com/results?search_query=upload+documents+in+online+form",
        thumbnailUrl: "https://images.unsplash.com/photo-1554224154-22dec7ec8818?w=400&h=220&fit=crop",
      },
      {
        text: "Check all fields one more time",
        videoUrl: "https://www.youtube.com/results?search_query=online+form+final+review+before+submit",
        thumbnailUrl: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=220&fit=crop",
      },
      {
        text: "Tap Submit only after final review",
        videoUrl: "https://www.youtube.com/results?search_query=submit+online+form+correctly",
        thumbnailUrl: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=400&h=220&fit=crop",
      },
    ],
  },
  {
    title: "Book or Track Appointments",
    description: "Use application/reference number to check status later.",
    icon: CalendarCheck2,
    steps: [
      {
        text: "Save screenshot of confirmation page",
        videoUrl: "https://www.youtube.com/results?search_query=save+confirmation+page+screenshot",
        thumbnailUrl: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=400&h=220&fit=crop",
      },
      {
        text: "Note application number in a notebook",
        videoUrl: "https://www.youtube.com/results?search_query=track+application+number+online+form",
        thumbnailUrl: "https://images.unsplash.com/photo-1503676382389-4809596d5290?w=400&h=220&fit=crop",
      },
      {
        text: "Track status from official portal",
        videoUrl: "https://www.youtube.com/results?search_query=check+application+status+online+india",
        thumbnailUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=220&fit=crop",
      },
      {
        text: "Keep SMS and email confirmations",
        videoUrl: "https://www.youtube.com/results?search_query=save+sms+email+confirmation+for+application",
        thumbnailUrl: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=400&h=220&fit=crop",
      },
    ],
  },
  {
    title: "Stay Safe While Filling Forms",
    description: "Protect your personal details and OTP at all times.",
    icon: ShieldCheck,
    steps: [
      {
        text: "Never share OTP with anyone",
        videoUrl: "https://www.youtube.com/results?search_query=otp+fraud+awareness+india",
        thumbnailUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=220&fit=crop",
      },
      {
        text: "Avoid cyber cafe for sensitive forms",
        videoUrl: "https://www.youtube.com/results?search_query=cyber+cafe+security+risks+online+forms",
        thumbnailUrl: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=220&fit=crop",
      },
      {
        text: "Log out after submitting",
        videoUrl: "https://www.youtube.com/results?search_query=log+out+after+using+government+website",
        thumbnailUrl: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=400&h=220&fit=crop",
      },
      {
        text: "Report suspicious calls asking for payment",
        videoUrl: "https://www.youtube.com/results?search_query=report+online+payment+fraud+india",
        thumbnailUrl: "https://images.unsplash.com/photo-1580894908361-967195033215?w=400&h=220&fit=crop",
      },
    ],
  },
]
