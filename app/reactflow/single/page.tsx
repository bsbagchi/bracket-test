"use client"

import { useCallback, useState, useMemo, useEffect, useRef } from "react"
import { Background, ReactFlow, addEdge, ConnectionLineType, Panel, useNodesState, useEdgesState } from "@xyflow/react"
import dagre from "@dagrejs/dagre"

import "@xyflow/react/dist/style.css"

import { getTournamentMatches } from "../../components/initial-elements"
import { tournamentSizes } from "./data"

const dagreGraph = new dagre.graphlib.Graph().setDefaultEdgeLabel(() => ({}))

const nodeWidth = 200
const nodeHeight = 140

const getLayoutedElements = (nodes: any[], edges: any[], direction = "LR") => {
  const isHorizontal = direction === "LR"
  dagreGraph.setGraph({
    rankdir: direction,
    ranksep: 250, // Horizontal spacing between rounds
    nodesep: 100, // Vertical spacing between nodes
  })

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight })
  })

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target)
  })

  dagre.layout(dagreGraph)

  const newNodes = nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id)
    const newNode = {
      ...node,
      targetPosition: isHorizontal ? "left" : "top",
      sourcePosition: isHorizontal ? "right" : "bottom",
      position: {
        x: nodeWithPosition.x - nodeWidth / 2,
        y: nodeWithPosition.y - nodeHeight / 2,
      },
    }

    return newNode
  })

  return { nodes: newNodes, edges }
}

const TournamentBracket = () => {
  const [tournamentSize, setTournamentSize] = useState<'small' | 'medium' | 'large'>('small')
  const reactFlowInstance = useRef<any>(null)

  // Generate nodes and edges based on selected tournament size
  const { nodes: layoutedNodes, edges: layoutedEdges } = useMemo(() => {
    const tournamentMatches = getTournamentMatches(tournamentSize)
    
    // Find the maximum round number (final round)
    const maxRound = Math.max(...tournamentMatches.map(match => match.round))
    
    // Find the final match ID (the match with no nextMatchId)
    const finalMatchId = tournamentMatches.find(match => !match.nextMatchId)?.id

    // Create nodes for each match
    const nodes = tournamentMatches.map((match) => {
      const isFinalRound = match.round === maxRound
      
      return {
        id: match.id,
        type: "default",
        position: { x: 0, y: 0 }, // Will be positioned by Dagre
          data: {
            label: (
            <div className="bg-white border-2 rounded-lg p-3 min-w-[160px] text-center shadow-md">
              <div className={`text-xs font-semibold mb-2 ${isFinalRound ? "text-yellow-600" : "text-gray-600"}`}>
                {isFinalRound ? "FINAL" : `Round ${match.round}`}
              </div>
              <div className="space-y-1">
                <div
                  className={`p-2 rounded text-sm font-medium ${
                    match.round === 1
                      ? "bg-blue-100 text-blue-800"
                      : isFinalRound
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {match.player1}
                </div>
                <div className="text-gray-400 text-xs">vs</div>
                <div
                  className={`p-2 rounded text-sm font-medium ${
                    match.round === 1
                      ? "bg-blue-100 text-blue-800"
                      : isFinalRound
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {match.player2}
                    </div>
                  </div>
              </div>
            ),
          },
          style: {
          background: "transparent",
          border: "none",
        },
      }
    })

    // Create edges based on nextMatchId connections
    const edges = tournamentMatches
      .filter((match) => match.nextMatchId)
      .map((match) => ({
        id: `edge-${match.id}-${match.nextMatchId}`,
        source: match.id,
        target: match.nextMatchId!,
        type: "smoothstep",
        animated: true,
        style: {
          stroke: match.nextMatchId === finalMatchId ? "#f59e0b" : "#6b7280",
          strokeWidth: match.nextMatchId === finalMatchId ? 4 : 3,
        },
      }))

    return getLayoutedElements(nodes, edges, "LR")
  }, [tournamentSize])

  const [nodes, setNodes, onNodesChange] = useNodesState(layoutedNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(layoutedEdges)

  // Update nodes and edges when tournament size changes
  useEffect(() => {
    setNodes(layoutedNodes)
    setEdges(layoutedEdges)
  }, [layoutedNodes, layoutedEdges, setNodes, setEdges])

  const onConnect = useCallback(
    (params: any) =>
      setEdges((eds) => addEdge({ ...params, type: ConnectionLineType.SmoothStep, animated: true }, eds)),
    [setEdges],
  )


  return (
    <div className="w-full h-screen bg-gray-50">
        <ReactFlow
        ref={reactFlowInstance}
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
        connectionLineType={ConnectionLineType.SmoothStep}
          fitView
        fitViewOptions={{
          padding: 0.1,
          includeHiddenNodes: false,
          minZoom: 0.4,
          maxZoom: 1.5,
        }}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
      >
        <Panel position="top-right">
          <div className="flex gap-2">
            <button
              className={`px-3 py-2 rounded shadow-md text-sm font-medium ${
                tournamentSize === 'small' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-white hover:bg-gray-50'
              }`}
              onClick={() => setTournamentSize('small')}
            >
              Small
            </button>
            <button
              className={`px-3 py-2 rounded shadow-md text-sm font-medium ${
                tournamentSize === 'medium' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-white hover:bg-gray-50'
              }`}
              onClick={() => setTournamentSize('medium')}
            >
              Medium
            </button>
            <button
              className={`px-3 py-2 rounded shadow-md text-sm font-medium ${
                tournamentSize === 'large' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-white hover:bg-gray-50'
              }`}
              onClick={() => setTournamentSize('large')}
            >
              Large
            </button>
          </div>
        </Panel>
        <Background />
      </ReactFlow>

       {/* Tournament Info Panel */}
       <div className="absolute top-4 left-4 bg-white p-4 rounded-lg shadow-lg max-w-xs">
         <h2 className="text-xl font-bold text-gray-800 mb-2">Tournament Bracket</h2>
        <div className="text-sm text-gray-600 space-y-1">
           <p>
             <span className="font-medium">Size:</span> {tournamentSizes[tournamentSize].name}
           </p>
           <p>
             <span className="font-medium">Total Matches:</span> {tournamentSizes[tournamentSize].matches}
           </p>
           <p>
             <span className="font-medium">Rounds:</span> {tournamentSizes[tournamentSize].rounds}
           </p>
         </div>
        <div className="mt-3 text-xs text-gray-500">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-3 h-3 bg-blue-100 border border-blue-200 rounded"></div>
            <span>First Round</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yellow-100 border border-yellow-300 rounded"></div>
            <span>Final Match</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TournamentBracket
