import type { VideoCallingGuide } from "@/components/video-calling/types"
import { Camera, ShieldCheck, Smartphone, Video, Volume2, Wifi } from "lucide-react"

export const VIDEO_CALLING_GUIDES: VideoCallingGuide[] = [
  {
    title: "Set Up Your Phone",
    description: "Prepare your phone once so future calls are easy.",
    icon: Smartphone,
    steps: [
      {
        text: "Charge phone above 30%",
        videoUrl: "https://www.youtube.com/results?search_query=prepare+phone+before+video+call",
        thumbnailUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=220&fit=crop",
      },
      {
        text: "Connect to stable Wi-Fi or mobile data",
        videoUrl: "https://www.youtube.com/results?search_query=stable+internet+for+video+call",
        thumbnailUrl: "https://images.unsplash.com/photo-1520869562399-e772f042f422?w=400&h=220&fit=crop",
      },
      {
        text: "Keep camera lens clean",
        videoUrl: "https://www.youtube.com/results?search_query=clean+phone+camera+for+video+calls",
        thumbnailUrl: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=220&fit=crop",
      },
      {
        text: "Increase screen brightness if needed",
        videoUrl: "https://www.youtube.com/results?search_query=best+screen+brightness+for+video+call",
        thumbnailUrl: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=220&fit=crop",
      },
    ],
  },
  {
    title: "Start a Video Call",
    description: "Call family on WhatsApp, Meet, or Zoom in simple steps.",
    icon: Video,
    steps: [
      {
        text: "Open the app and select contact",
        videoUrl: "https://www.youtube.com/results?search_query=start+video+call+on+whatsapp",
        thumbnailUrl: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=400&h=220&fit=crop",
      },
      {
        text: "Tap video call button",
        videoUrl: "https://www.youtube.com/results?search_query=where+is+video+call+button+whatsapp",
        thumbnailUrl: "https://images.unsplash.com/photo-1611605698335-8b1569810432?w=400&h=220&fit=crop",
      },
      {
        text: "Wait until the person answers",
        videoUrl: "https://www.youtube.com/results?search_query=video+call+connection+basics",
        thumbnailUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=220&fit=crop",
      },
      {
        text: "Hold phone steady at eye level",
        videoUrl: "https://www.youtube.com/results?search_query=video+call+camera+position+tips",
        thumbnailUrl: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=220&fit=crop",
      },
    ],
  },
  {
    title: "Fix Camera and Microphone",
    description: "If they cannot see or hear you, these checks help quickly.",
    icon: Camera,
    steps: [
      {
        text: "Allow camera and microphone permission",
        videoUrl: "https://www.youtube.com/results?search_query=allow+camera+microphone+permission+android",
        thumbnailUrl: "https://images.unsplash.com/photo-1516382799247-87df95d790b7?w=400&h=220&fit=crop",
      },
      {
        text: "Check if camera is blocked by finger or cover",
        videoUrl: "https://www.youtube.com/results?search_query=fix+black+camera+screen+video+call",
        thumbnailUrl: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=400&h=220&fit=crop",
      },
      {
        text: "Switch front/back camera if needed",
        videoUrl: "https://www.youtube.com/results?search_query=switch+camera+during+video+call",
        thumbnailUrl: "https://images.unsplash.com/photo-1505238680356-667803448bb6?w=400&h=220&fit=crop",
      },
      {
        text: "Close and reopen app if video freezes",
        videoUrl: "https://www.youtube.com/results?search_query=video+call+freezing+fix",
        thumbnailUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=220&fit=crop",
      },
    ],
  },
  {
    title: "Improve Audio Quality",
    description: "Clear voice makes conversations more enjoyable.",
    icon: Volume2,
    steps: [
      {
        text: "Speak close to the phone",
        videoUrl: "https://www.youtube.com/results?search_query=improve+audio+quality+video+call",
        thumbnailUrl: "https://images.unsplash.com/photo-1588702547919-26089e690ecc?w=400&h=220&fit=crop",
      },
      {
        text: "Move away from TV or noisy places",
        videoUrl: "https://www.youtube.com/results?search_query=reduce+background+noise+video+call",
        thumbnailUrl: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=400&h=220&fit=crop",
      },
      {
        text: "Use earphones if echo happens",
        videoUrl: "https://www.youtube.com/results?search_query=fix+echo+during+video+call",
        thumbnailUrl: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=220&fit=crop",
      },
      {
        text: "Increase call volume using side buttons",
        videoUrl: "https://www.youtube.com/results?search_query=increase+video+call+volume+android",
        thumbnailUrl: "https://images.unsplash.com/photo-1516117172878-fd2c41f4a759?w=400&h=220&fit=crop",
      },
    ],
  },
  {
    title: "Handle Weak Network",
    description: "Do this when call breaks or video gets stuck.",
    icon: Wifi,
    steps: [
      {
        text: "Move near a window or router",
        videoUrl: "https://www.youtube.com/results?search_query=improve+wifi+signal+for+video+call",
        thumbnailUrl: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&h=220&fit=crop",
      },
      {
        text: "Turn airplane mode on/off once",
        videoUrl: "https://www.youtube.com/results?search_query=reset+network+airplane+mode+android",
        thumbnailUrl: "https://images.unsplash.com/photo-1551808525-51a94da548ce?w=400&h=220&fit=crop",
      },
      {
        text: "Switch from video to voice call briefly",
        videoUrl: "https://www.youtube.com/results?search_query=switch+video+to+voice+call+whatsapp",
        thumbnailUrl: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=400&h=220&fit=crop",
      },
      {
        text: "Call again after 1 minute",
        videoUrl: "https://www.youtube.com/results?search_query=retry+video+call+network+issue",
        thumbnailUrl: "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?w=400&h=220&fit=crop",
      },
    ],
  },
  {
    title: "Stay Safe During Calls",
    description: "Avoid unknown callers and suspicious requests.",
    icon: ShieldCheck,
    steps: [
      {
        text: "Accept calls only from known contacts",
        videoUrl: "https://www.youtube.com/results?search_query=safe+video+calling+tips+for+seniors",
        thumbnailUrl: "https://images.unsplash.com/photo-1529078155058-5d716f45d604?w=400&h=220&fit=crop",
      },
      {
        text: "Never share OTP or bank details on calls",
        videoUrl: "https://www.youtube.com/results?search_query=otp+scam+awareness+video+calls",
        thumbnailUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&h=220&fit=crop",
      },
      {
        text: "Leave the call if person pressures you",
        videoUrl: "https://www.youtube.com/results?search_query=how+to+identify+fraud+calls",
        thumbnailUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=220&fit=crop",
      },
      {
        text: "Block and report suspicious numbers",
        videoUrl: "https://www.youtube.com/results?search_query=block+and+report+spam+calls+android",
        thumbnailUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=220&fit=crop",
      },
    ],
  },
]
