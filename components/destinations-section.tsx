import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Star } from "lucide-react"

const destinations = [
  {
    id: 1,
    name: "Hajj Tamattu' Premium Package",
    description:
      "Comprehensive services for all rites in Mina, Arafat, and Muzdalifah with bilingual scholars and private transport.",
    image: "/hajj-tawaf-night.jpg",
    price: "From SAR 25,500",
    rating: 5.0,
    duration: "14 days",
  },
  {
    id: 2,
    name: "Umrah & Madinah Retreat",
    description:
      "Stay steps away from the Haramain and enjoy spiritual sessions in Masjid an-Nabawi with guided ziyarat tours.",
    image: "/madinah-green-dome.jpg",
    price: "From SAR 8,999",
    rating: 4.9,
    duration: "9 days",
  },
  {
    id: 3,
    name: "Ramadan Umrah Nights",
    description:
      "Experience the last ten nights in Makkah with suhoor and iftar arrangements plus nightly qiyam programmes.",
    image: "/ramadan-umrah-night-lights.jpg",
    price: "From SAR 11,400",
    rating: 5.0,
    duration: "12 days",
  },
  {
    id: 4,
    name: "Historical Ziyarat of Makkah",
    description:
      "Visit Jabal al-Nour, Jabal Thawr, and significant sites from the Seerah with knowledgeable historians.",
    image: "/makkah-historic-sites.jpg",
    price: "From SAR 2,750",
    rating: 4.8,
    duration: "4 days",
  },
  {
    id: 5,
    name: "Family Umrah & Taif Getaway",
    description:
      "Family-friendly pacing, dedicated childcare support, and a restorative excursion to the cool mountains of Taif.",
    image: "/taif-mountains-umrah.jpg",
    price: "From SAR 9,750",
    rating: 4.9,
    duration: "8 days",
  },
  {
    id: 6,
    name: "Custom Group Pilgrimage",
    description:
      "Tailored itineraries for masjid, student, or corporate groups with private flights and scholar-led programming.",
    image: "/group-pilgrims-dua.jpg",
    price: "Tailored Quote",
    rating: 5.0,
    duration: "Flexible",
  },
]

export function DestinationsSection() {
  return (
    <section id="destinations" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Pilgrimage <span className="text-primary">Packages</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Select from curated Hajj, Umrah, and ziyarat programmes that combine spiritual enrichment with exceptional
            hospitality, all managed by our licensed team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <Card
              key={destination.id}
              className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img
                  src={destination.image || "/masjid-al-haram-tawaf.jpg"}
                  alt={destination.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{destination.rating}</span>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <h3 className="text-xl font-semibold">{destination.name}</h3>
                </div>

                <p className="text-muted-foreground mb-4 text-pretty">{destination.description}</p>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-primary">{destination.price}</span>
                  <span className="text-sm text-muted-foreground">{destination.duration}</span>
                </div>

                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">Explore Package</Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="text-lg px-8 py-4 bg-transparent">
            View All Pilgrimage Options
          </Button>
        </div>
      </div>
    </section>
  )
}

