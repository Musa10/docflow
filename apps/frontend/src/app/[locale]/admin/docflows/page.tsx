"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

type Flow = {
  id: string;
  name: string;
  doc_type: string;
  description: string | null;
};

export default function DocflowsPage() {
  const [flows, setFlows] = useState<Flow[]>([]);
  const router = useRouter();

  const fetchFlows = async () => {
    const { data, error } = await supabase
      .from("docflows")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) console.error(error);
    else setFlows(data);
  };

  useEffect(() => {
    fetchFlows();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this flow?")) return;
    const { error } = await supabase.from("docflows").delete().eq("id", id);
    if (error) console.error(error);
    else setFlows((prev) => prev.filter((f) => f.id !== id));
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold">Docflows</h1>
        <Button onClick={() => router.push("/admin/docflows/create")}>
          + Add Flow
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Document Type</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {flows.map((flow) => (
            <TableRow key={flow.id}>
              <TableCell>{flow.name}</TableCell>
              <TableCell>{flow.doc_type}</TableCell>
              <TableCell>{flow.description}</TableCell>
              <TableCell className="space-x-2">
                <Button
                  size="sm"
                  onClick={() => router.push(`/admin/docflows/${flow.id}/edit`)}
                >
                  Edit
                </Button>
                <Button size="sm" variant="destructive" onClick={() => handleDelete(flow.id)}>
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
