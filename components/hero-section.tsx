import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/breathtaking-mountain-landscape-with-crystal-clear.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 text-balance">
          Explore the World, <span className="text-accent">One Adventure</span> at a Time
        </h1>

        <p className="text-lg sm:text-xl lg:text-2xl mb-8 text-white/90 max-w-2xl mx-auto text-pretty">
          Discover breathtaking destinations, create unforgettable memories, and embark on the journey of a lifetime
          with our curated travel experiences.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-4">
            Start Your Journey
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="border-white text-white hover:bg-white hover:text-black text-lg px-8 py-4 bg-transparent"
          >
            <Play className="mr-2 h-5 w-5" />
            Watch Video
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-white/20">
          <div>
            <div className="text-3xl sm:text-4xl font-bold text-accent">150+</div>
            <div className="text-white/80 mt-1">Destinations</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-bold text-accent">50K+</div>
            <div className="text-white/80 mt-1">Happy Travelers</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-bold text-accent">4.9</div>
            <div className="text-white/80 mt-1">Rating</div>
          </div>
        </div>
      </div>
    </section>
  )
}
