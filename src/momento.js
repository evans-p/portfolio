import { momento } from "./data";

const label = (id) => momento.nodes[id].label;

function joinNames(names) {
  if (names.length < 2) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}

// Text alternative for the map: what the selected service lights up.
export function describeLit(service) {
  return `Highlighted for ${service.name}: ${joinNames(service.nodes.map(label))}.`;
}
