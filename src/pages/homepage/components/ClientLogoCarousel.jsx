import React from 'react';
import Image from '../../../components/AppImage';

console.log('Rendering ClientLogoCarousel');

const ClientLogoCarousel = () => {
  const clients = [
  {
    id: 1,
    name: "TechCorp Solutions",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1685a64c8-1766711036159.png",
    logoAlt: "TechCorp Solutions modern blue and white geometric logo with abstract tech symbol on white background"
  },
  {
    id: 2,
    name: "InnovateLabs",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_12350c212-1764663833536.png",
    logoAlt: "InnovateLabs minimalist black logo featuring stylized lightbulb icon with company name in modern sans-serif font"
  },
  {
    id: 3,
    name: "Digital Dynamics",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_171f76b94-1767113668054.png",
    logoAlt: "Digital Dynamics colorful gradient logo with interconnected circular nodes representing digital connectivity"
  },
  {
    id: 4,
    name: "CloudScale Inc",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_142600464-1766474210656.png",
    logoAlt: "CloudScale Inc professional logo with cloud icon and bold typography in navy blue and silver colors"
  },
  {
    id: 5,
    name: "StartupHub",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_151c44201-1767113671585.png",
    logoAlt: "StartupHub vibrant orange and purple logo with rocket ship symbol and modern geometric letterforms"
  },
  {
    id: 6,
    name: "Enterprise Systems",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_18de84622-1767113669358.png",
    logoAlt: "Enterprise Systems corporate logo featuring abstract building structure in dark gray with red accent line"
  }];


  return (
    <section className="py-12 md:py-16 lg:py-20 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-12">
          <p className="text-sm md:text-base text-muted-foreground uppercase tracking-wider font-medium">
            Trusted by Industry Leaders
          </p>
        </div>

        <div className="relative overflow-hidden">
          <div className="flex animate-scroll-infinite">
            {[...clients, ...clients]?.map((client, index) =>
            <div
              key={`${client?.id}-${index}`}
              className="flex-shrink-0 w-32 md:w-40 lg:w-48 mx-4 md:mx-6 lg:mx-8">

                <div className="aspect-[3/2] flex items-center justify-center p-4 md:p-6 rounded-lg bg-background/50 hover:bg-background transition-colors duration-300">
                  <Image
                  src={client?.logo}
                  alt={client?.logoAlt}
                  className="w-full h-full object-contain opacity-60 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0" />

                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

};

export default ClientLogoCarousel;