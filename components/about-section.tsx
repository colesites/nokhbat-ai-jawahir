import { Card, CardContent } from "@/components/ui/card"
import { Globe, Users, Award, Heart } from "lucide-react"

const features = [
  {
    icon: Award,
    title: "Licensed Operator",
    description:
      "Registered with the Saudi Ministry of Hajj & Umrah and trusted by international partners for compliant services.",
  },
  {
    icon: Users,
    title: "Experienced Mutawwif Team",
    description:
      "Arabic, English, and Urdu-speaking guides ensure every pilgrim understands each rite with confidence and ease.",
  },
  {
    icon: Heart,
    title: "Pastoral Support",
    description:
      "Dedicated brothers and sisters provide compassionate assistance for medical, mobility, and family needs.",
  },
  {
    icon: Globe,
    title: "Global Pilgrim Community",
    description:
      "Tailored itineraries for groups from Africa, Asia, Europe, and the Americas with region-specific departure hubs.",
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
              Your Pilgrimage Begins with <span className="text-primary">Nokhbat AI-Jawahir</span>
            </h2>

            <p className="text-lg text-muted-foreground mb-8 text-pretty">
              For more than a decade, we have guided the ummah in fulfilling the sacred call of Hajj and Umrah. Our
              pilgrims benefit from licensed operations, seamless logistics, and a spiritual programme designed by
              scholars and experienced mutawwifs.
            </p>

            <p className="text-lg text-muted-foreground mb-8 text-pretty">
              We manage every detail - visa processing, chartered flights, premium hotels walking distance to the
              Haramain, and guided ziyarat tours - so you can focus entirely on worship. From pre-departure seminars to
              on-the-ground support, we remain by your side until you return home.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">18+</div>
                <div className="text-muted-foreground">Hajj Seasons Served</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">98%</div>
                <div className="text-muted-foreground">Pilgrim Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="/pilgrims-at-kaaba.jpg"
              alt="Pilgrims performing tawaf around the Kaaba"
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-6 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <Award className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <div className="font-semibold">Trusted by 25K+</div>
                  <div className="text-sm text-muted-foreground">Pilgrims Worldwide</div>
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


