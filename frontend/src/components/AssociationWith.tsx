import { MapPin } from "lucide-react";
import { useRef } from "react";

import radiant1 from "@/assets/clinics/radiant-1.png";
import radiant2 from "@/assets/clinics/radiant-2.png";
import radiant3 from "@/assets/clinics/radiant-3.png";
import radiant4 from "@/assets/clinics/radiant-4.png";
import apex1 from "@/assets/clinics/apex-1.png";
import apex2 from "@/assets/clinics/apex-2.png";
import apex3 from "@/assets/clinics/apex-3.png";
import khairnar1 from "@/assets/clinics/khairnar-1.png";
import khairnar2 from "@/assets/clinics/khairnar-2.png";
import khairnar3 from "@/assets/clinics/khairnar-3.png";
import khairnar4 from "@/assets/clinics/khairnar-4.png";

const clinics = [
  {
    name: "Radiant Dental & Aesthetic Clinic",
    location: "Nanded City, Pune",
    photos: [radiant1, radiant2, radiant3, radiant4],
  },
  {
    name: "Apex Multi Speciality Dental Clinic",
    location: "Ravet, Pune",
    photos: [apex1, apex2, apex3],
  },
  {
    name: "Dr. Khairnar's Family Smile Studio",
    location: "Baner, Pune",
    photos: [khairnar1, khairnar2, khairnar3, khairnar4],
  },
];

const ClinicCard = ({ clinic }: { clinic: typeof clinics[0] }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="group bg-card border border-border/50 rounded-2xl overflow-hidden hover:border-primary/30 hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 flex-shrink-0 w-[75vw] snap-center sm:w-auto sm:flex-shrink">
      {/* Horizontally scrollable photo strip */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-hide"
        style={{ WebkitOverflowScrolling: 'touch', willChange: 'scroll-position' }}
      >
        {clinic.photos.map((src, i) => (
          <div key={i} className="flex-shrink-0 w-full snap-center">
            <div className="aspect-[4/3]">
              <img
                src={src}
                alt={`${clinic.name} photo ${i + 1}`}
                loading="eager"
                decoding="async"
                width={400}
                height={300}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>
      {/* Scroll indicator dots */}
      {clinic.photos.length > 1 && (
        <div className="flex justify-center gap-1.5 py-2">
          {clinic.photos.map((_, i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30"
            />
          ))}
        </div>
      )}
      <div className="p-5 pt-1 text-center">
        <h3 className="font-display font-semibold text-foreground text-lg mb-2">
          {clinic.name}
        </h3>
        <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4 text-primary" />
          <span>{clinic.location}</span>
        </div>
      </div>
    </div>
  );
};

const AssociationWith = () => {
  return (
    <section id="association" className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white text-primary text-sm font-medium mb-4 shadow-soft">
            Our Partner Network
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-foreground mb-4">
            Associated <span className="text-gradient">With</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We are proudly associated with trusted dental clinics in Pune to bring you the best care.
          </p>
        </div>

        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:snap-none max-w-4xl sm:mx-auto scrollbar-hide" style={{ WebkitOverflowScrolling: 'touch' }}>
          {clinics.map((clinic, index) => (
            <ClinicCard key={index} clinic={clinic} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AssociationWith;
