"use client";

import React from "react";
import { Handle, Position } from "react-flow-renderer";

interface StageNodeProps {
  data: {
    label: string;
    color?: string;
    onChangeLabel: (newLabel: string) => void;
    onChangeColor?: (newColor: string) => void;
  };
}

export const StageNode = ({ data }: StageNodeProps) => {
  return (
    <div
      className="p-2 rounded border cursor-pointer shadow"
      style={{ backgroundColor: data.color || "#fff", minWidth: 120 }}
    >
      {/* Node Label Editable */}
      <input
        value={data.label}
        onChange={(e) => data.onChangeLabel(e.target.value)}
        className="bg-transparent border-none outline-none w-full text-sm font-medium"
      />

      {/* Optional color picker */}
      {data.onChangeColor && (
        <input
          type="color"
          value={data.color || "#ffffff"}
          onChange={(e) => data.onChangeColor!(e.target.value)}
          className="mt-1 w-full h-6 border-none p-0 cursor-pointer"
        />
      )}

      {/* Handles for edges */}
      <Handle type="source" position={Position.Right} />
      <Handle type="target" position={Position.Left} />
    </div>
  );
};
