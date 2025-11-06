export function AboutSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-black via-[#0a0a0a] to-black">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl mb-6" style={{ fontWeight: 900 }}>
              Unsere <span className="text-[#D4AF37]">Vision</span>
            </h2>
            <div className="space-y-4 text-lg text-gray-300">
              <p>
                Champions Corner ist mehr als ein Gym – es ist eine <span className="text-[#D4AF37]">Familie</span>.
              </p>
              <p>
                Wir leben Boxen in seiner pursten Form, kombiniert mit moderner Trainingsanalyse, 
                familiärem Zusammenhalt und einer Atmosphäre, die Disziplin, Stolz und Leidenschaft verkörpert.
              </p>
              <p>
                Unser Ziel ist es, die besten Kämpfer hervorzubringen und gleichzeitig eine Community 
                aufzubauen, die sich gegenseitig stärkt.
              </p>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square rounded-lg overflow-hidden border-4 border-[#D4AF37]">
              <img 
                src="https://images.unsplash.com/photo-1583473848882-f9a5bc7fd2ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3hpbmclMjBnbG92ZXN8ZW58MXx8fHwxNzYyMzA3MDEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Boxing Gloves"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-[#D4AF37] text-black p-6 rounded-lg shadow-2xl">
              <p className="text-sm tracking-wider">HOME OF</p>
              <p className="text-2xl" style={{ fontWeight: 900 }}>FIGHTERS</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
