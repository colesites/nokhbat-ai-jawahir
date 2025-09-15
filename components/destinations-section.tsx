import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Star } from "lucide-react"

const destinations = [
  {
    id: 1,
    name: "Santorini, Greece",
    description: "Stunning sunsets and white-washed buildings overlooking the Aegean Sea.",
    image: "/santorini-sunset.png",
    price: "From $1,299",
    rating: 4.9,
    duration: "7 days",
  },
  {
    id: 2,
    name: "Bali, Indonesia",
    description: "Tropical paradise with lush rice terraces, ancient temples, and pristine beaches.",
    image: "/bali-indonesia-rice-terraces-temple-tropical.jpg",
    price: "From $899",
    rating: 4.8,
    duration: "10 days",
  },
  {
    id: 3,
    name: "Swiss Alps",
    description: "Majestic mountain peaks, crystal-clear lakes, and charming alpine villages.",
    image: "/swiss-alps-mountains-snow-peaks-lake-village.jpg",
    price: "From $1,599",
    rating: 4.9,
    duration: "8 days",
  },
  {
    id: 4,
    name: "Kyoto, Japan",
    description: "Ancient temples, traditional gardens, and the beauty of cherry blossoms.",
    image: "/kyoto-japan-temple-cherry-blossoms-traditional-gar.jpg",
    price: "From $1,199",
    rating: 4.8,
    duration: "6 days",
  },
  {
    id: 5,
    name: "Patagonia",
    description: "Dramatic landscapes with glaciers, mountains, and untouched wilderness.",
    image: "/patagonia-mountains-glaciers-wilderness-dramatic-l.jpg",
    price: "From $1,799",
    rating: 4.9,
    duration: "12 days",
  },
  {
    id: 6,
    name: "Maldives",
    description: "Overwater bungalows and crystal-clear waters in tropical paradise.",
    image: "/maldives-overwater-bungalows-crystal-clear-water-t.jpg",
    price: "From $2,299",
    rating: 4.9,
    duration: "5 days",
  },
]

export function DestinationsSection() {
  return (
    <section id="destinations" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Popular <span className="text-primary">Destinations</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Discover our handpicked selection of the world's most breathtaking destinations, each offering unique
            experiences and unforgettable memories.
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
                  src={destination.image || "/santorini-sunset-white-buildings-blue-sea.jpg"}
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

                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">Explore Now</Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="text-lg px-8 py-4 bg-transparent">
            View All Destinations
          </Button>
        </div>
      </div>
    </section>
  )
}
