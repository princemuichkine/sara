import { fetchAllowlist } from "../lib/fetch-sources.mjs";

const results = await fetchAllowlist();
console.log(JSON.stringify(results, null, 2));
