"use client"

import React, { useState } from 'react';
import { 
  Table as TableIcon, 
  Activity,
  Users,
  Code
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

// Reusing schemas and helpers from previous implementation
// const SCHEMAS = {
//   sales: { 
//     label: 'Sales Data', 
//     icon: Activity, 
//     fields: ['id', 'date', 'region', 'product', 'amount', 'units', 'customer_segment'] 
//   },
//   marketing: { 
//     label: 'Marketing Campaigns', 
//     icon: Users, 
//     fields: ['campaign_id', 'channel', 'impressions', 'clicks', 'conversions', 'spend', 'roi'] 
//   },
//   inventory: { 
//     label: 'Inventory Levels', 
//     icon: TableIcon, 
//     fields: ['sku', 'product_name', 'category', 'stock_level', 'reorder_point', 'supplier'] 
//   }
// };

const generateData = (type: string, count = 5) => {
  // ... (Same data generation logic as before, simplified for brevity)
  if (type === 'sales') return Array.from({ length: count }).map((_, i) => ({
    id: `ORD-${202400+i}`, date: '2023-10-24', region: 'North', product: 'Widget A', amount: 500, units: 10, customer_segment: 'SMB'
  }));
  return [];
};

type ElementType = 'header' | 'text' | 'table' | 'chart' | 'stats' | 'image';

interface ReportElement {
  id: string;
  type: ElementType;
  title?: string;
  subtitle?: string;
  content?: string;
  dataSource?: string;
  limit?: number;
  timeRange?: string;
  selectedFields?: string[];
  chartType?: 'bar' | 'line' | 'area';
  xAxis?: string;
  yAxis?: string;
  url?: string;
}

export default function ReportBuilder({ data }: { data?: { elements?: ReportElement[] } }) {
  const [reportElements, setReportElements] = useState<ReportElement[]>(data?.elements || [
    { id: 'header-1', type: 'header', title: 'Executive Summary', subtitle: 'Performance Overview' },
    { id: 'chart-1', type: 'chart', title: 'Revenue', dataSource: 'sales', chartType: 'bar', xAxis: 'region', yAxis: 'amount' }
  ]);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const [showJson, setShowJson] = useState(false);

  // ... (Reuse render logic, simplified for artifact window context)
  
  const renderPropertiesPanel = () => {
    const element = reportElements.find(el => el.id === selectedElementId);
    if (!element) return <div className="text-muted-foreground text-sm italic p-4 text-center">Select an element to edit properties</div>;

    return (
      <div className="space-y-4 p-4 bg-background border-l w-64 shrink-0 overflow-y-auto">
        <div className="font-bold text-xs uppercase text-muted-foreground">Properties</div>
        {/* Simplified properties for demo */}
        <div>
          <label className="text-xs font-bold block mb-1">Title</label>
          <Input 
            value={element.title || ''} 
            onChange={(e) => {
              setReportElements(reportElements.map(el => el.id === element.id ? { ...el, title: e.target.value } : el));
            }}
          />
        </div>
        
        <Button variant="outline" size="sm" className="w-full mt-4" onClick={() => setShowJson(!showJson)}>
          <Code className="mr-2 h-4 w-4" /> {showJson ? 'Hide JSON' : 'View JSON'}
        </Button>
        {showJson && (
          <textarea readOnly className="w-full h-32 text-[10px] font-mono p-1 bg-muted mt-2" value={JSON.stringify(element, null, 2)} />
        )}
      </div>
    );
  };

  const renderPageElement = (element: ReportElement) => {
    const isSelected = selectedElementId === element.id;
    // const mockData = generateData(element.dataSource || 'sales', 5);

    return (
      <div 
        key={element.id}
        onClick={(e) => { e.stopPropagation(); setSelectedElementId(element.id); }}
        className={cn(
          "relative mb-4 border rounded-lg transition-all cursor-pointer",
          isSelected ? "ring-2 ring-primary border-primary" : "hover:border-primary/50 border-transparent"
        )}
      >
        <div className="bg-white p-4 rounded-lg shadow-sm min-h-[60px]">
          {element.type === 'header' && (
            <div className="text-center border-b-2 border-primary pb-2 mb-2">
              <h1 className="text-xl font-bold text-slate-900">{element.title}</h1>
              <p className="text-slate-500 text-xs">{element.subtitle}</p>
            </div>
          )}
          {element.type === 'chart' && (
             <div className="h-32 bg-slate-50 flex items-center justify-center text-slate-400 text-xs">
               [Chart: {element.title}]
             </div>
          )}
          {/* Add other renderers as needed */}
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-full">
      <div className="flex-1 bg-muted/20 p-8 overflow-y-auto flex justify-center" onClick={() => setSelectedElementId(null)}>
        <div className="w-full max-w-[210mm] bg-white shadow-sm min-h-[500px] p-8">
           {reportElements.map(el => renderPageElement(el))}
        </div>
      </div>
      {selectedElementId && renderPropertiesPanel()}
    </div>
  );
}