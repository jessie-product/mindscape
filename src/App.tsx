import { useMemo, useState } from 'react'
import { ThoughtOrb } from './components/ThoughtOrb'
import { mindscapeDemoData } from './data/mindscapeDemoData'
import { personalityCareerDemoData } from './data/personalityCareerDemoData'
import './App.css'

type View = 'home' | 'dashboard'
type Locale = 'zh' | 'en'
type DemoId = 'career-grad' | 'personality-career'

type DemoData = {
  id: string
  title: string
  description: string
  createdAt: string
  sourceType: string
  sourceDescription: string
  tagCategoryMap: Record<string, string>
  categoryStyles: Record<
    string,
    { label: string; color: string; backgroundColor: string; borderColor: string }
  >
  nodes: Array<{
    id: string
    stage: string
    stageLabel: string
    title: string
    summary: string
    detail: string
    tags: string[]
    emotions: string[]
    importance: number
    suggestedQuestion: string
    position: { x: number; y: number }
  }>
  edges: Array<{
    id: string
    source: string
    target: string
    relationship: string
    label: string
  }>
}

type NodeItem = DemoData['nodes'][number]
type TagCategory = string

type PathMeta = {
  id: DemoId
  data: DemoData
  color: string
}

const mapPaddingX = 120
const mapPaddingY = 80

const pathMetas: PathMeta[] = [
  { id: 'career-grad', data: mindscapeDemoData, color: '#7dc5ff' },
  { id: 'personality-career', data: personalityCareerDemoData, color: '#b69bff' },
]

function App() {
  const [view, setView] = useState<View>('home')
  const [locale, setLocale] = useState<Locale>('zh')
  const [demoId, setDemoId] = useState<DemoId>('career-grad')
  const [chatText, setChatText] = useState('')
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)

  const activeData: DemoData = demoId === 'career-grad' ? mindscapeDemoData : personalityCareerDemoData

  const tagCategoryMap = useMemo(
    () => activeData.tagCategoryMap as Record<string, TagCategory>,
    [activeData],
  )

  const nodeById = useMemo(
    () => new Map(activeData.nodes.map((node) => [node.id, node])),
    [activeData],
  )

  const selectedNode = useMemo(
    () => (selectedNodeId ? nodeById.get(selectedNodeId) ?? null : null),
    [nodeById, selectedNodeId],
  )

  const formatEventLabel = (id: string, title: string) => {
    const match = id.match(/(\d+)(?!.*\d)/)
    const num = match ? match[1].padStart(2, '0') : '00'
    return `${num}_${title}`
  }

  const orbNodes = useMemo(() => {
    const allNodes = pathMetas.flatMap((p) => p.data.nodes)
    const minX = Math.min(...allNodes.map((node) => node.position.x))
    const maxX = Math.max(...allNodes.map((node) => node.position.x))
    const minY = Math.min(...allNodes.map((node) => node.position.y))
    const maxY = Math.max(...allNodes.map((node) => node.position.y))
    const rangeX = Math.max(1, maxX - minX)
    const rangeY = Math.max(1, maxY - minY)

    return pathMetas.flatMap((path, pathIndex) =>
      path.data.nodes.map((node, index) => {
        const nx = ((node.position.x - minX) / rangeX) * 2 - 1
        const ny = ((node.position.y - minY) / rangeY) * 2 - 1
        const z = Math.sin((index + 1 + pathIndex * 0.7) * 1.15) * 0.72
        return {
          id: node.id,
          title: node.title,
          shortLabel: formatEventLabel(node.id, node.title),
          pathId: path.id,
          pathColor: path.color,
          x: nx * 0.9,
          y: ny * 0.8,
          z,
        }
      }),
    )
  }, [])

  const orbEdges = useMemo(
    () =>
      pathMetas.flatMap((path) =>
        path.data.edges.map((edge) => ({
          ...edge,
          pathId: path.id,
          pathColor: path.color,
        })),
      ),
    [],
  )

  const usedTags = useMemo(() => new Set(activeData.nodes.flatMap((node) => node.tags)), [activeData])

  const groupedTags = useMemo(() => {
    const groups = new Map<TagCategory, string[]>()

    ;(Object.keys(activeData.categoryStyles) as TagCategory[]).forEach((category) => {
      groups.set(category, [])
    })

    for (const tag of usedTags) {
      const category = tagCategoryMap[tag]
      if (!category) continue
      groups.get(category)?.push(tag)
    }

    for (const [key, tags] of groups.entries()) {
      groups.set(key, tags.sort((a, b) => a.localeCompare(b, 'zh-Hant')))
    }

    return groups
  }, [usedTags, tagCategoryMap, activeData])

  const getTagStyle = (tag: string) => {
    const category = tagCategoryMap[tag]
    if (!category) {
      return {
        color: '#c8d5ea',
        backgroundColor: 'rgba(160,170,190,0.14)',
        borderColor: 'rgba(160,170,190,0.36)',
      }
    }
    return activeData.categoryStyles[category]
  }

  const isNodeDimmed = (node: NodeItem) => {
    if (!selectedTag) return false
    return !node.tags.includes(selectedTag)
  }

  const mapWidth = Math.max(...activeData.nodes.map((node) => node.position.x)) + mapPaddingX * 2
  const mapHeight = Math.max(...activeData.nodes.map((node) => node.position.y)) + mapPaddingY * 2

  const copy = locale === 'zh'
    ? {
        home: '主畫面',
        dashboard: 'Dashboard',
        hint: '拖曳旋轉，點擊節點可高亮相關路徑',
        chatPlaceholder: '輸入你今天的思考或煩惱...',
        start: '開始整理',
        clear: 'Clear',
        tagFilter: 'Tag Filter',
        careerGrad: 'Career to Grad School Path',
        personalityCareer: 'Personality to Career Fit Path',
      }
    : {
        home: 'Home',
        dashboard: 'Dashboard',
        hint: 'Drag to rotate, click a node to highlight related path',
        chatPlaceholder: 'Type what you are thinking or struggling with today...',
        start: 'Start Organizing',
        clear: 'Clear',
        tagFilter: 'Tag Filter',
        careerGrad: 'Career to Grad School Path',
        personalityCareer: 'Personality to Career Fit Path',
      }

  const switchDataset = (next: DemoId) => {
    setDemoId(next)
    setSelectedNodeId(null)
    setSelectedTag(null)
  }

  return (
    <main className="mindscapePage">
      <header className="topBar">
        <p className="brand">Mindscape</p>
        <div className="topActions">
          <button type="button" className="navBtn" onClick={() => setView('dashboard')}>
            {copy.dashboard}
          </button>
          <button
            type="button"
            className="navBtn"
            onClick={() => setLocale((prev) => (prev === 'zh' ? 'en' : 'zh'))}
          >
            {locale === 'zh' ? 'EN' : '中'}
          </button>
        </div>
      </header>

      {view === 'home' ? (
        <section className="homeScene">
          <div className="orbCenterWrap">
            <p className="sceneHint">{copy.hint}</p>
            <ThoughtOrb
              nodes={orbNodes}
              edges={orbEdges}
              selectedNodeId={selectedNodeId}
              onNodeSelect={setSelectedNodeId}
            />
          </div>
          <div className="chatDock">
            <input
              type="text"
              value={chatText}
              onChange={(event) => setChatText(event.target.value)}
              placeholder={copy.chatPlaceholder}
            />
            <button type="button" className="primaryBtn">{copy.start}</button>
          </div>
        </section>
      ) : null}

      {view === 'dashboard' ? (
        <section className="dashboardPage">
          <div className="dashTop">
            <button type="button" className="navBtn" onClick={() => setView('home')}>
              {copy.home}
            </button>
          </div>

          <div className="datasetSwitch">
            <button
              type="button"
              className={`navBtn ${demoId === 'career-grad' ? 'active' : ''}`}
              onClick={() => switchDataset('career-grad')}
            >
              {copy.careerGrad}
            </button>
            <button
              type="button"
              className={`navBtn ${demoId === 'personality-career' ? 'active' : ''}`}
              onClick={() => switchDataset('personality-career')}
            >
              {copy.personalityCareer}
            </button>
          </div>

          <section className="tagFilters">
            <div className="filterHeadRow">
              <h2>{copy.tagFilter}</h2>
              <button
                type="button"
                className="clearTagButton"
                onClick={() => setSelectedTag(null)}
                disabled={!selectedTag}
              >
                {copy.clear}
              </button>
            </div>
            <div className="filterGroups">
              {(Object.keys(activeData.categoryStyles) as TagCategory[]).map((category) => {
                const style = activeData.categoryStyles[category]
                const tags = groupedTags.get(category) ?? []
                if (tags.length === 0) return null

                return (
                  <section key={category} className="filterGroup">
                    <p className="groupLabel" style={{ color: style.color }}>
                      {style.label}
                    </p>
                    <div className="tagRow">
                      {tags.map((tag) => {
                        const active = selectedTag === tag
                        return (
                          <button
                            key={tag}
                            type="button"
                            className={`tagChip ${active ? 'active' : ''}`}
                            style={{
                              color: style.color,
                              backgroundColor: style.backgroundColor,
                              borderColor: style.borderColor,
                            }}
                            onClick={() => setSelectedTag((prev) => (prev === tag ? null : tag))}
                          >
                            {tag}
                          </button>
                        )
                      })}
                    </div>
                  </section>
                )
              })}
            </div>
          </section>

          <section className="mapSection">
            <div className="mapScroller">
              <div className="mapCanvas" style={{ width: mapWidth, height: mapHeight }}>
                <svg className="edgeLayer" width={mapWidth} height={mapHeight} aria-hidden="true">
                  {activeData.edges.map((edge) => {
                    const source = nodeById.get(edge.source)
                    const target = nodeById.get(edge.target)
                    if (!source || !target) return null

                    const dimmed = Boolean(
                      selectedTag &&
                        (!source.tags.includes(selectedTag) || !target.tags.includes(selectedTag)),
                    )

                    return (
                      <line
                        key={edge.id}
                        x1={source.position.x + mapPaddingX}
                        y1={source.position.y + mapPaddingY}
                        x2={target.position.x + mapPaddingX}
                        y2={target.position.y + mapPaddingY}
                        className={dimmed ? 'edge dimmed' : 'edge'}
                      />
                    )
                  })}
                </svg>

                {activeData.nodes.map((node) => {
                  const dimmed = isNodeDimmed(node)
                  const active = node.id === selectedNodeId

                  return (
                    <button
                      key={node.id}
                      type="button"
                      className={`pathNode ${active ? 'active' : ''} ${dimmed ? 'dimmed' : ''}`}
                      style={{
                        left: node.position.x + mapPaddingX,
                        top: node.position.y + mapPaddingY,
                      }}
                      onClick={() => setSelectedNodeId(node.id)}
                    >
                      <p className="nodeStage">{node.stageLabel}</p>
                      <h3>{node.title}</h3>
                      <div className="nodeTagsPreview">
                        {node.tags.slice(0, 3).map((tag) => {
                          const style = getTagStyle(tag)
                          return (
                            <span
                              key={tag}
                              className="miniTag"
                              style={{
                                color: style.color,
                                backgroundColor: style.backgroundColor,
                                borderColor: style.borderColor,
                              }}
                            >
                              {tag}
                            </span>
                          )
                        })}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </section>

          {selectedNode ? (
            <aside className="detailPanel">
              <p className="detailStage">{selectedNode.stageLabel}</p>
              <h2>{selectedNode.title}</h2>
              <p className="detailSummary">{selectedNode.summary}</p>
              <p className="detailText">{selectedNode.detail}</p>

              <section className="detailBlock">
                <h3>Tags</h3>
                <div className="tagRow">
                  {selectedNode.tags.map((tag) => {
                    const style = getTagStyle(tag)
                    return (
                      <span
                        key={tag}
                        className="tagChip static"
                        style={{
                          color: style.color,
                          backgroundColor: style.backgroundColor,
                          borderColor: style.borderColor,
                        }}
                      >
                        {tag}
                      </span>
                    )
                  })}
                </div>
              </section>

              <section className="detailBlock">
                <h3>Emotions</h3>
                <p>{selectedNode.emotions.join('、')}</p>
              </section>

              <section className="detailBlock twoCol">
                <div>
                  <h3>Importance</h3>
                  <p>{selectedNode.importance} / 5</p>
                </div>
                <div>
                  <h3>Suggested Question</h3>
                  <p>{selectedNode.suggestedQuestion}</p>
                </div>
              </section>
            </aside>
          ) : null}
        </section>
      ) : null}
    </main>
  )
}

export default App
