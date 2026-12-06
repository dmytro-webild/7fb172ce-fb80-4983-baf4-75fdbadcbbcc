import HeroScreenWell from "@/components/sections/hero/HeroScreenWell";
import TeamHairlineCards from "@/components/sections/team/TeamHairlineCards";
import PricingHairlineCards from "@/components/sections/pricing/PricingHairlineCards";
import GalleryGlassScroll from "@/components/sections/gallery/GalleryGlassScroll";
import TestimonialLogoCarousel from "@/components/sections/testimonial/TestimonialLogoCarousel";
import FaqCardGrid from "@/components/sections/faq/FaqCardGrid";
import ContactFormGlassPhoto from "@/components/sections/contact/ContactFormGlassPhoto";
import StrandField from "@/components/kit/StrandField";
import LoaderStrandRing from "@/components/loaders/LoaderStrandRing";
import { Droplets, Flame, Heart, Scissors, Sparkles, Star, Users } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <StrandField

      />

      <LoaderStrandRing
        brand="028 Barber Shop"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroScreenWell" data-webild-section-id="HeroScreenWell-1" data-section="hero">
        <HeroScreenWell
          introDelay={1.4}
          badge={{
            label: "Federal",
            text: "Federal Way's top-rated barber shop",
            href: "#contact"
          }}
          title="Precision cuts, clean fades, zero pretense"
          description="Step into 028 Barber Shop for sharp detail work, steady hands, and a complimentary cold drink."
          primaryButton={{
            text: "Get directions",
            href: "#contact"
          }}
          secondaryButton={{
            text: "View pricing",
            href: "#pricing"
          }}
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-male-self-care-setting-still-life_23-2150326537.jpg",
              imageAlt: "scissors comb and mustache illustration"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/barber-shop-tools-arrangement_23-2149167446.jpg",
              imageAlt: "Barber shop tools arrangement"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/view-scissors-hair-salon_23-2150462460.jpg",
              imageAlt: "View of scissors at the hair salon"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-man-getting-his-hair-washed_23-2149220571.jpg",
              imageAlt: "Medium shot man getting his hair washed"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/man-with-beard-hairdresser-with-client-man-with-shave_1157-43550.jpg",
              imageAlt: "Man with a beard. Hairdresser with a client. Man with a shave."
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-details-hairdresser-salon_23-2149205855.jpg",
              imageAlt: "barber tools on counter"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-male-self-care-setting-still-life_23-2150326538.jpg",
              imageAlt: "Top view male self-care setting still life"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-view-man-getting-haircut_23-2148506327.jpg",
              imageAlt: "Close-up view of man getting a haircut"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/guy-barbershop_1157-7725.jpg",
              imageAlt: "guy in the barbershop"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/man-getting-his-beard-shaved-with-razor_107420-94772.jpg",
              imageAlt: "Man getting his beard shaved with razor"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/professional-barber-working-with-client-hairdressing-salon-styling-beard-with-trimmer_613910-18293.jpg",
              imageAlt: "Styling beard with a trimmer"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/hair-scissors-comb-mustache_1379-461.jpg",
              imageAlt: "mustache on chalkboard background"
            }
          ]}
        />
      </div>

      <div id="team" data-webild-section="TeamHairlineCards" data-webild-section-id="TeamHairlineCards-1" data-section="team">
        <TeamHairlineCards
          tag="Master Barbers"
          title="The skilled hands behind"
          titleMuted="every precision cut."
          items={[
            {
              name: "Priya Carter",
              role: "Master Barber & Stylist",
              status: "Lead Barber",
              imageSrc: "https://img.b2bpic.net/free-photo/professional-barber-man-apron-holding-trimmer-clenching-fist-being-upset_141793-37470.jpg",
              imageAlt: "Professional barber man in apron holding trimmer clenching fist being upset "
            },
            {
              name: "Liam Hayes",
              role: "Senior Fade Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/pleased-young-male-barber-wearing-uniform-holding-hair-clippers-showing-peace-gesture-isolated-yellow-wall_141793-106298.jpg",
              imageAlt: "Pleased young male barber wearing uniform holding hair clippers showing peace gesture isolated on yellow wall"
            },
            {
              name: "Olivia Bennett",
              role: "Beard & Shave Craftsman",
              imageSrc: "https://img.b2bpic.net/free-photo/man-getting-his-beard-shaved-with-razor_107420-94772.jpg",
              imageAlt: "Man getting his beard shaved with razor"
            },
            {
              name: "Luke Foster",
              role: "Precision Cut Specialist",
              status: "Senior Cut",
              imageSrc: "https://img.b2bpic.net/free-photo/professional-bearded-barber-man-apron-showing-hair-cutting-machine-pointing-with-finger-it-smiling-showing-thumbs-up-standing-purple-wall_141793-48505.jpg",
              imageAlt: "Professional bearded barber man in apron showing hair cutting machine pointing with finger to it smiling showing thumbs up standing over purple wall"
            },
            {
              name: "Megan Sullivan",
              role: "Kids & Family Barber",
              imageSrc: "https://img.b2bpic.net/free-photo/professional-barber-working-with-client-hairdressing-salon-styling-beard-with-trimmer_613910-18293.jpg",
              imageAlt: "Professional barber working with a client in a hairdressing salon. Styling beard with a trimmer."
            },
            {
              name: "Ryan Ramirez",
              role: "Classic Cut & Styling Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/professional-barber-with-shave-brush-old-male-client_23-2148181929.jpg",
              imageAlt: "Professional barber with shave brush and old male client"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingHairlineCards" data-webild-section-id="PricingHairlineCards-1" data-section="pricing">
        <PricingHairlineCards
          tag="Service Menu"
          title="Precision haircuts,"
          titleMuted="tailored beard care."
          primaryButton={{
            text: "Visit Our Shop",
            href: "#contact"
          }}
          items={[
            {
              title: "Haircut",
              price: "$35",
              unit: "per service",
              description: "Precision haircut tailored to your head shape and personal style.",
              features: [
                "Consultation and hair wash",
                "Precision clippers and shears",
                "Complimentary cold beverage",
                "Hot towel finish"
              ]
            },
            {
              title: "Beard Trim",
              price: "$25",
              unit: "per service",
              description: "Detailed beard shaping, lineup, and hot towel treatment.",
              features: [
                "Beard trim and shaping",
                "Crisp razor lineup",
                "Nourishing beard oil",
                "Complimentary cold beverage"
              ]
            },
            {
              title: "Full Package",
              price: "$55",
              unit: "per service",
              description: "The complete haircut and beard grooming experience.",
              features: [
                "Custom haircut and style",
                "Full beard sculpt and razor lineup",
                "Relaxing hot towel finish",
                "Senior discount available",
                "Complimentary cold beverage"
              ]
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="GalleryGlassScroll" data-webild-section-id="GalleryGlassScroll-1" data-section="product" data-scene>
        <GalleryGlassScroll
          tag="Barber Services"
          title="Precision Haircuts & Grooming"
          titleMuted="Crafted for Every Style"
          items={[
            {
              icon: Scissors,
              title: "Precision Fades",
              description: "Clean skin fades and taper cuts tailored to your unique head shape.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-furious-blonde-male-barber-uniform-smeared-face-with-shaving-foam-holding-straight-razor-isolated-white-background-with-copy-space_141793-65193.jpg",
              imageAlt: "Young furious blonde male barber in uniform smeared face with shaving foam holding straight razor isolated on white background with copy space"
            },
            {
              icon: Sparkles,
              title: "Beard Sculpting",
              description: "Crisp line-ups, detailed trimming, and hot towel beard conditioning treatments.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-view-man-getting-haircut_23-2148506327.jpg",
              imageAlt: "Close-up view of man getting a haircut"
            },
            {
              icon: Droplets,
              title: "Shampoo & Styling",
              description: "Refreshing hair wash followed by professional blowout styling and pomade application.",
              imageSrc: "https://img.b2bpic.net/free-photo/guy-barbershop_1157-7725.jpg",
              imageAlt: "guy in the barbershop"
            },
            {
              icon: Heart,
              title: "Kids & Senior Cuts",
              description: "Welcoming haircuts for young gents and discounted classic cuts for seniors.",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-kid-getting-haircut-salon_23-2149870367.jpg",
              imageAlt: "Side view kid getting haircut  at salon"
            },
            {
              icon: Flame,
              title: "Hot Towel Shave",
              description: "Traditional straight razor shave paired with hot towels and soothing balm.",
              imageSrc: "https://img.b2bpic.net/free-photo/smiley-man-shaving-his-beard_23-2148696671.jpg",
              imageAlt: "Smiley man shaving his beard"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialLogoCarousel" data-webild-section-id="TestimonialLogoCarousel-1" data-section="testimonial">
        <TestimonialLogoCarousel
          tag="Local Proof"
          title="What our clients"
          titleMuted="say about 028."
          secondaryButton={{
            text: "Get Directions",
            href: "#contact"
          }}
          testimonials={[
            {
              quote: "Great atmosphere, talented barbers, and consistently great cuts and beard work.",
              name: "Robby Shaver",
              role: "Regular Customer",
              company: "Federal Way",
              icon: Scissors
            },
            {
              quote: "Took my Dad here for a haircut. He appreciated the senior discount and free drinks. Friendly team and great service.",
              name: "Marlene Suzuki",
              role: "Local Resident",
              company: "Federal Way",
              icon: Star
            },
            {
              quote: "Awesome barbers, super friendly and welcoming. Took care of my son and me in a very timely manner.",
              name: "Priya Carter",
              role: "Local Parent",
              company: "Federal Way",
              icon: Users
            },
            {
              quote: "Consistently clean fades and crisp lines. Great music and relaxed vibe every time I walk in.",
              name: "Liam Hayes",
              role: "Weekly Client",
              company: "Federal Way",
              icon: Sparkles
            }
          ]}
          labels={{
            previous: "Previous",
            next: "Next"
          }}
        />
      </div>

      <div id="faq" data-webild-section="FaqCardGrid" data-webild-section-id="FaqCardGrid-1" data-section="faq">
        <FaqCardGrid
          tag="Good to know"
          title="Before you walk in"
          titleMuted="at 028 Barber Shop"
          items={[
            {
              title: "Do you offer senior discounts?",
              description: "Yes, we proudly offer a senior discount for our older community members visiting our Federal Way shop."
            },
            {
              title: "How long is the wait time for walk-ins?",
              description: "We manage our chairs efficiently so walk-in clients get taken care of promptly with minimal waiting."
            },
            {
              title: "Do you do kids haircuts?",
              description: "Yes, our barbers are patient and experienced with boys' haircuts of all modern styles."
            },
            {
              title: "Are complimentary drinks available during visits?",
              description: "Yes, enjoy free soda and cold beverages while you relax in our lounge area."
            },
            {
              title: "Where is 028 Barber Shop located?",
              description: "We are located at 1414 South 324th St #B108 in Federal Way, inside Bricks & Minifigs."
            },
            {
              title: "Do I need an appointment before visiting?",
              description: "Walk-ins are welcome during our daily operating hours starting at 10 AM."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactFormGlassPhoto" data-webild-section-id="ContactFormGlassPhoto-1" data-section="contact">
        <ContactFormGlassPhoto
          title="Visit 028 Barber Shop"
          titleMuted="in Federal Way today."
          labels={{
            firstName: "First name",
            lastName: "Last name",
            email: "Email address",
            company: "Phone number",
            message: "How can we help?"
          }}
          placeholders={{
            firstName: "First name",
            lastName: "Last name",
            email: "info@028barbershop.com",
            company: "(206) 429-2482",
            message: "Ask about walk-ins or special requests."
          }}
          primaryButton={{
            text: "Send message"
          }}
          note="Located in Bricks & Minifigs. Call (206) 429-2482 or drop by."
          successText="Thanks for reaching out! We will contact you shortly."
          imageSrc="https://img.b2bpic.net/free-photo/hair-scissors-comb-mustache_1379-461.jpg"
          imageAlt="mustache on chalkboard background"
          sendingText="Sending..."
          errorText="Not sent, please try again"
        />
      </div>
    </>
  );
}
