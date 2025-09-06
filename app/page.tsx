import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, MapPin, Calendar, Clock, Gift, Music } from "lucide-react"

export default function WeddingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/romantic-black-and-white-wedding-photo-of-couple-i.jpg')`,
          }}
        >
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="font-playfair text-6xl md:text-8xl lg:text-9xl font-light tracking-wider mb-4">MIGUEL</h1>
          <div className="font-playfair text-4xl md:text-6xl lg:text-7xl italic mb-4 opacity-90">&</div>
          <h1 className="font-playfair text-6xl md:text-8xl lg:text-9xl font-light tracking-wider">ANDREA</h1>
          <p className="font-dm-sans text-lg md:text-xl mt-8 opacity-80 max-w-md mx-auto">
            {"Juntos para siempre, nunca separados. Tal vez en la distancia, pero nunca en el corazón."}
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 px-4 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl mb-6 text-foreground">Nuestra Historia de Amor</h2>
          <div className="w-24 h-px bg-secondary mx-auto mb-8"></div>
          <p className="font-dm-sans text-lg leading-relaxed text-muted-foreground max-w-2xl mx-auto">
            {
              "Desde el momento en que nuestros ojos se encontraron, supimos que habíamos encontrado algo especial. A través de risas, aventuras y momentos silenciosos juntos, nuestro amor ha crecido más fuerte con cada día que pasa. Ahora, te invitamos a ser testigo del siguiente capítulo de nuestro viaje mientras nos convertimos en uno."
            }
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="/romantic-black-and-white-engagement-photo-of-coupl.jpg"
              alt="Foto de compromiso de Miguel y Andrea"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
          <div className="space-y-6">
            <Card className="border-none shadow-sm">
              <CardContent className="p-6">
                <Heart className="w-8 h-8 text-secondary mb-4" />
                <h3 className="font-playfair text-2xl mb-3">Cómo Nos Conocimos</h3>
                <p className="font-dm-sans text-muted-foreground leading-relaxed">
                  {
                    "Nuestros caminos se cruzaron en un hermoso día de primavera, y desde ese momento, todo cambió. Lo que comenzó como un encuentro casual floreció en la historia de amor más grande que jamás pudimos haber imaginado."
                  }
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardContent className="p-6">
                <Calendar className="w-8 h-8 text-secondary mb-4" />
                <h3 className="font-playfair text-2xl mb-3">La Propuesta</h3>
                <p className="font-dm-sans text-muted-foreground leading-relaxed">
                  {
                    "Bajo las estrellas en una noche perfecta, Miguel le pidió a Andrea que fuera suya para siempre. Con lágrimas de alegría y corazones llenos de amor, dijimos sí a una vida de aventuras juntos."
                  }
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Wedding Details Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl mb-6 text-foreground">Detalles de la Boda</h2>
            <div className="w-24 h-px bg-secondary mx-auto mb-8"></div>
            <p className="font-dm-sans text-lg text-muted-foreground">
              {"Acompáñanos mientras celebramos nuestro amor y comenzamos nuestro viaje como esposo y esposa"}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <Card className="border-none shadow-lg">
              <CardContent className="p-8 text-center">
                <Calendar className="w-12 h-12 text-secondary mx-auto mb-6" />
                <h3 className="font-playfair text-3xl mb-4">Ceremonia</h3>
                <div className="space-y-3 text-muted-foreground">
                  <p className="font-dm-sans text-lg font-medium">Sábado, 15 de Junio, 2024</p>
                  <div className="flex items-center justify-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>4:00 PM</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{"Capilla Santa María"}</span>
                  </div>
                  <p className="text-sm">Calle Jardín 123, Riverside, CA</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="p-8 text-center">
                <Heart className="w-12 h-12 text-secondary mx-auto mb-6" />
                <h3 className="font-playfair text-3xl mb-4">Recepción</h3>
                <div className="space-y-3 text-muted-foreground">
                  <p className="font-dm-sans text-lg font-medium">Inmediatamente Después</p>
                  <div className="flex items-center justify-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>6:00 PM - 11:00 PM</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>Pabellón Jardín</span>
                  </div>
                  <p className="text-sm">Avenida Celebración 456, Riverside, CA</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-3 text-lg font-dm-sans">
              Confirmar Asistencia
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl mb-6 text-foreground">Mesa de Regalos</h2>
            <div className="w-24 h-px bg-secondary mx-auto mb-8"></div>
            <p className="font-dm-sans text-lg text-muted-foreground mb-8">
              {
                "Tu presencia es nuestro regalo más preciado, pero si deseas obsequiarnos algo, aquí tienes algunas opciones"
              }
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <Gift className="w-12 h-12 text-secondary mx-auto mb-6" />
                <h3 className="font-playfair text-2xl mb-4">Liverpool</h3>
                <p className="font-dm-sans text-muted-foreground mb-6">
                  Mesa de regalos tradicional con artículos para el hogar
                </p>
                <Button variant="outline" className="w-full bg-transparent">
                  Ver Mesa
                </Button>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <Gift className="w-12 h-12 text-secondary mx-auto mb-6" />
                <h3 className="font-playfair text-2xl mb-4">Amazon</h3>
                <p className="font-dm-sans text-muted-foreground mb-6">
                  Lista de deseos con productos variados y modernos
                </p>
                <Button variant="outline" className="w-full bg-transparent">
                  Ver Lista
                </Button>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <Gift className="w-12 h-12 text-secondary mx-auto mb-6" />
                <h3 className="font-playfair text-2xl mb-4">Efectivo</h3>
                <p className="font-dm-sans text-muted-foreground mb-6">Contribución para nuestra luna de miel</p>
                <Button variant="outline" className="w-full bg-transparent">
                  Información
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl mb-6 text-foreground">Nuestra Playlist</h2>
            <div className="w-24 h-px bg-secondary mx-auto mb-8"></div>
            <p className="font-dm-sans text-lg text-muted-foreground mb-8">
              {"Las mejores canciones de Bruno Mars que han acompañado nuestra historia de amor"}
            </p>
          </div>

          {/* Interactive Spotify Widget */}
          <Card className="border-none shadow-lg">
            <CardContent className="p-8">
              <div className="flex items-center justify-center mb-8">
                <Music className="w-12 h-12 text-secondary mr-4" />
                <div>
                  <h3 className="font-playfair text-2xl">Miguel & Andrea - Bruno Mars Favorites</h3>
                  <p className="font-dm-sans text-muted-foreground">Los éxitos que nos enamoraron</p>
                </div>
              </div>

              <div className="w-full max-w-3xl mx-auto">
                <iframe
                  style={{ borderRadius: "12px" }}
                  src="https://open.spotify.com/embed/playlist/37i9dQZF1DZ06evO03DwPK?utm_source=generator&theme=0"
                  width="100%"
                  height="352"
                  frameBorder="0"
                  allowFullScreen={false}
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  className="shadow-lg"
                />
              </div>

              <div className="text-center mt-8">
                <p className="font-dm-sans text-sm text-muted-foreground mb-4">
                  Disfruta de los mejores éxitos de Bruno Mars que han marcado nuestro amor
                </p>
                <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg font-dm-sans">
                  Abrir Playlist en Spotify
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl mb-6 text-foreground">Nuestro Viaje</h2>
            <div className="w-24 h-px bg-secondary mx-auto mb-8"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square overflow-hidden rounded-lg">
                <img
                  src={`/romantic-black-and-white-photo-.jpg?height=400&width=400&query=romantic black and white photo ${i} of couple in love`}
                  alt={`Imagen de galería ${i}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="font-playfair text-3xl mb-4">Miguel & Andrea</h3>
          <p className="font-dm-sans opacity-80 mb-6">{"Gracias por ser parte de nuestra historia de amor"}</p>
          <div className="w-16 h-px bg-secondary mx-auto"></div>
        </div>
      </footer>
    </div>
  )
}
