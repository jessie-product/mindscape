import { useEffect, useMemo, useRef, useState } from 'react'

type OrbNode = {
  id: string
  title: string
  shortLabel: string
  pathId: string
  pathColor: string
  x: number
  y: number
  z: number
}

type OrbEdge = {
  id: string
  source: string
  target: string
  pathId: string
  pathColor: string
}

type Props = {
  nodes: OrbNode[]
  edges: OrbEdge[]
  selectedNodeId: string | null
  onNodeSelect: (id: string) => void
}

type ProjectedNode = {
  id: string
  title: string
  shortLabel: string
  pathId: string
  pathColor: string
  left: number
  top: number
  size: number
  opacity: number
  zIndex: number
}

function rotateX(y: number, z: number, angle: number) {
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  return { y: y * cos - z * sin, z: y * sin + z * cos }
}

function rotateY(x: number, z: number, angle: number) {
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  return { x: x * cos + z * sin, z: -x * sin + z * cos }
}

export function ThoughtOrb({
  nodes,
  edges,
  selectedNodeId,
  onNodeSelect,
}: Props) {
  const [rotation, setRotation] = useState({ x: 0.42, y: -0.24 })
  const [zoom, setZoom] = useState(1)
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null)
  const velocityRef = useRef({ x: 0, y: 0 })
  const targetZoomRef = useRef(1)
  const dragRef = useRef<{ active: boolean; x: number; y: number }>({
    active: false,
    x: 0,
    y: 0,
  })

  useEffect(() => {
    let rafId = 0
    let active = true

    const tick = () => {
      if (!active) return

      if (!dragRef.current.active) {
        const vx = velocityRef.current.x * 0.94
        const vy = velocityRef.current.y * 0.94
        velocityRef.current = { x: vx, y: vy }

        if (Math.abs(vx) > 0.0001 || Math.abs(vy) > 0.0001) {
          setRotation((prev) => ({ x: prev.x + vx, y: prev.y + vy }))
        }
      }

      setZoom((prev) => {
        const next = prev + (targetZoomRef.current - prev) * 0.18
        return Math.abs(next - prev) < 0.0001 ? prev : next
      })

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      active = false
      cancelAnimationFrame(rafId)
    }
  }, [])

  const projectedById = useMemo(() => {
    const map = new Map<string, ProjectedNode>()

    for (const node of nodes) {
      const ry = rotateY(node.x, node.z, rotation.y)
      const rx = rotateX(node.y, ry.z, rotation.x)
      const depth = (rx.z + 1) / 2
      const scale = 0.68 + depth * 0.72

      map.set(node.id, {
        id: node.id,
        title: node.title,
        shortLabel: node.shortLabel,
        pathId: node.pathId,
        pathColor: node.pathColor,
        left: 50 + ry.x * 38 * zoom,
        top: 50 + rx.y * 35 * zoom,
        size: (8 + scale * 10) * zoom,
        opacity: 0.35 + depth * 0.65,
        zIndex: Math.round((depth + 1.8) * 100),
      })
    }

    return map
  }, [nodes, rotation, zoom])

  const projectedSorted = useMemo(
    () => Array.from(projectedById.values()).sort((a, b) => a.zIndex - b.zIndex),
    [projectedById],
  )

  const handlePointerDown = (clientX: number, clientY: number) => {
    dragRef.current = { active: true, x: clientX, y: clientY }
  }

  const handlePointerMove = (clientX: number, clientY: number) => {
    if (!dragRef.current.active) return

    const dx = clientX - dragRef.current.x
    const dy = clientY - dragRef.current.y

    setRotation((prev) => ({
      x: prev.x + dy * 0.0075,
      y: prev.y + dx * 0.0075,
    }))
    velocityRef.current = { x: dy * 0.00075, y: dx * 0.00075 }

    dragRef.current.x = clientX
    dragRef.current.y = clientY
  }

  const endDrag = () => {
    dragRef.current.active = false
  }

  const activePathId = hoveredNodeId
    ? nodes.find((node) => node.id === hoveredNodeId)?.pathId ?? null
    : null

  const highlightedNodeIds = useMemo(() => {
    if (!hoveredNodeId) return new Set<string>()
    const highlighted = new Set<string>()
    const queue = [hoveredNodeId]
    while (queue.length > 0) {
      const current = queue.shift()
      if (!current || highlighted.has(current)) continue
      highlighted.add(current)
      for (const edge of edges) {
        if (activePathId && edge.pathId !== activePathId) continue
        if (edge.source === current && !highlighted.has(edge.target)) queue.push(edge.target)
        if (edge.target === current && !highlighted.has(edge.source)) queue.push(edge.source)
      }
    }
    return highlighted
  }, [hoveredNodeId, edges, activePathId])

  const highlightedEdgeIds = useMemo(() => {
    if (!hoveredNodeId) return new Set<string>()
    const highlighted = new Set<string>()
    for (const edge of edges) {
      if (activePathId && edge.pathId !== activePathId) continue
      if (highlightedNodeIds.has(edge.source) && highlightedNodeIds.has(edge.target)) {
        highlighted.add(edge.id)
      }
    }
    return highlighted
  }, [hoveredNodeId, edges, activePathId, highlightedNodeIds])

  return (
    <div
      className="orbStage"
      onMouseDown={(event) => handlePointerDown(event.clientX, event.clientY)}
      onMouseMove={(event) => handlePointerMove(event.clientX, event.clientY)}
      onMouseUp={endDrag}
      onMouseLeave={endDrag}
      onTouchStart={(event) => {
        const touch = event.touches[0]
        if (!touch) return
        handlePointerDown(touch.clientX, touch.clientY)
      }}
      onTouchMove={(event) => {
        const touch = event.touches[0]
        if (!touch) return
        handlePointerMove(touch.clientX, touch.clientY)
      }}
      onTouchEnd={endDrag}
      onWheel={(event) => {
        event.preventDefault()
        const delta = event.deltaY > 0 ? -0.08 : 0.08
        targetZoomRef.current = Math.max(0.65, Math.min(2.1, targetZoomRef.current + delta))
      }}
      role="application"
      aria-label="3D thought map"
    >
      <svg className="orbEdges" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {edges.map((edge) => {
          const source = projectedById.get(edge.source)
          const target = projectedById.get(edge.target)
          if (!source || !target) return null

          const active = highlightedEdgeIds.has(edge.id)
          return (
            <line
              key={edge.id}
              x1={source.left}
              y1={source.top}
              x2={target.left}
              y2={target.top}
              className={active ? 'orbEdge active' : 'orbEdge'}
              style={active ? { stroke: edge.pathColor, opacity: 0.95 } : undefined}
            />
          )
        })}
      </svg>

      <div className="orbHalo" aria-hidden="true" />
      {projectedSorted.map((node) => {
        const active = highlightedNodeIds.has(node.id)
        const selected = selectedNodeId === node.id

        return (
          <div
            key={node.id}
            className={`orbPointWrap ${active ? 'active' : ''} ${selected ? 'selected' : ''}`}
            style={{
              left: `${node.left}%`,
              top: `${node.top}%`,
              opacity: node.opacity,
              zIndex: node.zIndex,
            }}
          >
            <button
              type="button"
              className={`orbNode ${active ? 'active' : ''} ${selected ? 'selected' : ''}`}
              style={{
                width: `${node.size}px`,
                height: `${node.size}px`,
                ['--path-color' as string]: node.pathColor,
              }}
              title={node.title}
              onClick={() => onNodeSelect(node.id)}
              onMouseEnter={() => setHoveredNodeId(node.id)}
              onMouseLeave={() => setHoveredNodeId(null)}
              aria-label={node.title}
            />
            <span
              className={`orbNodeLabel ${active ? 'active' : ''}`}
              style={{
                fontSize: `${Math.max(9, 11 * zoom)}px`,
                ['--path-color' as string]: node.pathColor,
              }}
            >
              {node.shortLabel}
            </span>
          </div>
        )
      })}
    </div>
  )
}
