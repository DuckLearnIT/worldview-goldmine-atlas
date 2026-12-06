import React from 'react';
import { ArrowDown, ArrowRight, RefreshCw } from 'lucide-react';
import type { VisualModelSpec } from '../types/topic';

export const VisualModelDiagram: React.FC<{ model: VisualModelSpec }> = ({ model }) => {
  return (
    <div className="rounded-[18px] border border-[#e0e0e0] bg-[#f5f5f7] p-6 sm:p-8 space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-[21px] font-semibold tracking-tight text-[#1d1d1f]">{model.title}</h3>
        <span className="text-[12px] font-mono text-[#7a7a7a] uppercase tracking-wide">
          {model.kind === 'triangle'
            ? 'Tam giác quan hệ'
            : model.kind === 'cycle'
            ? 'Vòng lặp nhân quả'
            : model.kind === 'formula'
            ? 'Phương trình cốt lõi'
            : model.kind === 'pyramid'
            ? 'Cấu trúc phân tầng'
            : model.kind === 'contrast'
            ? 'Đối chiếu phân cực'
            : 'Chuỗi cơ chế'}
        </span>
      </div>

      {model.formulaText && (
        <div className="px-4 py-3 rounded-[11px] bg-[#1d1d1f] text-[#ffffff] font-mono text-[14px] text-center overflow-x-auto tabular-nums-apple">
          {model.formulaText}
        </div>
      )}

      {model.kind === 'pyramid' ? (
        <div className="space-y-2.5 flex flex-col items-center">
          {model.nodes.map((node, i) => {
            const widthPct = 66 + i * (34 / Math.max(1, model.nodes.length - 1));
            const isHighlight = i === 0;
            return (
              <div
                key={node.label}
                style={{ width: `${Math.min(100, widthPct)}%` }}
                className={`rounded-[11px] border px-4 py-3 text-center ${
                  isHighlight
                    ? 'bg-[#1d1d1f] text-white border-[#1d1d1f]'
                    : 'bg-white text-[#1d1d1f] border-[#e0e0e0]'
                }`}
              >
                <div className="text-[15px] font-semibold">{node.label}</div>
                {node.sublabel && (
                  <div className={`text-[14px] mt-0.5 ${isHighlight ? 'text-[#cccccc]' : 'text-[#7a7a7a]'}`}>
                    {node.sublabel}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
          {model.nodes.slice(0, 4).map((node, i) => {
            const isKey = node.accent === 'blue' || node.accent === 'coral' || i === 1;
            return (
              <div key={node.label} className="flex flex-col md:flex-row items-stretch gap-2">
                <div
                  className={`flex-1 rounded-[14px] border p-4 flex flex-col justify-center bg-white ${
                    isKey ? 'border-[#0066cc]' : 'border-[#e0e0e0]'
                  }`}
                >
                  <div className="text-[12px] font-mono text-[#0066cc] font-semibold mb-1">0{i + 1}</div>
                  <div className="text-[16px] font-semibold text-[#1d1d1f] leading-snug">{node.label}</div>
                  {node.sublabel && (
                    <div className="text-[14px] text-[#333333] mt-1.5 leading-[1.43]">{node.sublabel}</div>
                  )}
                </div>
                {i < Math.min(model.nodes.length, 4) - 1 && (model.kind === 'flow' || model.kind === 'cycle') && (
                  <>
                    <div className="hidden md:flex items-center text-[#7a7a7a] shrink-0">
                      {model.kind === 'cycle' ? <RefreshCw className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                    </div>
                    <div className="flex md:hidden justify-center text-[#7a7a7a] py-0.5">
                      <ArrowDown className="w-4 h-4" />
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}

      <p className="text-[14px] text-[#7a7a7a] leading-[1.43]">{model.caption}</p>
    </div>
  );
};
