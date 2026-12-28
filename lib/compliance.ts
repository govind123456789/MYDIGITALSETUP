// Rules for the "what might I need?" checker on the compliance page.
// These are prompts to check, not legal conclusions. Rules change often, so
// keep turnover limits, fees and dates out of this file unless someone maintains them.

export const productTypes = [
  { id: "food", label: "Food, drinks or supplements" },
  { id: "electronics", label: "Electronics or accessories" },
  { id: "toys", label: "Toys" },
  { id: "home", label: "Home, kitchen or appliances" },
  { id: "beauty", label: "Beauty or personal care" },
  { id: "fashion", label: "Clothing, footwear or bags" },
  { id: "other", label: "Something else" },
] as const;

export type ProductId = (typeof productTypes)[number]["id"];

export function getChecks(products: ProductId[], ownBrand: boolean, imports: boolean) {
  const has = (...ids: ProductId[]) => ids.some((id) => products.includes(id));
  const checks: { title: string; why: string }[] = [];
  if (!products.length) return checks;

  if (has("food")) {
    checks.push({
      title: "FSSAI registration or licence",
      why: "Food businesses need one. The type depends on your turnover and what you do, including selling online.",
    });
  }
  if (has("electronics", "toys", "home", "fashion", "other")) {
    checks.push({
      title: "BIS certification",
      why: has("toys")
        ? "Toys are covered. The certificate is normally held by the manufacturer, so sellers need valid proof from them."
        : "Only notified products need it. We check your exact items against the current list.",
    });
  }
  if (has("beauty")) {
    checks.push({
      title: "Cosmetics licence proof",
      why: "The maker or importer normally holds this. We check what proof you should have on file.",
    });
  }
  if (ownBrand || imports) {
    checks.push({
      title: "EPR for plastic packaging",
      why: imports
        ? "Importers whose goods come in plastic packaging usually need to register."
        : "Brand owners can be covered. Some micro and small brands are exempt, so check before you apply.",
    });
    if (has("electronics", "toys", "home")) {
      checks.push({
        title: "EPR for e-waste and batteries",
        why: "This can apply if you import, or sell under your own brand, products that are electronic or contain batteries.",
      });
    }
  }
  checks.push({
    title: "Pack label check",
    why: imports
      ? "Pre-packed retail products need set details on the pack, including importer details and country of origin."
      : "Pre-packed retail products need set details on the pack, such as MRP, quantity and maker's details.",
  });
  return checks;
}
