"use client";

import React, { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase/client";
import ReactFlow, {
  Node,
  Edge,
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  OnNodesChange,
  OnEdgesChange,
  Connection,
} from "react-flow-renderer";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { StageNode } from "@/components/shared/StageNode";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface EditFlowClientProps {
  flowId: string; // receive flowId directly
}

export default function EditFlowClient({ flowId }: EditFlowClientProps) {
  const router = useRouter();
  const [flowName, setFlowName] = useState("");
  const [docType, setDocType] = useState("");
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const fetchFlow = async () => {
      const { data: flowData } = await supabase
        .from("docflows")
        .select("*")
        .eq("id", flowId)
        .single();
      if (!flowData) return;

      setFlowName(flowData.name);
      setDocType(flowData.doc_type);

      const { data: nodesData } = await supabase.from("flow_nodes").select("*").eq("flow_id", flowId);
      const { data: edgesData } = await supabase.from("flow_edges").select("*").eq("flow_id", flowId);

      setNodes(
        nodesData.map((n: any) => ({
          id: n.id,
          position: n.position,
          data: {
            label: n.label,
            color: n.color,
            onChangeLabel: (newLabel: string) => {
              setNodes((nds) =>
                nds.map((node) => (node.id === n.id ? { ...node, data: { ...node.data, label: newLabel } } : node))
              );
            },
            onChangeColor: (newColor: string) => {
              setNodes((nds) =>
                nds.map((node) => (node.id === n.id ? { ...node, data: { ...node.data, color: newColor } } : node))
              );
            },
          },
        }))
      );

      setEdges(edgesData.map((e: any) => ({ id: e.id, source: e.source_node, target: e.target_node, label: e.label })));
    };

    fetchFlow();
  }, [flowId]);

  const onNodesChange: OnNodesChange = (changes) => setNodes((nds) => applyNodeChanges(changes, nds));
  const onEdgesChange: OnEdgesChange = (changes) => setEdges((eds) => applyEdgeChanges(changes, eds));
  const onConnect = (connection: Connection) => setEdges((eds) => addEdge(connection, eds));

  const handleAddNode = () => {
    const id = `${nodes.length + 1}`;
    setNodes([
      ...nodes,
      {
        id,
        type: "stageNode",
        position: { x: Math.random() * 400, y: Math.random() * 400 },
        data: {
          label: `Stage ${nodes.length + 1}`,
          color: "#a5f3fc",
          onChangeLabel: (newLabel: string) => {
            setNodes((nds) =>
              nds.map((n) => (n.id === id ? { ...n, data: { ...n.data, label: newLabel } } : n))
            );
          },
          onChangeColor: (newColor: string) => {
            setNodes((nds) =>
              nds.map((n) => (n.id === id ? { ...n, data: { ...n.data, color: newColor } } : n))
            );
          },
        },
      },
    ]);
  };

  const handleSave = async () => {
    // Update flow info
    await supabase.from("docflows").update({ name: flowName, doc_type: docType }).eq("id", flowId);

    // Update nodes (upsert)
    const nodesInsert = nodes.map((n) => ({
      id: n.id,
      flow_id: flowId,
      label: n.data.label,
      position: n.position,
      color: n.data.color,
    }));
    await supabase.from("flow_nodes").upsert(nodesInsert);

    // Update edges (upsert)
    const edgesInsert = edges.map((e) => ({
      id: e.id,
      flow_id: flowId,
      source_node: e.source,
      target_node: e.target,
      label: e.label || null,
    }));
    await supabase.from("flow_edges").upsert(edgesInsert);

    setShowSuccess(true);
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">Edit Flow</h1>

      <div className="flex gap-2 mb-4">
        <input
          placeholder="Flow Name"
          value={flowName}
          onChange={(e) => setFlowName(e.target.value)}
          className="border rounded p-2 flex-1"
        />
        <input
          placeholder="Document Type"
          value={docType}
          onChange={(e) => setDocType(e.target.value)}
          className="border rounded p-2 flex-1"
        />
        <Button onClick={handleAddNode}>+ Add Stage</Button>
      </div>

      <div className="flex gap-2 mb-4">
        <Button onClick={handleSave} variant="secondary">
          Save Flow
        </Button>
        <Button variant="outline" onClick={() => router.push("/admin/docflows")}>
          Cancel
        </Button>
      </div>

      <div className="h-[500px] border rounded mb-4">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={{ stageNode: StageNode }}
          fitView
        />
      </div>

      {/* Success Dialog */}
      <Dialog open={showSuccess} onOpenChange={(open) => setShowSuccess(open)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Flow Updated Successfully!</DialogTitle>
          </DialogHeader>
          <div className="mt-4 flex justify-end">
            <Button onClick={() => router.push("/admin/docflows")}>OK</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
