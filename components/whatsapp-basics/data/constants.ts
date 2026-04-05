import type { WhatsAppGuide } from "@/components/whatsapp-basics/types"
import {
  Download,
  Image,
  MessageCircle,
  Phone,
  Settings,
  Shield,
  Users,
  Video,
} from "lucide-react"

export const WHATSAPP_GUIDES: WhatsAppGuide[] = [
  {
    title: "Download & Install WhatsApp",
    description:
      "Open the Play Store (Android) or App Store (iPhone), search for 'WhatsApp', tap Install, then open it and verify your phone number.",
    icon: Download,
    steps: [
      {
        text: "Open Play Store or App Store",
        videoUrl: "https://www.youtube.com/results?search_query=open+play+store+app+store+on+phone",
        thumbnailUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=220&fit=crop",
      },
      {
        text: "Search 'WhatsApp Messenger'",
        videoUrl: "https://www.youtube.com/results?search_query=search+whatsapp+messenger+play+store",
        thumbnailUrl: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=400&h=220&fit=crop",
      },
      {
        text: "Tap Install and wait",
        videoUrl: "https://www.youtube.com/results?search_query=install+whatsapp+on+android",
        thumbnailUrl: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=400&h=220&fit=crop",
      },
      {
        text: "Open the app and enter your phone number",
        videoUrl: "https://www.youtube.com/results?search_query=whatsapp+phone+number+setup",
        thumbnailUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&h=220&fit=crop",
      },
      {
        text: "Enter the OTP code you receive",
        videoUrl: "https://www.youtube.com/results?search_query=verify+whatsapp+otp+code",
        thumbnailUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=220&fit=crop",
      },
    ],
  },
  {
    title: "Send a Message",
    description:
      "Tap the chat icon at the bottom, select a contact, type your message and press the send arrow.",
    icon: MessageCircle,
    steps: [
      {
        text: "Open WhatsApp",
        videoUrl: "https://www.youtube.com/results?search_query=open+whatsapp+app+tutorial",
        thumbnailUrl: "https://images.unsplash.com/photo-1551818255-e6e10975bc17?w=400&h=220&fit=crop",
      },
      {
        text: "Tap the green chat icon (bottom right)",
        videoUrl: "https://www.youtube.com/results?search_query=whatsapp+new+chat+icon+how+to+use",
        thumbnailUrl: "https://images.unsplash.com/photo-1549921296-3a6b96f4b0b5?w=400&h=220&fit=crop",
      },
      {
        text: "Select a contact from the list",
        videoUrl: "https://www.youtube.com/results?search_query=select+contact+in+whatsapp",
        thumbnailUrl: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=400&h=220&fit=crop",
      },
      {
        text: "Type your message in the text box",
        videoUrl: "https://www.youtube.com/results?search_query=type+message+in+whatsapp",
        thumbnailUrl: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=400&h=220&fit=crop",
      },
      {
        text: "Tap the green arrow to send",
        videoUrl: "https://www.youtube.com/results?search_query=send+message+in+whatsapp",
        thumbnailUrl: "https://images.unsplash.com/photo-1529078155058-5d716f45d604?w=400&h=220&fit=crop",
      },
    ],
  },
  {
    title: "Make a Voice Call",
    description: "Call anyone for free using the internet — no phone balance needed!",
    icon: Phone,
    steps: [
      {
        text: "Open a chat with the person",
        videoUrl: "https://www.youtube.com/results?search_query=open+chat+before+voice+call+whatsapp",
        thumbnailUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=220&fit=crop",
      },
      {
        text: "Tap the phone icon at the top right",
        videoUrl: "https://www.youtube.com/results?search_query=whatsapp+voice+call+button",
        thumbnailUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=220&fit=crop",
      },
      {
        text: "Wait for them to answer",
        videoUrl: "https://www.youtube.com/results?search_query=whatsapp+calling+basics+for+beginners",
        thumbnailUrl: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=400&h=220&fit=crop",
      },
      {
        text: "Tap the red button to end the call",
        videoUrl: "https://www.youtube.com/results?search_query=end+whatsapp+voice+call",
        thumbnailUrl: "https://images.unsplash.com/photo-1580894908361-967195033215?w=400&h=220&fit=crop",
      },
    ],
  },
  {
    title: "Make a Video Call",
    description: "See your family face-to-face, no matter how far they are.",
    icon: Video,
    steps: [
      {
        text: "Open a chat with the person",
        videoUrl: "https://www.youtube.com/results?search_query=open+chat+for+whatsapp+video+call",
        thumbnailUrl: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=400&h=220&fit=crop",
      },
      {
        text: "Tap the video camera icon at the top",
        videoUrl: "https://www.youtube.com/results?search_query=whatsapp+video+call+icon+location",
        thumbnailUrl: "https://images.unsplash.com/photo-1516321165247-4aa89a48be28?w=400&h=220&fit=crop",
      },
      {
        text: "Allow camera and microphone access",
        videoUrl: "https://www.youtube.com/results?search_query=allow+camera+mic+permission+whatsapp",
        thumbnailUrl: "https://images.unsplash.com/photo-1516382799247-87df95d790b7?w=400&h=220&fit=crop",
      },
      {
        text: "Talk face-to-face!",
        videoUrl: "https://www.youtube.com/results?search_query=how+to+talk+on+whatsapp+video+call",
        thumbnailUrl: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=220&fit=crop",
      },
      {
        text: "Tap the red button to end",
        videoUrl: "https://www.youtube.com/results?search_query=end+whatsapp+video+call",
        thumbnailUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=220&fit=crop",
      },
    ],
  },
  {
    title: "Share Photos & Videos",
    description:
      "Send pictures of your grandchildren, food, or anything you like to family and friends.",
    icon: Image,
    steps: [
      {
        text: "Open a chat",
        videoUrl: "https://www.youtube.com/results?search_query=open+chat+whatsapp+media+sharing",
        thumbnailUrl: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=220&fit=crop",
      },
      {
        text: "Tap the paperclip icon (📎)",
        videoUrl: "https://www.youtube.com/results?search_query=whatsapp+paperclip+attachment+icon",
        thumbnailUrl: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400&h=220&fit=crop",
      },
      {
        text: "Choose 'Gallery' to pick a photo",
        videoUrl: "https://www.youtube.com/results?search_query=share+photo+from+gallery+whatsapp",
        thumbnailUrl: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=220&fit=crop",
      },
      {
        text: "Select the photo and tap the green arrow",
        videoUrl: "https://www.youtube.com/results?search_query=send+selected+photo+on+whatsapp",
        thumbnailUrl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=220&fit=crop",
      },
      {
        text: "You can also add a caption before sending",
        videoUrl: "https://www.youtube.com/results?search_query=add+caption+before+sending+photo+whatsapp",
        thumbnailUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=220&fit=crop",
      },
    ],
  },
  {
    title: "Create a Family Group",
    description: "Make a group to chat with your entire family in one place.",
    icon: Users,
    steps: [
      {
        text: "Tap the three dots at the top right",
        videoUrl: "https://www.youtube.com/results?search_query=open+whatsapp+menu+three+dots",
        thumbnailUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&h=220&fit=crop",
      },
      {
        text: "Select 'New group'",
        videoUrl: "https://www.youtube.com/results?search_query=create+new+group+on+whatsapp",
        thumbnailUrl: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&h=220&fit=crop",
      },
      {
        text: "Add family members from contacts",
        videoUrl: "https://www.youtube.com/results?search_query=add+contacts+to+whatsapp+group",
        thumbnailUrl: "https://images.unsplash.com/photo-1473186578172-c141e6798cf4?w=400&h=220&fit=crop",
      },
      {
        text: "Give the group a name (e.g., 'Our Family')",
        videoUrl: "https://www.youtube.com/results?search_query=name+whatsapp+group",
        thumbnailUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=220&fit=crop",
      },
      {
        text: "Tap the green checkmark to create",
        videoUrl: "https://www.youtube.com/results?search_query=finish+create+whatsapp+group",
        thumbnailUrl: "https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?w=400&h=220&fit=crop",
      },
    ],
  },
  {
    title: "Change Settings & Profile",
    description: "Set your profile photo, name, and adjust text size for easier reading.",
    icon: Settings,
    steps: [
      {
        text: "Tap the three dots → Settings",
        videoUrl: "https://www.youtube.com/results?search_query=open+whatsapp+settings",
        thumbnailUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=220&fit=crop",
      },
      {
        text: "Tap your name to edit profile",
        videoUrl: "https://www.youtube.com/results?search_query=edit+whatsapp+profile+name",
        thumbnailUrl: "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?w=400&h=220&fit=crop",
      },
      {
        text: "Tap the camera icon to change your photo",
        videoUrl: "https://www.youtube.com/results?search_query=change+whatsapp+profile+photo",
        thumbnailUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=220&fit=crop",
      },
      {
        text: "Go to Chats → Font Size → Large",
        videoUrl: "https://www.youtube.com/results?search_query=whatsapp+font+size+large+setting",
        thumbnailUrl: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=220&fit=crop",
      },
      {
        text: "Turn on dark mode if it's easier on your eyes",
        videoUrl: "https://www.youtube.com/results?search_query=enable+dark+mode+in+whatsapp",
        thumbnailUrl: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=400&h=220&fit=crop",
      },
    ],
  },
  {
    title: "Stay Safe on WhatsApp",
    description: "Learn how to block strangers, avoid scams, and protect your privacy.",
    icon: Shield,
    steps: [
      {
        text: "Never share OTP codes with anyone",
        videoUrl: "https://www.youtube.com/results?search_query=whatsapp+otp+scam+awareness",
        thumbnailUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=220&fit=crop",
      },
      {
        text: "Block unknown numbers: open chat → three dots → Block",
        videoUrl: "https://www.youtube.com/results?search_query=block+unknown+number+on+whatsapp",
        thumbnailUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&h=220&fit=crop",
      },
      {
        text: "Don't click suspicious links",
        videoUrl: "https://www.youtube.com/results?search_query=avoid+fake+links+on+whatsapp",
        thumbnailUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=220&fit=crop",
      },
      {
        text: "Go to Settings → Privacy to control who sees your info",
        videoUrl: "https://www.youtube.com/results?search_query=whatsapp+privacy+settings+tutorial",
        thumbnailUrl: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=400&h=220&fit=crop",
      },
      {
        text: "Report spam messages by holding the message → Report",
        videoUrl: "https://www.youtube.com/results?search_query=report+spam+message+on+whatsapp",
        thumbnailUrl: "https://images.unsplash.com/photo-1580894908361-967195033215?w=400&h=220&fit=crop",
      },
    ],
  },
]
