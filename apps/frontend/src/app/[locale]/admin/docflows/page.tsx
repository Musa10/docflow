'use client'

import ReactFlow, { Edge, Node } from 'react-flow-renderer'

import React, { useState } from 'react'

import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

type Flow = {
  id: string
  name: string
  description: string
  nodes: Node[]
  edges: Edge[]
}

// Static sample data
const initialFlows: Flow[] = [
  {
    id: 'flow-1',
    name: 'Flow 1',
    description: 'First sample flow',
    nodes: [
      { id: '1', type: 'input', data: { label: 'Start' }, position: { x: 0, y: 0 } },
      { id: '2', data: { label: 'Step 1' }, position: { x: 200, y: 0 } },
      { id: '3', type: 'output', data: { label: 'End' }, position: { x: 400, y: 0 } },
    ],
    edges: [
      { id: 'e1-2', source: '1', target: '2' },
      { id: 'e2-3', source: '2', target: '3' },
    ],
  },
]

export default function DocflowsPage() {
  const [flows, setFlows] = useState<Flow[]>(initialFlows)
  const [expandedFlowId, setExpandedFlowId] = useState<string | null>(null)
  const [addingNew, setAddingNew] = useState(false)

  const handleAddFlow = () => {
    const newFlow: Flow = {
      id: `flow-${flows.length + 1}`,
      name: `New Flow ${flows.length + 1}`,
      description: 'New flow description',
      nodes: [
        { id: '1', type: 'input', data: { label: 'Start' }, position: { x: 0, y: 0 } },
        { id: '2', type: 'output', data: { label: 'End' }, position: { x: 200, y: 0 } },
      ],
      edges: [{ id: 'e1-2', source: '1', target: '2' }],
    }
    setFlows([...flows, newFlow])
    setExpandedFlowId(newFlow.id)
    setAddingNew(true)
  }

  const handleSaveFlow = () => {
    // TODO: save to backend (Supabase)
    setAddingNew(false)
    setExpandedFlowId(null)
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">Docflows</h1>

      <Button className="mb-4" onClick={handleAddFlow}>
        + Add Flow
      </Button>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {flows.map((flow) => (
            <React.Fragment key={flow.id}>
              <TableRow>
                <TableCell>{flow.name}</TableCell>
                <TableCell>{flow.description}</TableCell>
                <TableCell>
                  <Button
                    size="sm"
                    onClick={() => setExpandedFlowId(expandedFlowId === flow.id ? null : flow.id)}
                  >
                    {expandedFlowId === flow.id ? 'Close' : 'Edit'}
                  </Button>
                </TableCell>
              </TableRow>

              {expandedFlowId === flow.id && (
                <TableRow>
                  <TableCell colSpan={3}>
                    <div className="h-96 border rounded">
                      <ReactFlow
                        nodes={flow.nodes}
                        edges={flow.edges}
                        fitView
                        style={{ width: '100%', height: '100%' }}
                      />
                    </div>
                    {addingNew && (
                      <Button variant="secondary" className="mt-2" onClick={handleSaveFlow}>
                        Save Flow
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              )}
            </React.Fragment>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
