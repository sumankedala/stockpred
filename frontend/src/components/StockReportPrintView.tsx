import React from 'react';
import { StockChart } from './StockChart';
import { MasterAnalysisChart } from './MasterAnalysisChart';
import { ShouldIInvestTab } from './ShouldIInvestTab';
import { WhenToInvestTab } from './WhenToInvestTab';

interface StockReportPrintViewProps {
  symbol: string;
  chartData: any[];
  forecastData: any | null;
  fundamentals: any | null;
  news: any[];
  masterAnalysis: any | null;
  investAnalysis: any | null;
  whenToInvestData: any | null;
  chartRange: string;
  forecastHorizon: string;
  selectedModel: string;
  showForecast: boolean;
  useTripleBarrier: boolean;
  getCurrencySymbol: (symbol: string) => string;
}

export const StockReportPrintView: React.FC<StockReportPrintViewProps> = ({
  symbol,
  chartData,
  forecastData,
  fundamentals,
  news,
  masterAnalysis,
  investAnalysis,
  whenToInvestData,
  chartRange,
  forecastHorizon,
  selectedModel,
  showForecast,
  useTripleBarrier,
  getCurrencySymbol,
}) => {
  const currency = getCurrencySymbol(symbol);
  const currentPrice = forecastData?.currentPrice
    ? forecastData.currentPrice.toFixed(2)
    : (fundamentals?.Current_Price || fundamentals?.Previous_Close || 0.0).toFixed(2);

  const displayMasterScore =
    masterAnalysis?.masterScore !== undefined
      ? masterAnalysis.masterScore > 10
        ? (masterAnalysis.masterScore / 10).toFixed(1)
        : masterAnalysis.masterScore.toFixed(1)
      : null;

  return (
    <div className="print-only bg-[#080A10] text-[#E2E8F0] p-4 space-y-5">
      {/* REPORT HEADER */}
      <div className="print-section glass-panel rounded-2xl p-5 border border-darkBorder/60 flex items-start justify-between">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-brandBlue mb-1">
            QuantPred Pro &bull; Complete Stock Analysis Report
          </div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl font-black text-white tracking-tight">{symbol}</h1>
            <span className="text-xs text-slate-300 font-semibold">
              {fundamentals?.Company_Name || masterAnalysis?.companyName || 'Valuation Profile'}
            </span>
            <span className="text-[10px] px-2 py-0.5 bg-slate-900 border border-darkBorder rounded text-slate-400">
              {fundamentals?.Sector || masterAnalysis?.sector || 'N/A'}
            </span>
          </div>
          <div className="flex items-baseline gap-3 mt-2">
            <span className="text-2xl font-black text-white">
              {currency}{currentPrice}
            </span>
            {forecastData?.predictedReturn !== undefined && (
              <span
                className={`text-xs font-bold ${
                  forecastData.predictedReturn >= 0 ? 'text-brandGreen' : 'text-brandRed'
                }`}
              >
                {forecastData.predictedReturn >= 0 ? '▲' : '▼'}{' '}
                {Math.abs(forecastData.predictedReturn * 100).toFixed(2)}% (Forecast)
              </span>
            )}
          </div>
        </div>

        <div className="text-right text-[10px] text-slate-400">
          <div>Generated: {new Date().toLocaleString()}</div>
          <div>Model: {selectedModel} &bull; Horizon: {forecastHorizon}</div>
          {displayMasterScore && (
            <div className="mt-2 inline-block px-2.5 py-1 rounded-lg bg-purple-600/20 border border-purple-500/40 text-purple-300 font-black text-xs">
              Master Score: {displayMasterScore}/10
            </div>
          )}
        </div>
      </div>

      {/* SECTION 1: PRICE CHART & FORECAST METRICS */}
      <div className="print-section">
        <StockChart
          data={chartData}
          forecastData={forecastData?.forecastPath}
          symbols={[symbol]}
          range={chartRange}
          onRangeChange={() => {}}
          forecastHorizon={forecastHorizon}
          onForecastHorizonChange={() => {}}
          showForecast={showForecast}
          onShowForecastToggle={() => {}}
          selectedModel={selectedModel}
          onModelChange={() => {}}
          modelProbabilities={forecastData?.modelProbabilities}
          useTripleBarrier={useTripleBarrier}
          onUseTripleBarrierToggle={() => {}}
        />
      </div>

      {forecastData && (
        <div className="print-section grid grid-cols-3 gap-4">
          <div className="glass-panel border border-darkBorder/60 rounded-2xl p-4">
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              Forecast Output ({forecastHorizon})
            </div>
            <div
              className={`text-lg font-black mt-1 ${
                forecastData.predictedReturn >= 0 ? 'text-brandGreen' : 'text-brandRed'
              }`}
            >
              {currency}{forecastData.forecastPrice?.toFixed(2)}
            </div>
            <div className="text-[10px] text-slate-500 mt-1">
              {forecastData.predictedReturn >= 0 ? '+' : ''}
              {(forecastData.predictedReturn * 100).toFixed(2)}% expected return
            </div>
          </div>
          <div className="glass-panel border border-darkBorder/60 rounded-2xl p-4">
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              Historical MAPE
            </div>
            <div className="text-lg font-black text-white mt-1">
              {forecastData.mape?.toFixed(2)}%
            </div>
            <div className="text-[10px] text-slate-500 mt-1">Mean Absolute Percentage Error</div>
          </div>
          <div className="glass-panel border border-darkBorder/60 rounded-2xl p-4">
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              Directional Accuracy
            </div>
            <div className="text-lg font-black text-brandBlue mt-1">
              {forecastData.mda?.toFixed(2)}%
            </div>
            <div className="text-[10px] text-slate-500 mt-1">Walk-forward validation MDA</div>
          </div>
        </div>
      )}

      {/* COMPANY PROFILE & FUNDAMENTALS */}
      {fundamentals && (
        <div className="print-section glass-panel border border-darkBorder/60 rounded-2xl p-5 space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Company Profile & Fundamentals
          </h3>
          <div className="grid grid-cols-4 gap-4 text-xs">
            <div>
              <div className="text-[10px] text-slate-500 uppercase font-bold">Sector</div>
              <div className="font-bold text-white mt-0.5">{fundamentals.Sector || 'N/A'}</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-500 uppercase font-bold">Industry</div>
              <div className="font-bold text-white mt-0.5">{fundamentals.Industry || 'N/A'}</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-500 uppercase font-bold">P/E Ratio</div>
              <div className="font-bold text-white mt-0.5">{fundamentals.Trailing_PE ?? 'N/A'}</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-500 uppercase font-bold">Market Cap</div>
              <div className="font-bold text-white mt-0.5">{fundamentals.Market_Cap || 'N/A'}</div>
            </div>
          </div>
          {fundamentals.Business_Summary && (
            <p className="text-[11px] leading-relaxed text-slate-300 pt-2 border-t border-darkBorder/40">
              {fundamentals.Business_Summary}
            </p>
          )}
        </div>
      )}

      {/* SECTION 2: MASTER QUANTITATIVE ANALYSIS */}
      {masterAnalysis && (
        <div className="print-page-break space-y-4">
          <div className="print-section glass-panel border border-darkBorder/60 rounded-2xl p-5">
            <h2 className="text-sm font-black text-purple-300 uppercase tracking-wider mb-3">
              Master Composite Quantitative Analysis
            </h2>
            <div className="grid grid-cols-5 gap-3 mb-4">
              {[
                { label: 'Macro & Geo', val: masterAnalysis.scores?.macro },
                { label: 'Micro & Fund', val: masterAnalysis.scores?.micro },
                { label: 'Corporate & Cap', val: masterAnalysis.scores?.corporate },
                { label: 'Product & Innov', val: masterAnalysis.scores?.product },
                { label: 'Sentiment & Inst', val: masterAnalysis.scores?.sentiment },
              ].map((s) => (
                <div key={s.label} className="p-3 rounded-xl bg-slate-900/70 border border-darkBorder/60 text-center">
                  <div className="text-[10px] text-slate-400 font-bold">{s.label}</div>
                  <div className="text-base font-black text-white mt-1">
                    {s.val !== undefined ? s.val.toFixed(1) : 'N/A'}
                  </div>
                </div>
              ))}
            </div>
            <MasterAnalysisChart
              data={chartData}
              forecastData={forecastData?.forecastPath}
              catalysts={masterAnalysis.catalysts || []}
              symbol={symbol}
            />
          </div>

          {masterAnalysis.thesis && (
            <div className="print-section glass-panel border border-darkBorder/60 rounded-2xl p-5 space-y-2">
              <h3 className="text-xs font-bold text-purple-300 uppercase tracking-wider">
                Quantitative Thesis
              </h3>
              <div className="text-xs leading-relaxed text-slate-300 space-y-2">
                {masterAnalysis.thesis.split('\n').map((para: string, i: number) => {
                  if (!para.trim()) return null;
                  if (para.startsWith('###') || para.startsWith('**')) {
                    return (
                      <h4 key={i} className="text-white font-extrabold mt-2 border-l-2 border-l-purple-500 pl-2">
                        {para.replace(/[\*#]/g, '')}
                      </h4>
                    );
                  }
                  return <p key={i}>{para.replace(/\*\*/g, '')}</p>;
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* SECTION 3: SHOULD I INVEST? */}
      {investAnalysis && (
        <div className="print-page-break">
          <div className="text-sm font-black text-emerald-300 uppercase tracking-wider mb-3">
            Should I Invest? — Deep Fundamental Verdict
          </div>
          <ShouldIInvestTab symbol={symbol} analysis={investAnalysis} isLoading={false} />
        </div>
      )}

      {/* SECTION 4: WHEN TO INVEST? */}
      {whenToInvestData && (
        <div className="print-page-break">
          <div className="text-sm font-black text-blue-300 uppercase tracking-wider mb-3">
            When To Invest? — Technical Timing & Envelopes
          </div>
          <WhenToInvestTab symbol={symbol} analysis={whenToInvestData} isLoading={false} />
        </div>
      )}

      {/* SECTION 5: RECENT NEWS */}
      {news && news.length > 0 && (
        <div className="print-section glass-panel border border-darkBorder/60 rounded-2xl p-5">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
            Recent Market News ({news.slice(0, 5).length})
          </h3>
          <div className="space-y-2">
            {news.slice(0, 5).map((item: any, idx: number) => (
              <div key={idx} className="p-2.5 rounded-xl bg-slate-900/60 border border-darkBorder/40 text-xs">
                <div className="font-bold text-white">{item.title || item.Headline}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  {item.publisher || item.Source || 'Market Feed'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
