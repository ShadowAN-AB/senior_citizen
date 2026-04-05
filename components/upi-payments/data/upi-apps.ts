import type { UpiAppLink } from "@/components/upi-payments/types"

export const UPI_APPS: UpiAppLink[] = [
  {
    name: "Google Pay",
    symbol: "G",
    websiteUrl: "https://pay.google.com/intl/en_in/about/",
    installUrl: "https://play.google.com/store/apps/details?id=com.google.android.apps.nbu.paisa.user",
  },
  {
    name: "PhonePe",
    symbol: "P",
    websiteUrl: "https://www.phonepe.com/",
    installUrl: "https://play.google.com/store/apps/details?id=com.phonepe.app",
  },
  {
    name: "Paytm",
    symbol: "PT",
    websiteUrl: "https://paytm.com/",
    installUrl: "https://play.google.com/store/apps/details?id=net.one97.paytm",
  },
]
