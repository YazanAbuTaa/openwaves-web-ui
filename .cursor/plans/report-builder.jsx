import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Plus, 
  Trash2, 
  MoveUp, 
  MoveDown, 
  Settings, 
  Download, 
  Printer, 
  Layout, 
  Type, 
  Table as TableIcon, 
  BarChart3, 
  Image as ImageIcon,
  AlertTriangle,
  Server,
  MapPin,
  Camera,
  CheckCircle,
  Clock,
  ChevronDown,
  X,
  GripVertical,
  Eye,
  EyeOff,
  UploadCloud,
  Calendar,
  Video,
  Activity,
  Users,
  Wifi,
  Battery
} from 'lucide-react';

// --- MOCK DATA GENERATORS ---

const SCHEMAS = {
  alarms: { 
    label: 'Alarm Events', 
    icon: AlertTriangle, 
    fields: ['id', 'timestamp', 'severity', 'message', 'status', 'site_id', 'response_time_sec'] 
  },
  health: { 
    label: 'Camera & Tower Health', 
    icon: Activity, 
    fields: ['device_id', 'type', 'site_location', 'status', 'battery_level', 'signal_strength_dbm', 'temp_celsius'] 
  },
  operators: { 
    label: 'SOC Operator Performance', 
    icon: Users, 
    fields: ['operator_id', 'name', 'shift', 'alarms_closed', 'avg_ack_time_sec', 'escalations', 'audit_score'] 
  },
  cameras: {
    label: 'Camera Feeds',
    icon: Video,
    fields: ['camera_id', 'name', 'type', 'device_model', 'site', 'customer', 'zone', 'status']
  }
};

const TIME_RANGES = [
  { label: 'Last 24 Hours', value: 'last_24h' },
  { label: 'Today (Since Midnight)', value: 'today' },
  { label: 'Yesterday', value: 'yesterday' },
  { label: 'Last 7 Days', value: 'last_7d' },
  { label: 'Last 30 Days', value: 'last_30d' },
  { label: 'This Month', value: 'this_month' },
  { label: 'Previous Month', value: 'prev_month' },
  { label: 'Year to Date', value: 'ytd' }
];

// Generate realistic data based on schema
const generateData = (type, count = 5) => {
  if (type === 'alarms') return Array.from({ length: count }).map((_, i) => ({
    id: `EVT-${202400+i}`, 
    timestamp: '2023-10-24 14:30', 
    severity: i % 3 === 0 ? 'Critical' : 'High', 
    message: ['Perimeter Breach', 'Loitering Detected', 'Tamper Alert'][i % 3], 
    status: 'Closed',
    site_id: `TOWER-${100+i}`,
    response_time_sec: Math.floor(Math.random() * 120) + 10
  }));
  
  if (type === 'health') return Array.from({ length: count }).map((_, i) => ({
    device_id: `TWR-${500+i}`, 
    type: i % 2 === 0 ? 'Solar Tower' : 'Fixed Camera', 
    site_location: `Site ${String.fromCharCode(65+i)}`,
    status: i === 2 ? 'Warning' : 'Healthy', 
    battery_level: i === 2 ? 15 : Math.floor(Math.random() * 30) + 70 + '%',
    signal_strength_dbm: -(Math.floor(Math.random() * 40) + 50),
    temp_celsius: Math.floor(Math.random() * 10) + 30
  }));

  if (type === 'operators') return Array.from({ length: count }).map((_, i) => ({
    operator_id: `OP-${800+i}`,
    name: ['A. Smith', 'M. Chen', 'J. Doe', 'K. Ivanova', 'R. Gomez'][i % 5],
    shift: ['Morning', 'Night', 'Swing'][i % 3],
    alarms_closed: Math.floor(Math.random() * 50) + 20,
    avg_ack_time_sec: Math.floor(Math.random() * 45) + 5,
    escalations: Math.floor(Math.random() * 5),
    audit_score: (Math.random() * 5 + 90).toFixed(1) + '%'
  }));

  if (type === 'cameras') return Array.from({ length: count }).map((_, i) => ({
    camera_id: `CAM-${100+i}`,
    name: `Lobby Cam ${i+1}`,
    type: i % 2 === 0 ? 'PTZ' : 'Dome',
    device_model: 'Axis P3245',
    site: `Main HQ - Bldg A`,
    customer: 'Acme Corp',
    zone: `Zone ${i+1}`,
    status: i === 3 ? 'Offline' : 'Recording',
    snapshot: `https://placehold.co/300x200/1a1a1a/FFF?text=CAM-${100+i}`
  }));
  return [];
};

// --- COMPONENT: Report Builder ---

export default function PDFReportBuilder() {
  // State
  const [reportElements, setReportElements] = useState([
    { id: 'header-1', type: 'header', title: 'Daily SOC Report', subtitle: 'Operations & Health Status' },
    { 
      id: 'table-1', 
      type: 'table', 
      title: 'Active Critical Alarms', 
      dataSource: 'alarms', 
      limit: 5, 
      timeRange: 'last_24h',
      selectedFields: ['id', 'timestamp', 'severity', 'message', 'site_id'] 
    }
  ]);
  const [selectedElementId, setSelectedElementId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // --- ACTIONS ---

  const addElement = (type) => {
    const newId = `el-${Date.now()}`;
    const defaults = {
      header: { title: 'New Section Title', subtitle: 'Add a description here...' },
      text: { content: 'Enter your analysis or observations here...' },
      table: { 
        title: 'New Data Table', 
        dataSource: 'alarms', 
        limit: 5,
        timeRange: 'last_7d',
        selectedFields: ['id', 'timestamp', 'severity', 'message']
      },
      chart: { 
        title: 'Operator Efficiency', 
        dataSource: 'operators', 
        chartType: 'bar', 
        xAxis: 'name',
        yAxis: 'alarms_closed' 
      },
      stats: { title: 'Health Metrics', dataSource: 'health' },
      image: { title: 'Site Photo', url: 'https://placehold.co/600x400/1a1a1a/gold?text=Upload+Image' },
      cameras: {
        title: 'Camera Status',
        dataSource: 'cameras',
        limit: 4,
        columns: 2,
        showMetadata: {
          name: true,
          status: true,
          site: true,
          zone: true,
          device: false
        }
      }
    };

    setReportElements([...reportElements, { id: newId, type, ...defaults[type] }]);
    setSelectedElementId(newId);
  };

  const updateElement = (id, field, value) => {
    setReportElements(reportElements.map(el => 
      el.id === id ? { ...el, [field]: value } : el
    ));
  };

  const updateCameraMetadata = (id, key, checked) => {
    const element = reportElements.find(el => el.id === id);
    if (!element) return;
    updateElement(id, 'showMetadata', { ...element.showMetadata, [key]: checked });
  }

  const toggleField = (elementId, field) => {
    const element = reportElements.find(el => el.id === elementId);
    if (!element.selectedFields) return;

    let newFields;
    if (element.selectedFields.includes(field)) {
      newFields = element.selectedFields.filter(f => f !== field);
    } else {
      newFields = [...element.selectedFields, field];
    }
    updateElement(elementId, 'selectedFields', newFields);
  };

  const removeElement = (id) => {
    setReportElements(reportElements.filter(el => el.id !== id));
    if (selectedElementId === id) setSelectedElementId(null);
  };

  const moveElement = (index, direction) => {
    const newElements = [...reportElements];
    if (direction === 'up' && index > 0) {
      [newElements[index], newElements[index - 1]] = [newElements[index - 1], newElements[index]];
    } else if (direction === 'down' && index < newElements.length - 1) {
      [newElements[index], newElements[index + 1]] = [newElements[index + 1], newElements[index]];
    }
    setReportElements(newElements);
  };

  // --- RENDERERS ---

  const renderPropertiesPanel = () => {
    const element = reportElements.find(el => el.id === selectedElementId);
    if (!element) return <div className="text-neutral-500 text-sm italic p-4 text-center">Select an element to edit properties</div>;

    return (
      <div className="space-y-6 animate-fadeIn pb-20">
        <div>
          <label className="block text-xs font-bold text-amber-500 uppercase tracking-wider mb-2">Block Type</label>
          <div className="px-3 py-2 bg-neutral-900 border border-neutral-800 rounded text-neutral-300 capitalize flex items-center">
            {element.type === 'table' && <TableIcon size={14} className="mr-2" />}
            {element.type === 'chart' && <BarChart3 size={14} className="mr-2" />}
            {element.type === 'header' && <Type size={14} className="mr-2" />}
            {element.type === 'image' && <ImageIcon size={14} className="mr-2" />}
            {element.type === 'cameras' && <Video size={14} className="mr-2" />}
            {element.type === 'text' && <FileText size={14} className="mr-2" />}
            {element.type === 'stats' && <CheckCircle size={14} className="mr-2" />}
            {element.type} Block
          </div>
        </div>

        {/* Common: Title */}
        {['header', 'table', 'chart', 'stats', 'image', 'cameras'].includes(element.type) && (
          <div>
            <label className="block text-xs font-bold text-neutral-400 mb-2">Title</label>
            <input 
              type="text" 
              value={element.title || ''} 
              onChange={(e) => updateElement(element.id, 'title', e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 text-neutral-200 text-sm rounded px-3 py-2 focus:border-amber-500 focus:outline-none transition-colors"
            />
          </div>
        )}

        {/* Specific: Header Subtitle */}
        {element.type === 'header' && (
           <div>
            <label className="block text-xs font-bold text-neutral-400 mb-2">Subtitle</label>
            <input 
              type="text" 
              value={element.subtitle || ''} 
              onChange={(e) => updateElement(element.id, 'subtitle', e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 text-neutral-200 text-sm rounded px-3 py-2 focus:border-amber-500 focus:outline-none transition-colors"
            />
          </div>
        )}

        {/* Specific: Text Content */}
        {element.type === 'text' && (
           <div>
            <label className="block text-xs font-bold text-neutral-400 mb-2">Content</label>
            <textarea 
              rows={6}
              value={element.content || ''} 
              onChange={(e) => updateElement(element.id, 'content', e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 text-neutral-200 text-sm rounded px-3 py-2 focus:border-amber-500 focus:outline-none transition-colors"
            />
          </div>
        )}

        {/* Specific: Image */}
        {element.type === 'image' && (
          <div className="space-y-4">
             <div>
                <label className="block text-xs font-bold text-neutral-400 mb-2">Image Source</label>
                <div className="border-2 border-dashed border-neutral-700 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-neutral-800 transition-colors cursor-pointer">
                   <UploadCloud size={24} className="text-amber-500 mb-2" />
                   <span className="text-xs text-neutral-400">Click to Upload</span>
                </div>
             </div>
             <div>
               <label className="block text-xs font-bold text-neutral-400 mb-2">Or Image URL</label>
               <input 
                 type="text" 
                 placeholder="https://..."
                 value={element.url || ''} 
                 onChange={(e) => updateElement(element.id, 'url', e.target.value)}
                 className="w-full bg-neutral-900 border border-neutral-800 text-neutral-200 text-sm rounded px-3 py-2 focus:border-amber-500 focus:outline-none transition-colors"
               />
             </div>
          </div>
        )}

        {/* Specific: Cameras Widget Configuration */}
        {element.type === 'cameras' && (
           <div className="space-y-4 border-t border-neutral-800 pt-4">
              <div>
                <label className="block text-xs font-bold text-neutral-400 mb-2">Grid Layout (Columns)</label>
                <div className="flex bg-neutral-900 rounded p-1 border border-neutral-800">
                  {[2, 3, 4].map(col => (
                    <button
                      key={col}
                      onClick={() => updateElement(element.id, 'columns', col)}
                      className={`flex-1 text-xs py-1.5 rounded ${element.columns === col ? 'bg-amber-600 text-black font-bold' : 'text-neutral-400 hover:text-white'}`}
                    >
                      {col}x Grid
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-bold text-neutral-400 mb-2">Max Cameras</label>
                <input 
                  type="number" 
                  value={element.limit || 4} 
                  onChange={(e) => updateElement(element.id, 'limit', parseInt(e.target.value))}
                  className="w-full bg-neutral-900 border border-neutral-800 text-neutral-200 text-sm rounded px-3 py-2 focus:border-amber-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-400 mb-2">Metadata Overlay</label>
                <div className="space-y-2">
                   {['name', 'status', 'site', 'customer', 'zone', 'device_model'].map(meta => (
                     <label key={meta} className="flex items-center space-x-2 text-sm text-neutral-300 cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={element.showMetadata?.[meta] || false}
                          onChange={(e) => updateCameraMetadata(element.id, meta, e.target.checked)}
                          className="w-4 h-4 rounded border-neutral-700 bg-neutral-900 text-amber-500 focus:ring-amber-500 focus:ring-offset-neutral-900"
                        />
                        <span className="capitalize">{meta.replace('_', ' ')}</span>
                     </label>
                   ))}
                </div>
              </div>
           </div>
        )}

        {/* Specific: Data Source Selectors (Table/Chart/Stats) */}
        {['table', 'chart', 'stats'].includes(element.type) && (
          <div>
            <label className="block text-xs font-bold text-neutral-400 mb-2">Data Source</label>
            <div className="grid grid-cols-1 gap-2 mb-4">
              {Object.entries(SCHEMAS).filter(([k]) => k !== 'cameras').map(([key, schema]) => (
                <button
                  key={key}
                  onClick={() => {
                     updateElement(element.id, 'dataSource', key);
                     if(element.type === 'table') updateElement(element.id, 'selectedFields', schema.fields.slice(0, 4));
                  }}
                  className={`flex items-center px-3 py-2 rounded text-sm transition-all ${
                    element.dataSource === key 
                      ? 'bg-amber-500/10 border border-amber-500/50 text-amber-400' 
                      : 'bg-neutral-900 border border-neutral-800 text-neutral-400 hover:border-neutral-600'
                  }`}
                >
                  <schema.icon size={14} className="mr-2" />
                  {schema.label}
                  {element.dataSource === key && <CheckCircle size={14} className="ml-auto text-amber-500" />}
                </button>
              ))}
            </div>

            <label className="block text-xs font-bold text-neutral-400 mb-2">Limit Rows</label>
            <input 
              type="number" 
              value={element.limit || 5} 
              onChange={(e) => updateElement(element.id, 'limit', parseInt(e.target.value))}
              className="w-full bg-neutral-900 border border-neutral-800 text-neutral-200 text-sm rounded px-3 py-2 focus:border-amber-500 focus:outline-none transition-colors"
            />
          </div>
        )}

        {/* Specific: Table Configuration (Time & Columns) */}
        {element.type === 'table' && (
          <>
            <div className="border-t border-neutral-800 pt-4 mb-4">
              <label className="block text-xs font-bold text-neutral-400 mb-2 flex items-center">
                 <Clock size={12} className="mr-1.5 text-amber-500" />
                 Data Time Scope
              </label>
              <select 
                value={element.timeRange || 'last_7d'}
                onChange={(e) => updateElement(element.id, 'timeRange', e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 text-neutral-200 text-sm rounded px-3 py-2 outline-none"
              >
                 {TIME_RANGES.map(range => (
                   <option key={range.value} value={range.value}>{range.label}</option>
                 ))}
              </select>
              <p className="text-[10px] text-neutral-500 mt-2 leading-tight">
                This table will dynamically load data from the selected time window relative to the report generation date.
              </p>
            </div>

            <div className="border-t border-neutral-800 pt-4">
              <label className="block text-xs font-bold text-neutral-400 mb-3">Visible Columns</label>
              <div className="space-y-1 max-h-48 overflow-y-auto custom-scrollbar">
                {SCHEMAS[element.dataSource]?.fields.map(field => (
                  <button
                    key={field}
                    onClick={() => toggleField(element.id, field)}
                    className="w-full flex items-center justify-between p-2 rounded hover:bg-neutral-800 text-left group transition-colors"
                  >
                    <span className={`text-sm ${element.selectedFields?.includes(field) ? 'text-amber-400' : 'text-neutral-500'}`}>
                      {field}
                    </span>
                    {element.selectedFields?.includes(field) 
                      ? <Eye size={14} className="text-amber-500" /> 
                      : <EyeOff size={14} className="text-neutral-600 group-hover:text-neutral-400" />
                    }
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Specific: Chart Configuration */}
        {element.type === 'chart' && (
          <div className="space-y-4 border-t border-neutral-800 pt-4">
            <div>
              <label className="block text-xs font-bold text-neutral-400 mb-2">Chart Type</label>
              <div className="flex bg-neutral-900 rounded p-1 border border-neutral-800">
                {['bar', 'line', 'area'].map(type => (
                  <button
                    key={type}
                    onClick={() => updateElement(element.id, 'chartType', type)}
                    className={`flex-1 text-xs py-1.5 capitalize rounded ${element.chartType === type ? 'bg-amber-600 text-black font-bold' : 'text-neutral-400 hover:text-white'}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-400 mb-2">X-Axis (Dimension)</label>
              <select 
                value={element.xAxis || ''}
                onChange={(e) => updateElement(element.id, 'xAxis', e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 text-neutral-200 text-sm rounded px-3 py-2 outline-none"
              >
                 {SCHEMAS[element.dataSource]?.fields.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-400 mb-2">Y-Axis (Metric)</label>
              <select 
                value={element.yAxis || ''}
                onChange={(e) => updateElement(element.id, 'yAxis', e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 text-neutral-200 text-sm rounded px-3 py-2 outline-none"
              >
                 {SCHEMAS[element.dataSource]?.fields.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderPageElement = (element, index) => {
    const isSelected = selectedElementId === element.id;
    const mockData = generateData(element.dataSource || 'alarms', element.limit || 5);

    return (
      <div 
        key={element.id}
        onClick={(e) => {
          e.stopPropagation();
          setSelectedElementId(element.id);
        }}
        className={`group relative mb-4 transition-all duration-200 ${
          isSelected ? 'ring-2 ring-amber-500 rounded-lg z-10' : 'hover:ring-1 hover:ring-neutral-700 rounded-lg'
        }`}
      >
        {/* Element Controls */}
        {(isSelected || sidebarOpen) && (
          <div className={`absolute -right-3 top-0 bottom-0 w-8 flex flex-col justify-center items-center space-y-1 opacity-0 group-hover:opacity-100 ${isSelected ? 'opacity-100' : ''} transition-opacity`}>
             <button onClick={(e) => { e.stopPropagation(); moveElement(index, 'up'); }} className="p-1 bg-neutral-800 text-neutral-400 hover:text-white rounded shadow-sm hover:bg-neutral-700"><MoveUp size={12} /></button>
             <button onClick={(e) => { e.stopPropagation(); removeElement(element.id); }} className="p-1 bg-neutral-800 text-red-400 hover:text-red-300 rounded shadow-sm hover:bg-neutral-700"><Trash2 size={12} /></button>
             <button onClick={(e) => { e.stopPropagation(); moveElement(index, 'down'); }} className="p-1 bg-neutral-800 text-neutral-400 hover:text-white rounded shadow-sm hover:bg-neutral-700"><MoveDown size={12} /></button>
          </div>
        )}

        {/* Element Content */}
        <div className="bg-white p-6 rounded-lg shadow-sm cursor-pointer min-h-[80px]">
          
          {/* Header Block */}
          {element.type === 'header' && (
            <div className="text-center border-b-2 border-amber-500 pb-4 mb-2">
              <h1 className="text-3xl font-serif font-bold text-neutral-900 mb-1 uppercase tracking-wider">{element.title}</h1>
              <p className="text-neutral-500 text-sm font-medium">{element.subtitle}</p>
            </div>
          )}

          {/* Text Block */}
          {element.type === 'text' && (
            <div className="text-neutral-700 text-sm leading-relaxed whitespace-pre-wrap">
              {element.content}
            </div>
          )}

           {/* Image Block */}
           {element.type === 'image' && (
            <div className="flex flex-col items-center">
              {element.title && <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-2 self-start">{element.title}</h3>}
              <img 
                src={element.url || 'https://placehold.co/600x400?text=No+Image'} 
                alt="Report Asset" 
                className="max-w-full rounded shadow-sm border border-neutral-200"
              />
            </div>
          )}

          {/* Cameras Widget Block */}
          {element.type === 'cameras' && (
            <div>
               {element.title && <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-4 border-l-4 border-amber-500 pl-2">{element.title}</h3>}
               <div 
                  className="grid gap-4"
                  style={{ gridTemplateColumns: `repeat(${element.columns || 2}, minmax(0, 1fr))` }}
               >
                  {mockData.map((cam, i) => (
                    <div key={i} className="bg-neutral-900 rounded-lg overflow-hidden border border-neutral-200 shadow-sm relative group/cam">
                       <div className="relative aspect-video">
                          <img src={cam.snapshot} className="w-full h-full object-cover opacity-80" alt={cam.name} />
                          {/* Live Indicator */}
                          <div className={`absolute top-2 right-2 px-1.5 py-0.5 rounded text-[10px] font-bold ${cam.status === 'Recording' ? 'bg-red-600 text-white animate-pulse' : 'bg-neutral-600 text-neutral-300'}`}>
                             {cam.status === 'Recording' ? 'REC' : 'OFF'}
                          </div>
                       </div>
                       
                       {/* Metadata Layer */}
                       <div className="p-3 bg-white border-t border-neutral-100">
                          {element.showMetadata?.name && <div className="font-bold text-sm text-neutral-800">{cam.name}</div>}
                          <div className="mt-1 space-y-0.5">
                             {element.showMetadata?.site && (
                               <div className="flex items-center text-[10px] text-neutral-500">
                                 <MapPin size={10} className="mr-1" /> {cam.site}
                               </div>
                             )}
                             {element.showMetadata?.zone && (
                               <div className="flex items-center text-[10px] text-neutral-500">
                                 <Scan size={10} className="mr-1" /> {cam.zone}
                               </div>
                             )}
                             {element.showMetadata?.customer && (
                               <div className="text-[10px] text-neutral-400 font-mono">Client: {cam.customer}</div>
                             )}
                              {element.showMetadata?.device_model && (
                               <div className="text-[10px] text-neutral-400">Model: {cam.device_model}</div>
                             )}
                          </div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          )}

          {/* Stats Block */}
          {element.type === 'stats' && (
            <div>
              <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-4 border-l-4 border-amber-500 pl-2">{element.title}</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-neutral-50 p-3 rounded border border-neutral-100 text-center">
                  <div className="text-2xl font-bold text-neutral-800">142</div>
                  <div className="text-[10px] uppercase font-bold text-neutral-400 mt-1">Total {element.dataSource}</div>
                </div>
                <div className="bg-neutral-50 p-3 rounded border border-neutral-100 text-center">
                  <div className="text-2xl font-bold text-amber-600">12</div>
                  <div className="text-[10px] uppercase font-bold text-neutral-400 mt-1">Alerts</div>
                </div>
                <div className="bg-neutral-50 p-3 rounded border border-neutral-100 text-center">
                  <div className="text-2xl font-bold text-emerald-600">99.9%</div>
                  <div className="text-[10px] uppercase font-bold text-neutral-400 mt-1">Availability</div>
                </div>
              </div>
            </div>
          )}

          {/* Table Block (Dynamic Columns) */}
          {element.type === 'table' && (
            <div className="w-full overflow-x-auto">
              <div className="flex items-center justify-between mb-3">
                 <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest border-l-4 border-amber-500 pl-2">{element.title}</h3>
                 {element.timeRange && (
                   <span className="text-[10px] bg-neutral-100 text-neutral-500 px-2 py-1 rounded flex items-center">
                      <Clock size={10} className="mr-1" />
                      {TIME_RANGES.find(r => r.value === element.timeRange)?.label}
                   </span>
                 )}
              </div>
              
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-neutral-100 text-neutral-600 border-b border-neutral-200">
                    {element.selectedFields?.map(f => (
                      <th key={f} className="py-2 px-3 font-semibold uppercase whitespace-nowrap">{f.replace(/_/g, ' ')}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {mockData.map((row, i) => (
                    <tr key={i}>
                      {element.selectedFields?.map(f => (
                        <td key={f} className="py-2 px-3 text-neutral-700 whitespace-nowrap">
                          {f === 'severity' ? (
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${row[f] === 'Critical' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'}`}>
                              {row[f]}
                            </span>
                          ) : row[f]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Chart Block (Custom Config) */}
          {element.type === 'chart' && (
            <div className="w-full">
              <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-3 border-l-4 border-amber-500 pl-2">{element.title}</h3>
              <div className="h-48 bg-neutral-50 rounded border border-neutral-100 flex items-center justify-center relative overflow-hidden">
                 
                 {/* CSS Mock Chart Renderer */}
                 <div className="flex items-end space-x-4 h-32 w-full px-8 justify-between opacity-90">
                    {mockData.map((item, i) => {
                      // Generate a fake height based on hash of string or actual number if available
                      const val = typeof item[element.yAxis] === 'number' ? item[element.yAxis] : (parseInt(item[element.yAxis]) || 50);
                      const height = Math.min(Math.max(val, 10), 100) + '%';
                      
                      return (
                        <div key={i} className="flex-1 flex flex-col justify-end items-center group/bar">
                          {/* Tooltip */}
                          <div className="opacity-0 group-hover/bar:opacity-100 mb-1 text-[10px] bg-black text-white px-1 rounded transition-opacity">
                             {val}
                          </div>
                          {/* Bar/Line */}
                          <div 
                            className={`w-full max-w-[30px] rounded-t transition-all duration-500 ${
                               element.chartType === 'line' ? 'bg-amber-500 w-1 h-1 rounded-full relative' : 
                               element.chartType === 'area' ? 'bg-amber-500/30 border-t-2 border-amber-500' : 'bg-amber-500'
                            }`}
                            style={{ height: element.chartType === 'line' ? 'auto' : height }} 
                          >
                             {element.chartType === 'line' && (
                                <div className="absolute bottom-0 left-1/2 w-0.5 bg-amber-300 h-32 origin-bottom transform -translate-x-1/2"></div>
                             )}
                          </div>
                          {/* X-Axis Label */}
                          <div className="mt-2 text-[9px] text-neutral-400 truncate w-12 text-center">
                            {item[element.xAxis]}
                          </div>
                        </div>
                      )
                    })}
                 </div>

                 <div className="absolute top-2 right-2 text-[9px] font-bold text-neutral-300 uppercase bg-neutral-800 px-2 py-1 rounded">
                    {element.chartType} Chart
                 </div>
              </div>
            </div>
          )}

        </div>
      </div>
    );
  };

  // Helper icon for Zone logic in cameras
  const Scan = ({ size, className }) => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
    </svg>
  );

  return (
    <div className="flex h-screen bg-black text-neutral-200 font-sans overflow-hidden">
      
      {/* 1. LEFT TOOLBOX SIDEBAR */}
      <div className="w-72 bg-neutral-950 border-r border-neutral-800 flex flex-col z-20 shadow-2xl">
        <div className="p-5 border-b border-neutral-800 flex items-center space-x-3">
          <div className="bg-gradient-to-br from-amber-400 to-amber-600 w-8 h-8 rounded flex items-center justify-center shadow-lg shadow-amber-900/40">
            <FileText size={18} className="text-neutral-900" />
          </div>
          <div>
            <h1 className="font-bold text-neutral-100 tracking-tight">Report Studio</h1>
            <p className="text-[10px] text-amber-500 font-medium uppercase tracking-wider">Custom Builder</p>
          </div>
        </div>

        <div className="p-5 overflow-y-auto flex-1 custom-scrollbar">
          <div className="mb-6">
            <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-3">Widgets</h3>
            <div className="space-y-2">
               {/* Quick Add Buttons */}
               {[
                 { id: 'header', label: 'Header Section', icon: Type, sub: 'Title & Subtitle' },
                 { id: 'text', label: 'Text Block', icon: Layout, sub: 'Rich Descriptions' },
                 { id: 'image', label: 'Image / Logo', icon: ImageIcon, sub: 'Uploads & URLs' },
                 { id: 'table', label: 'Data Table', icon: TableIcon, sub: 'Dynamic Columns' },
                 { id: 'chart', label: 'Chart Visual', icon: BarChart3, sub: 'Bar, Line, Area' },
                 { id: 'cameras', label: 'Camera Grid', icon: Video, sub: 'Snapshots & Meta' },
                 { id: 'stats', label: 'KPI Cards', icon: CheckCircle, sub: 'Key Metrics' },
               ].map(btn => (
                  <button 
                    key={btn.id}
                    onClick={() => addElement(btn.id)} 
                    className="w-full flex items-center p-3 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-amber-500/50 rounded-lg transition-all group text-left"
                  >
                    <btn.icon size={18} className="mr-3 text-neutral-400 group-hover:text-amber-400" />
                    <div>
                      <div className="text-sm text-neutral-200 font-medium">{btn.label}</div>
                      <div className="text-[10px] text-neutral-500">{btn.sub}</div>
                    </div>
                    <Plus size={14} className="ml-auto text-neutral-600 group-hover:text-amber-400" />
                  </button>
               ))}
            </div>
          </div>
          
          <div className="bg-amber-500/5 border border-amber-500/10 rounded-lg p-4 mt-8">
            <div className="flex items-center space-x-2 text-amber-500 mb-2">
              <Printer size={16} />
              <span className="text-xs font-bold uppercase">Ready to Print</span>
            </div>
            <p className="text-[10px] text-neutral-400 leading-relaxed">
              Drag elements to reorder. Click an element to configure columns, charts, and data sources on the right.
            </p>
          </div>
        </div>
      </div>

      {/* 2. MAIN CANVAS AREA */}
      <div className="flex-1 bg-neutral-900 overflow-y-auto flex justify-center p-8 relative">
        
        {/* Toolbar Floating */}
        <div className="absolute top-4 right-8 z-30 flex space-x-2">
           <button className="flex items-center space-x-2 px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded shadow-lg border border-neutral-700 transition-colors text-sm font-medium">
             <Settings size={16} />
             <span>Page Settings</span>
           </button>
           <button className="flex items-center space-x-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black rounded shadow-lg shadow-amber-900/20 transition-colors text-sm font-bold">
             <Download size={16} />
             <span>Export PDF</span>
           </button>
        </div>

        {/* The "Paper" */}
        <div 
          className="w-[210mm] min-h-[297mm] bg-white text-black shadow-2xl relative transition-all"
          onClick={() => setSelectedElementId(null)}
        >
          {/* Paper Texture/Header Effect */}
          <div className="h-2 w-full bg-gradient-to-r from-amber-400 to-amber-600 absolute top-0 left-0"></div>
          
          <div className="p-[20mm] h-full flex flex-col">
            
            {/* Page Header (Static for realism) */}
            <div className="flex justify-between items-center mb-8 border-b border-neutral-100 pb-4">
               <div className="text-[10px] text-neutral-400 font-mono">CONFIDENTIAL REPORT</div>
               <div className="text-[10px] text-neutral-400 font-mono">{new Date().toLocaleDateString()}</div>
            </div>

            {/* Dynamic Elements */}
            <div className="space-y-2 flex-1">
              {reportElements.length === 0 ? (
                <div className="h-64 border-2 border-dashed border-neutral-200 rounded-lg flex flex-col items-center justify-center text-neutral-400">
                  <Plus size={32} className="mb-2 opacity-50" />
                  <p className="text-sm font-medium">Drag or Click widgets from sidebar</p>
                </div>
              ) : (
                reportElements.map((el, index) => renderPageElement(el, index))
              )}
            </div>

             {/* Page Footer */}
             <div className="mt-8 pt-4 border-t border-neutral-100 flex justify-between items-center text-[10px] text-neutral-400">
               <span>Generated via CMS Report Builder</span>
               <span>Page 1 of 1</span>
             </div>
          </div>
        </div>
      </div>

      {/* 3. RIGHT PROPERTIES PANEL */}
      {selectedElementId && (
        <div className="w-80 bg-neutral-950 border-l border-neutral-800 flex flex-col z-20 animate-slideInRight shadow-2xl">
          <div className="p-5 border-b border-neutral-800 flex justify-between items-center">
            <h3 className="font-bold text-neutral-200">Element Properties</h3>
            <button onClick={() => setSelectedElementId(null)} className="text-neutral-500 hover:text-white transition-colors">
              <X size={18} />
            </button>
          </div>
          <div className="p-5 overflow-y-auto flex-1 custom-scrollbar">
            {renderPropertiesPanel()}
          </div>
        </div>
      )}

      {/* STYLES */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #0a0a0a; 
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #333; 
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #555; 
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}