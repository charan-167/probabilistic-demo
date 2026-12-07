import React, { useState } from 'react';
import { Table, Search, Download, Filter, ArrowUpDown } from 'lucide-react';
import type { HourlyDataPoint } from '../types';

interface DataTablePageProps {
  hourlyData: HourlyDataPoint[];
}

export const DataTablePage: React.FC<DataTablePageProps> = ({ hourlyData }) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortField, setSortField] = useState<keyof HourlyDataPoint>('day');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState<number>(1);
  const pageSize = 25;

  const filtered = hourlyData.filter(row => {
    const matchesSearch =
      row.timestamp.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.weatherCondition.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || row.systemStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const sorted = [...filtered].sort((a, b) => {
    const valA = a[sortField];
    const valB = b[sortField];
    if (typeof valA === 'number' && typeof valB === 'number') {
      return sortDir === 'asc' ? valA - valB : valB - valA;
    }
    return sortDir === 'asc' ? String(valA).localeCompare(String(valB)) : String(valB).localeCompare(String(valA));
  });

  const totalPages = Math.ceil(sorted.length / pageSize) || 1;
  const paginated = sorted.slice((page - 1) * pageSize, page * pageSize);

  const handleSort = (field: keyof HourlyDataPoint) => {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  const exportCSV = () => {
    const headers = ['Timestamp', 'Day', 'Hour', 'Solar Irradiance (W/m2)', 'Wind Speed (m/s)', 'Temp (C)', 'Solar Gen (kWh)', 'Wind Gen (kWh)', 'Total Gen (kWh)', 'Efficiency (%)', 'Status', 'Weather'];
    const rows = hourlyData.map(d => [
      d.timestamp, d.day, d.hour, d.solarIrradiance, d.windSpeed, d.temperature, d.solarGeneration, d.windGeneration, d.totalGeneration, d.efficiency, d.systemStatus, d.weatherCondition
    ]);
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Renewable_Energy_Dataset_${Date.now()}.csv`;
    link.click();
  };

  const exportJSON = () => {
    const jsonStr = JSON.stringify(hourlyData, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Renewable_Energy_Dataset_${Date.now()}.json`;
    link.click();
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-sky-400 uppercase tracking-wider mb-1">
            <Table className="w-4 h-4" />
            <span>Dataset Observation Logs</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">Hourly Generation Data Management</h2>
          <p className="text-xs text-slate-400 mt-1">
            Search, filter, sort, and export simulated hourly observations ({hourlyData.length} records).
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={exportCSV}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition-colors shadow-lg shadow-emerald-950/40"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={exportJSON}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition-colors"
          >
            <Download className="w-4 h-4 text-sky-400" />
            <span>Export JSON</span>
          </button>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3 flex-1 min-w-[240px]">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search timestamp or weather..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500"
            />
          </div>

          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-slate-500" />
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300"
            >
              <option value="all">All Statuses</option>
              <option value="Operational">Operational</option>
              <option value="Degraded">Degraded</option>
              <option value="Failed">Failed</option>
            </select>
          </div>
        </div>

        <div className="text-xs text-slate-400">
          Showing {sorted.length} of {hourlyData.length} records
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-950 text-slate-400 border-b border-slate-800">
                <th className="py-3 px-3 cursor-pointer hover:text-white" onClick={() => handleSort('timestamp')}>
                  <div className="flex items-center space-x-1">
                    <span>Timestamp</span> <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3 px-3 cursor-pointer hover:text-white" onClick={() => handleSort('solarIrradiance')}>
                  Irradiance (W/m²)
                </th>
                <th className="py-3 px-3 cursor-pointer hover:text-white" onClick={() => handleSort('windSpeed')}>
                  Wind (m/s)
                </th>
                <th className="py-3 px-3 cursor-pointer hover:text-white" onClick={() => handleSort('temperature')}>
                  Temp (°C)
                </th>
                <th className="py-3 px-3 cursor-pointer hover:text-white" onClick={() => handleSort('solarGeneration')}>
                  Solar (kWh)
                </th>
                <th className="py-3 px-3 cursor-pointer hover:text-white" onClick={() => handleSort('windGeneration')}>
                  Wind (kWh)
                </th>
                <th className="py-3 px-3 cursor-pointer hover:text-white font-bold text-emerald-400" onClick={() => handleSort('totalGeneration')}>
                  Total (kWh)
                </th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3">Weather</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {paginated.map(row => (
                <tr key={row.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-2.5 px-3 font-semibold text-white">{row.timestamp}</td>
                  <td className="py-2.5 px-3 font-mono text-amber-400">{row.solarIrradiance}</td>
                  <td className="py-2.5 px-3 font-mono text-sky-400">{row.windSpeed}</td>
                  <td className="py-2.5 px-3 font-mono text-slate-300">{row.temperature}</td>
                  <td className="py-2.5 px-3 font-mono">{row.solarGeneration}</td>
                  <td className="py-2.5 px-3 font-mono">{row.windGeneration}</td>
                  <td className="py-2.5 px-3 font-mono font-bold text-emerald-300">{row.totalGeneration}</td>
                  <td className="py-2.5 px-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        row.systemStatus === 'Operational'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : row.systemStatus === 'Degraded'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      }`}
                    >
                      {row.systemStatus}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-slate-400">{row.weatherCondition}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs">
          <span className="text-slate-400">
            Page {page} of {totalPages}
          </span>
          <div className="flex space-x-2">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg disabled:opacity-40"
            >
              Previous
            </button>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
