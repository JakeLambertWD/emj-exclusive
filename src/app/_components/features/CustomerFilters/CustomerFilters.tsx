import { getFilterOptions } from "@/server/customers/get-filter-options";
import { CustomerFilterSelects } from "./CustomerFilterSelects";

export async function CustomerFilters() {
  const staff = await getFilterOptions();

  return <CustomerFilterSelects staff={staff} />;
}
