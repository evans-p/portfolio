import { useId } from "react";
import { momento } from "./data";
import { describeLit } from "./momento";

const W = 190;
const H = 52;

// Where a line from a box centre towards (tx, ty) leaves the box.
function edgePoint(n, tx, ty) {
  const w = n.w ?? W;
  const dx = tx - n.x;
  const dy = ty - n.y;
  const sx = dx === 0 ? Infinity : (w / 2 + 6) / Math.abs(dx);
  const sy = dy === 0 ? Infinity : (H / 2 + 6) / Math.abs(dy);
  const s = Math.min(sx, sy);
  return [n.x + dx * s, n.y + dy * s];
}

// `service` names the nodes, edges and zone to light up.
export default function MomentoMap({ service }) {
  const titleId = useId();
  const litNodes = new Set(service.nodes);
  const litEdges = new Set(service.edges.map(([a, b]) => `${a}-${b}`));

  return (
    <>
      <MomentoLanes service={service} litNodes={litNodes} />
      <MomentoGraph service={service} litNodes={litNodes} litEdges={litEdges} titleId={titleId} />
    </>
  );
}

// Phone view: the system as four layers, lit the same way as the graph.
function MomentoLanes({ service, litNodes }) {
  return (
    <div className="lanes" role="img" aria-label={`Momento architecture. ${describeLit(service)}`}>
      {momento.lanes.map((lane) => (
        <div key={lane.name} className={lane.ids.every((id) => litNodes.has(id)) ? "lane on" : "lane"}>
          <p className="lane-name" aria-hidden="true">
            {lane.name}
          </p>
          <ul className="lane-boxes" aria-hidden="true">
            {lane.ids.map((id) => (
              <li key={id} className={litNodes.has(id) ? "lane-box picked" : "lane-box"}>
                {momento.nodes[id].label}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function MomentoGraph({ service, litNodes, litEdges, titleId }) {
  return (
    <svg className="map" viewBox="0 0 1000 400" role="img" aria-labelledby={titleId}>
      <title id={titleId}>{`Momento architecture. ${describeLit(service)}`}</title>
      <defs>
        <marker id="tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
          <path d="M1 1 L 9 5 L 1 9" fill="none" stroke="context-stroke" strokeWidth="1.6" strokeLinecap="round" />
        </marker>
      </defs>

      <g filter="url(#rough)">
        <rect className={service.zone ? "zone on" : "zone"} x="748" y="44" width="250" height="292" rx="18" />
        {momento.edges.map(([a, b]) => {
          const na = momento.nodes[a];
          const nb = momento.nodes[b];
          const [x1, y1] = edgePoint(na, nb.x, nb.y);
          const [x2, y2] = edgePoint(nb, na.x, na.y);
          const mx = (x1 + x2) / 2 + (y2 - y1) * 0.06;
          const my = (y1 + y2) / 2 - (x2 - x1) * 0.06;
          return (
            <path
              key={`${a}-${b}`}
              className={litEdges.has(`${a}-${b}`) ? "edge on" : "edge"}
              d={`M${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`}
              markerEnd="url(#tip)"
            />
          );
        })}
        {Object.entries(momento.nodes).map(([id, n]) => {
          const w = n.w ?? W;
          return (
            <rect
              key={id}
              className={`box ${n.kind} ${litNodes.has(id) ? "picked" : ""}`}
              x={n.x - w / 2}
              y={n.y - H / 2}
              width={w}
              height={H}
              rx="14"
            />
          );
        })}
      </g>

      <text className={service.zone ? "zone-name on" : "zone-name"} x="873" y="32" textAnchor="middle">
        observability
      </text>
      {Object.entries(momento.nodes).map(([id, n]) => (
        <text
          key={id}
          className={`label ${n.kind} ${litNodes.has(id) ? "picked" : ""}`}
          x={n.x}
          y={n.y}
          dy=".35em"
          textAnchor="middle"
        >
          {n.label}
        </text>
      ))}
    </svg>
  );
}
