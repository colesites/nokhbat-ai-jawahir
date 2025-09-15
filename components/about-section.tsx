import { Card, CardContent } from "@/components/ui/card"
import { Globe, Users, Award, Heart } from "lucide-react"

const features = [
  {
    icon: Globe,
    title: "Global Reach",
    description: "Access to 150+ destinations across 6 continents with local expertise and authentic experiences.",
  },
  {
    icon: Users,
    title: "Expert Guides",
    description:
      "Professional local guides who know the hidden gems and can share the true culture of each destination.",
  },
  {
    icon: Award,
    title: "Award Winning",
    description: 'Recognized as the "Best Travel Company" for three consecutive years by Travel Excellence Awards.',
  },
  {
    icon: Heart,
    title: "Personalized Care",
    description: "24/7 support and customized itineraries tailored to your preferences and travel style.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-balance">
              Your Journey Starts with <span className="text-primary">Nokhbat AI-Jawahir Tourism</span>
            </h2>

            <p className="text-lg text-muted-foreground mb-8 text-pretty">
              For over a decade, we've been crafting extraordinary travel experiences that go beyond the ordinary. Our
              passion for exploration and commitment to excellence has helped over 50,000 travelers discover the world's
              most incredible destinations.
            </p>

            <p className="text-lg text-muted-foreground mb-8 text-pretty">
              We believe that travel is not just about visiting places—it's about creating connections, understanding
              cultures, and making memories that last a lifetime. Every journey with us is carefully curated to ensure
              authenticity, comfort, and adventure.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">15+</div>
                <div className="text-muted-foreground">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">98%</div>
                <div className="text-muted-foreground">Customer Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="/kyoto-japan-temple-cherry-blossoms-traditional-gar.jpg"
              alt="Happy travelers exploring with guide"
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-6 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <Award className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <div className="font-semibold">Trusted by 50K+</div>
                  <div className="text-sm text-muted-foreground">Happy Travelers</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-pretty">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
