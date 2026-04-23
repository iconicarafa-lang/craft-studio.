import type { ProductDimensions } from "@/types";

interface ProductSpecsProps {
  dimensions: ProductDimensions | null;
  materials: string | null;
  inStock: boolean;
}

export default function ProductSpecs({
  dimensions,
  materials,
  inStock,
}: ProductSpecsProps) {
  const hasSpecs =
    dimensions &&
    (dimensions.width || dimensions.height || dimensions.depth || dimensions.weight);

  if (!hasSpecs && !materials) return null;

  const unit = dimensions?.unit || "cm";

  const specs = [
    ...(dimensions?.width ? [{ label: "Width", value: `${dimensions.width} ${unit}` }] : []),
    ...(dimensions?.height ? [{ label: "Height", value: `${dimensions.height} ${unit}` }] : []),
    ...(dimensions?.depth ? [{ label: "Depth", value: `${dimensions.depth} ${unit}` }] : []),
    ...(dimensions?.weight ? [{ label: "Weight", value: `${dimensions.weight} kg` }] : []),
    ...(materials ? [{ label: "Materials", value: materials }] : []),
    { label: "Availability", value: inStock ? "In Stock" : "Out of Stock" },
  ];

  return (
    <div className="border border-[rgba(201,169,110,0.12)] bg-[#111111]">
      <div className="px-5 py-3 border-b border-[rgba(201,169,110,0.08)]">
        <h3 className="text-xs tracking-[0.2em] uppercase text-[#c9a96e] font-medium">
          Specifications
        </h3>
      </div>
      <div className="divide-y divide-[rgba(201,169,110,0.06)]">
        {specs.map((spec) => (
          <div key={spec.label} className="flex items-center px-5 py-3">
            <span className="text-xs text-[#a89f96] tracking-wide w-28 shrink-0">
              {spec.label}
            </span>
            <span
              className={`text-sm font-medium ${
                spec.label === "Availability"
                  ? inStock
                    ? "text-emerald-400"
                    : "text-red-400"
                  : "text-[#f5f0eb]"
              }`}
            >
              {spec.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
