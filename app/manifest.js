export default function manifest() {
  return {
    short_name: "NimAcademy",
    name: "Nim Academy - Student Portal",
    description: "NIM Academy student learning app — access courses, track progress, and earn certificates on your mobile device.",
    icons: [
      {
        src: "/nim-academy.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any maskable"
      },
      {
        src: "/nim-academy.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any maskable"
      }
    ],
    start_url: "/login",
    scope: "/",
    display: "standalone",
    theme_color: "#0b1220",
    background_color: "#0b1220",
    orientation: "portrait",
    categories: ["education", "productivity"],
    shortcuts: [
      {
        name: "My Courses",
        url: "/dashboard",
        description: "View your enrolled courses"
      },
      {
        name: "Login",
        url: "/login",
        description: "Sign in to your account"
      }
    ]
  }
}
