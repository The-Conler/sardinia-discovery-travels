import { writeFileSync } from "node:fs";
import { publicCatalog } from "../app/destinations/experienceModel.ts";

const catalog = publicCatalog();
writeFileSync("data/experiences-public.json", JSON.stringify(catalog) + "\n");
console.log("wrote data/experiences-public.json");
