import type { ComponentType, SVGProps } from "react";
import { BedDouble, Clock10, ForkKnife, Wallet } from "lucide-react";

type Facility = {
  title: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const facilities: Facility[] = [
  {
    title: "5 minutes from KNUST",
    description: "Easy access to campus",
    icon: Clock10,
  },
  {
    title: "Restaurant & Bar",
    description: "Delicious meals and drinks",
    icon: ForkKnife,
  },
  {
    title: "Tiered rooms",
    description: "Rooms to fit every occasion",
    icon: BedDouble,
  },
  {
    title: "Budget Friendly",
    description: "Stays from 270 GHC/night",
    icon: Wallet,
  },
];

const Facilities = () => {
  return (
    <section
      id="facilities"
      className="w-full scroll-mt-32 font-sans sm:scroll-mt-40"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-6 px-6 py-6 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-4 sm:flex-row sm:flex-wrap lg:flex-nowrap">
          {facilities.map((facility) => (
            <FacilityCard key={facility.title} facility={facility} />
          ))}
        </div>
      </div>
    </section>
  );
};

const FacilityCard = ({ facility }: { facility: Facility }) => {
  const Icon = facility.icon;

  return (
    <div className="flex flex-1 items-center gap-4 rounded-3xl bg-gray-50/30 px-4 py-2 ">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-100/60 text-emerald-600">
        <Icon className="h-6 w-6" strokeWidth={1.5} />
      </div>
      <div className="">
        <p className="text-base font-semibold text-emerald-600">
          {facility.title}
        </p>
        <p className="text-sm text-gray-500">{facility.description}</p>
      </div>
    </div>
  );
};

export default Facilities;
