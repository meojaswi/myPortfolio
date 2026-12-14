import type { DiagramNode } from '../data/content'

/** Top-to-bottom flow. Nodes in the same stage sit side by side. */
export default function ArchitectureDiagram({ stages }: { stages: DiagramNode[][] }) {
  return (
    <ol className="diagram">
      {stages.map((nodes) => (
        <li key={nodes[0].name} className="flex flex-col gap-3 sm:flex-row">
          {nodes.map((node) => (
            <div key={node.name} className="flex-1 rounded-lg border border-edge bg-surface px-4 py-3 text-center">
              <p className="font-semibold text-heading">{node.name}</p>
              <p className="text-[0.9375rem]">{node.note}</p>
            </div>
          ))}
        </li>
      ))}
    </ol>
  )
}
