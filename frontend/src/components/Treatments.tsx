import { useState } from "react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Import treatment images
import dentalImplant1 from "@/assets/treatments/dental-implant-1.png";
import dentalImplant2 from "@/assets/treatments/dental-implant-2.png";
import teethAligners1 from "@/assets/treatments/teeth-aligners-1.png";
import teethAligners2 from "@/assets/treatments/teeth-aligners-2.png";
import rootCanalImg from "@/assets/treatments/root-canal.jpg";
import rootCanal2Img from "@/assets/treatments/root-canal-2.png";
import smileDesign1Img from "@/assets/treatments/smile-design-1.png";
import smileDesign2Img from "@/assets/treatments/smile-design-2.png";
import braces1Img from "@/assets/treatments/braces-1.png";
import braces2Img from "@/assets/treatments/braces-2.png";
import teethCleaning1Img from "@/assets/treatments/teeth-cleaning-1.png";
import teethCleaning2Img from "@/assets/treatments/teeth-cleaning-2.png";
import teethCleaning3Img from "@/assets/treatments/teeth-cleaning-3.png";
import gumTreatment1Img from "@/assets/treatments/gum-treatment-1.png";
import gumTreatment2Img from "@/assets/treatments/gum-treatment-2.png";
import gumTreatment3Img from "@/assets/treatments/gum-treatment-3.png";
import gumTreatment4Img from "@/assets/treatments/gum-treatment-4.png";
import kidsDentistry1Img from "@/assets/treatments/kids-dentistry-1.png";
import laserDentistry1Img from "@/assets/treatments/laser-dentistry-1.png";
import crownsBridges1Img from "@/assets/treatments/crowns-bridges-1.png";
import crownsBridges2Img from "@/assets/treatments/crowns-bridges-2.png";
import fullMouthRehab1Img from "@/assets/treatments/full-mouth-rehab-1.png";
import fullMouthRehab2Img from "@/assets/treatments/full-mouth-rehab-2.png";
import oralSurgery1Img from "@/assets/treatments/oral-surgery-1.png";
import oralSurgery2Img from "@/assets/treatments/oral-surgery-2.png";

const treatments = [
  {
    title: "Dental Implants",
    description: "Permanent tooth replacement solutions with titanium implants that look, feel, and function like natural teeth.",
    images: [dentalImplant1, dentalImplant2],
  },
  {
    title: "Teeth Aligners",
    description: "Invisible clear aligners for straighter teeth without the look of traditional braces. Comfortable and removable.",
    images: [teethAligners1, teethAligners2],
  },
  {
    title: "Root Canal Treatment",
    description: "Advanced, pain-free root canal therapy to save infected teeth and restore your dental health.",
    images: [rootCanalImg, rootCanal2Img],
  },
  {
    title: "Smile Design",
    description: "Complete smile makeover with veneers, whitening, and cosmetic procedures for the perfect smile.",
    images: [smileDesign1Img, smileDesign2Img],
  },
  {
    title: "Braces",
    description: "Traditional metal and ceramic braces for effective teeth straightening and bite correction.",
    images: [braces1Img, braces2Img],
  },
  {
    title: "Teeth Cleaning",
    description: "Professional scaling and polishing to remove plaque, tartar, and stains for healthier gums.",
    images: [teethCleaning1Img, teethCleaning2Img, teethCleaning3Img],
  },
  {
    title: "Gum Treatment",
    description: "Comprehensive periodontal care for gum disease, bleeding gums, and gum recession treatment.",
    images: [gumTreatment1Img, gumTreatment2Img, gumTreatment3Img, gumTreatment4Img],
  },
  {
    title: "Kids Dentistry",
    description: "Child-friendly dental care in a fun, comfortable environment designed for little smiles.",
    images: [kidsDentistry1Img],
  },
  {
    title: "Laser Dentistry",
    description: "Advanced laser technology for painless cavity treatment, gum contouring, and teeth whitening.",
    images: [laserDentistry1Img],
  },
  {
    title: "Crowns & Bridges",
    description: "Custom-made dental crowns and bridges to restore damaged or missing teeth beautifully.",
    images: [crownsBridges1Img, crownsBridges2Img],
  },
  {
    title: "Full Mouth Rehabilitation",
    description: "Comprehensive restoration for severely damaged teeth combining multiple dental procedures.",
    images: [fullMouthRehab1Img, fullMouthRehab2Img],
  },
  {
    title: "Oral Surgery",
    description: "Expert surgical procedures including wisdom tooth extraction and complex tooth removals.",
    images: [oralSurgery1Img, oralSurgery2Img],
  },
];

// Image carousel component - all images pre-rendered for instant switching
const TreatmentImageCarousel = ({ images, title }: { images: string[]; title: string }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  if (images.length === 1) {
    return (
      <img
        src={images[0]}
        alt={title}
        loading="eager"
        decoding="async"
        width={400}
        height={400}
        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
        style={{ willChange: 'transform', transform: 'translateZ(0)' }}
      />
    );
  }

  return (
    <div className="relative w-full h-full bg-muted" style={{ willChange: 'transform', transform: 'translateZ(0)' }}>
      {/* All images stacked - toggle visibility via opacity for instant switch */}
      {images.map((img, i) => (
        <img
          key={i}
          src={img}
          alt={`${title} - Image ${i + 1}`}
          loading="eager"
          decoding="async"
          width={400}
          height={400}
          className={`absolute inset-0 object-contain w-full h-full transition-opacity duration-150 ${
            i === currentIndex ? "opacity-100 z-[1]" : "opacity-0 z-0"
          }`}
          style={{ transform: 'translateZ(0)' }}
        />
      ))}

      {/* Navigation arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-1 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-md transition-all opacity-100 sm:opacity-0 sm:group-hover:opacity-100 z-10"
        aria-label="Previous image"
      >
        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-foreground" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-1 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-md transition-all opacity-100 sm:opacity-0 sm:group-hover:opacity-100 z-10"
        aria-label="Next image"
      >
        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-foreground" />
      </button>

      {/* Dots indicator */}
      <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 flex gap-1 z-10">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={(e) => {
              e.stopPropagation();
              setCurrentIndex(idx);
            }}
            className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all ${
              idx === currentIndex ? "bg-white w-3 sm:w-4" : "bg-white/60"
            }`}
            aria-label={`Go to image ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

const Treatments = () => {
  return (
    <section id="treatments" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white text-primary text-sm font-medium mb-4 shadow-soft">
            Our Specialties
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-foreground mb-4">
            Dental Treatments & Procedures
          </h2>
          <p className="text-lg text-muted-foreground">
            From preventive care to complete smile makeovers — we connect you with specialists for every dental need.
          </p>
        </div>

        {/* Treatments Grid - horizontal scroll on mobile */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-6 max-w-7xl mx-auto">
          {treatments.map((treatment, index) => (
            <Card
              key={index}
              className="group overflow-hidden bg-card border border-border/50 hover:border-primary/30 hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              {/* Image Carousel */}
              <div className="relative overflow-hidden">
                <AspectRatio ratio={1}>
                  <TreatmentImageCarousel images={treatment.images} title={treatment.title} />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </AspectRatio>
              </div>

              {/* Content */}
              <CardContent className="p-3 sm:p-5">
                <h3 className="font-display font-semibold text-sm sm:text-lg text-foreground mb-1 sm:mb-2 group-hover:text-primary transition-colors line-clamp-1">
                  {treatment.title}
                </h3>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed line-clamp-2 hidden sm:block">
                  {treatment.description}
                </p>

                {/* Learn more link */}
                <div className="mt-4 flex items-center gap-2 text-primary font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Learn more</span>
                  <svg
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Treatments;
