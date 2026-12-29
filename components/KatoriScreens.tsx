import ProjectShot from "./ProjectShot";

const screens = [
  { name: "home", title: "Menu", alt: "KatoriRun home screen with the free delivery threshold and popular dishes." },
  { name: "cart", title: "Checkout", alt: "A sample order with three dishes, a delivery fee and a total of ₹515." },
  { name: "tracking", title: "Order tracking", alt: "A sample order accepted by the kitchen and being prepared for delivery." },
];

export default function KatoriScreens({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact
      ? "mx-auto grid w-full max-w-[420px] grid-cols-2 items-start gap-[6%] px-2 py-3"
      : "flex snap-x snap-mandatory gap-6 overflow-x-auto px-3 pt-4 pb-5 sm:grid sm:grid-cols-3 sm:gap-8 sm:overflow-visible"}>
      {screens.filter(screen => !compact || screen.name !== "cart").map((screen) => (
        <figure key={screen.name} className={compact
          ? "min-w-0 last:mt-[20%]"
          : "w-[68%] max-w-[260px] shrink-0 snap-center justify-self-center sm:w-full"}>
          <ProjectShot phone src={`/projects/katorirun-${screen.name}.png`} title={`KatoriRun · ${screen.title}`} alt={screen.alt} />
          {!compact && <figcaption className="mt-5 text-center font-semibold">{screen.title}</figcaption>}
        </figure>
      ))}
    </div>
  );
}
