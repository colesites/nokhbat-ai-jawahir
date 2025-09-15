"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    location: "New York, USA",
    rating: 5,
    text: "Nokhbat AI-Jawahir Tourism made our honeymoon in Santorini absolutely magical. Every detail was perfectly planned, and our guide Maria showed us hidden gems we never would have found on our own.",
    image: "/happy-woman-traveler-smiling-portrait.jpg",
    trip: "Santorini Honeymoon Package",
  },
  {
    id: 2,
    name: "Michael Chen",
    location: "Toronto, Canada",
    rating: 5,
    text: "The Swiss Alps adventure exceeded all expectations. The hiking trails, mountain lodges, and local cuisine were incredible. This was truly a once-in-a-lifetime experience.",
    image: "/happy-man-hiker-mountain-portrait.jpg",
    trip: "Swiss Alps Adventure",
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    location: "Madrid, Spain",
    rating: 5,
    text: "Bali was a dream come true! The cultural immersion, temple visits, and cooking classes gave us such an authentic experience. The team took care of everything seamlessly.",
    image: "/happy-woman-traveler-temple-background.jpg",
    trip: "Bali Cultural Journey",
  },
  {
    id: 4,
    name: "David Thompson",
    location: "London, UK",
    rating: 5,
    text: "The Patagonia expedition was challenging but absolutely rewarding. Our guide was knowledgeable and the landscapes were breathtaking. Highly recommend for adventure seekers!",
    image: "/happy-man-adventurer-mountain-gear.jpg",
    trip: "Patagonia Expedition",
  },
  {
    id: 5,
    name: "Lisa Park",
    location: "Seoul, South Korea",
    rating: 5,
    text: "Kyoto during cherry blossom season was pure magic. The traditional ryokan stay and tea ceremony were highlights. Nokhbat AI-Jawahir Tourism truly understands authentic travel experiences.",
    image: "/happy-asian-woman-cherry-blossoms.jpg",
    trip: "Kyoto Cherry Blossom Tour",
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            What Our <span className="text-primary">Travelers Say</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Don't just take our word for it. Here's what our amazing travelers have to say about their unforgettable
            experiences with Nokhbat AI-Jawahir Tourism.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Main Testimonial */}
          <Card className="mb-8">
            <CardContent className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-shrink-0">
                  <img
                    src={testimonials[currentIndex].image || "/placeholder.svg"}
                    alt={testimonials[currentIndex].name}
                    className="w-20 h-20 rounded-full object-cover"
                  />
                </div>

                <div className="flex-1 text-center md:text-left">
                  <Quote className="h-8 w-8 text-primary mb-4 mx-auto md:mx-0" />

                  <p className="text-lg md:text-xl text-muted-foreground mb-6 text-pretty">
                    "{testimonials[currentIndex].text}"
                  </p>

                  <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  <div className="font-semibold text-lg">{testimonials[currentIndex].name}</div>
                  <div className="text-muted-foreground">{testimonials[currentIndex].location}</div>
                  <div className="text-sm text-primary mt-1">{testimonials[currentIndex].trip}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4">
            <Button variant="outline" size="icon" onClick={prevTestimonial} className="rounded-full bg-transparent">
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentIndex ? "bg-primary" : "bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>

            <Button variant="outline" size="icon" onClick={nextTestimonial} className="rounded-full bg-transparent">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-border">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">4.9/5</div>
            <div className="text-muted-foreground">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">2,500+</div>
            <div className="text-muted-foreground">Reviews</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">95%</div>
            <div className="text-muted-foreground">Recommend Us</div>
          </div>
        </div>
      </div>
    </section>
  )
}
