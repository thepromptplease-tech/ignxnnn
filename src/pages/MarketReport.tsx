import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from '../App';
import { APP_CONFIG } from '../config';

declare global {
  interface Window {
    Chart: any;
    Plotly: any;
  }
}

export const MarketReport: React.FC = () => {
  const navigate = useNavigate();
  const { SINGLE_UNIT, BULK_UNIT } = APP_CONFIG.PRICING;

  useEffect(() => {
    // Wait for CDN scripts to load if not already available
    const initCharts = () => {
      if (!window.Chart || !window.Plotly) {
        setTimeout(initCharts, 500);
        return;
      }

      // --- Helper Function for Label Wrapping (16 chars) ---
      function wrapLabels(labels: string[]) {
        return labels.map(label => {
            if (label.length <= 16) return label;
            const words = label.split(' ');
            const result: string[] = [];
            let current = '';
            words.forEach(word => {
                if ((current + ' ' + word).length > 16) {
                    result.push(current.trim());
                    current = word;
                } else {
                    current += ' ' + word;
                }
            });
            result.push(current.trim());
            return result;
        });
      }

      // --- Common Tooltip Config ---
      const commonTooltip = {
        callbacks: {
            title: function(tooltipItems: any) {
                const item = tooltipItems[0];
                let label = item.chart.data.labels[item.dataIndex];
                if (Array.isArray(label)) {
                    return label.join(' ');
                } else {
                    return label;
                }
            }
        }
      };

      // --- CHART 1: Market Split (Donut) ---
      const ctxMarket = (document.getElementById('marketSplitChart') as HTMLCanvasElement)?.getContext('2d');
      if (ctxMarket) {
        const existingChart = window.Chart.getChart(ctxMarket);
        if (existingChart) existingChart.destroy();

        new window.Chart(ctxMarket, {
            type: 'doughnut',
            data: {
                labels: wrapLabels(['Corporate Giants', 'Gift Portals', 'IG Boutiques', 'IGNXN (Disrupter)']),
                datasets: [{
                    data: [40, 25, 20, 15],
                    backgroundColor: ['#757575', '#FFC107', '#00BCD4', '#c60000'],
                    borderWidth: 0,
                    hoverOffset: 15
                }]
            },
            options: {
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom', labels: { font: { weight: 'bold' }, padding: 20 } },
                    tooltip: commonTooltip
                },
                cutout: '70%'
            }
        });
      }

      // --- CHART 2: Vendor Pricing (Grouped Bar) ---
      const ctxPrice = (document.getElementById('vendorPriceChart') as HTMLCanvasElement)?.getContext('2d');
      if (ctxPrice) {
        const existingChart = window.Chart.getChart(ctxPrice);
        if (existingChart) existingChart.destroy();

        new window.Chart(ctxPrice, {
            type: 'bar',
            data: {
                labels: wrapLabels(['Printo', 'IGP / FNP', 'IG Boutique', 'IGNXN']),
                datasets: [
                    {
                        label: 'Single Unit (₹)',
                        data: [449, 699, 499, SINGLE_UNIT], 
                        backgroundColor: (ctx: any) => {
                            const idx = ctx.dataIndex;
                            return idx === 3 ? '#c60000' : '#212121'; // Highlight IGNXN
                        },
                        borderRadius: 5
                    },
                    {
                        label: 'Bulk Unit (₹)',
                        data: [85, 350, 150, BULK_UNIT],
                        backgroundColor: (ctx: any) => {
                             const idx = ctx.dataIndex;
                             return idx === 3 ? '#FF9F1C' : '#9E9E9E'; // Highlight IGNXN
                        },
                        borderRadius: 5
                    }
                ]
            },
            options: {
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'top' },
                    tooltip: commonTooltip
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: { callback: (v: any) => '₹' + v }
                    }
                }
            }
        });
      }

      // --- PLOTLY: Flexibility Scatter ---
      const brands = ['Vistaprint', 'Printo', 'IGP', 'IG Boutique', 'IGNXN'];
      const price = [10, 30, 80, 50, 5]; // Price (Lower is cheaper/better in this context, but axis is Premium)
      // Actually let's map X as "Price Premium" (High is expensive). IGNXN is 5.
      const flex = [20, 50, 70, 95, 95];  // 0-100 for design flexibility
      
      const trace = {
          x: price,
          y: flex,
          mode: 'markers+text',
          text: brands,
          textposition: 'top center',
          marker: {
              size: [15, 25, 35, 35, 50],
              color: ['#757575', '#212121', '#FFC107', '#00BCD4', '#c60000'],
              line: { color: 'white', width: 2 }
          },
          type: 'scatter'
      };

      const layout = {
          margin: { t: 40, b: 60, l: 60, r: 40 },
          xaxis: { title: 'Price Premium (Lower is Better)', showticklabels: false, gridcolor: '#f0f0f0' },
          yaxis: { title: 'Design Flexibility', showticklabels: false, gridcolor: '#f0f0f0' },
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(0,0,0,0)',
          font: { family: 'sans-serif' },
          hovermode: 'closest'
      };

      window.Plotly.newPlot('flexibilityScatter', [trace], layout, { responsive: true, displayModeBar: false });
    };

    initCharts();
  }, [SINGLE_UNIT, BULK_UNIT]);

  return (
    <div className="bg-[#FAFAFA] text-[#212121] min-h-screen pt-16 font-sans">
        
        {/* Navigation */}
        <div className="fixed top-20 left-4 z-40">
            <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 bg-white/90 backdrop-blur shadow-md text-gray-800 font-bold uppercase tracking-widest text-xs p-3 rounded-full hover:bg-black hover:text-white transition-colors border border-gray-100"
            >
            <ArrowLeft size={16} /> Back
            </button>
        </div>

        <header className="bg-[#212121] text-white py-16 px-6 text-center border-b-8 border-[#c60000]">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight uppercase font-heading">Who Prints <span className="text-[#FFC107]">Your Fire?</span></h1>
                <p className="text-lg md:text-xl text-[#00BCD4] font-medium italic">The Definitive Guide to Custom Lighter Vendors in India (2025)</p>
            </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 py-12 space-y-16">

            {/* Intro Section */}
            <section className="bg-white rounded-3xl shadow-sm p-8 border border-gray-100 flex flex-col md:flex-row gap-8 items-center">
                <div className="md:w-1/2">
                    <h2 className="text-3xl font-bold mb-6 text-[#c60000] font-heading">Market Overview</h2>
                    <p className="text-gray-600 leading-relaxed text-lg mb-6">
                        In India, the custom lighter market is split into three distinct segments: <strong className="text-black">Corporate Giants</strong> (like Printo), <strong className="text-black">Premium Gift Portals</strong> (like IGP), and <strong className="text-black">Niche Instagram Boutiques</strong>.
                    </p>
                    <p className="text-gray-600 leading-relaxed text-lg">
                        While corporate giants focus on bulk, they charge a premium for single units. <strong className="text-[#c60000]">IGNXN</strong> has entered the market to disrupt this by offering wholesale rates for single units.
                    </p>
                    <div className="mt-8 grid grid-cols-2 gap-4">
                        <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                            <span className="block text-2xl font-black text-gray-400">₹450+</span>
                            <span className="text-xs uppercase font-bold text-gray-400">Competitor Single Price</span>
                        </div>
                        <div className="p-4 bg-[#c60000]/10 rounded-xl border border-[#c60000]/20">
                            <span className="block text-2xl font-black text-[#c60000]">₹{SINGLE_UNIT}</span>
                            <span className="text-xs uppercase font-bold text-[#c60000]">IGNXN Price</span>
                        </div>
                    </div>
                </div>
                <div className="md:w-1/2 w-full">
                    <div className="relative w-full h-[350px]">
                        <canvas id="marketSplitChart"></canvas>
                    </div>
                </div>
            </section>

            {/* Vendor Cards */}
            <section>
                <h2 className="text-3xl font-black mb-10 text-center uppercase tracking-widest border-b-4 border-[#FFC107] inline-block pb-2 font-heading">Top Provider Showdown</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    
                    {/* IGNXN CARD */}
                    <div className="vendor-card bg-white rounded-2xl p-6 border-2 border-[#c60000] shadow-xl relative overflow-hidden transform scale-105 z-10">
                        <div className="absolute top-0 left-0 w-2 h-full bg-[#c60000]"></div>
                        <div className="absolute top-0 right-0 bg-[#c60000] text-white text-[10px] font-bold px-2 py-1 uppercase rounded-bl-lg">Winner</div>
                        <h3 className="text-xl font-extrabold mb-1 font-heading">IGNXN</h3>
                        <p className="text-xs text-gray-400 uppercase font-bold mb-4">The Disrupter</p>
                        <div className="mb-4">
                            <div className="flex justify-between text-sm mb-1"><span>Single Unit</span> <span className="font-bold text-[#c60000]">₹{SINGLE_UNIT}</span></div>
                            <div className="flex justify-between text-sm"><span>Bulk (4+)</span> <span className="font-bold text-[#c60000]">₹{BULK_UNIT}/ea</span></div>
                        </div>
                        <p className="text-xs text-gray-500 mb-4">Direct-to-consumer pricing. No setup fees. High quality vinyl wraps.</p>
                        <span className="bg-[#c60000] text-white px-3 py-1 rounded-full text-[10px] font-black uppercase">Best Value</span>
                    </div>

                    <div className="vendor-card bg-white rounded-2xl p-6 border border-gray-100 shadow-sm relative overflow-hidden opacity-75 hover:opacity-100">
                        <div className="absolute top-0 left-0 w-2 h-full bg-[#212121]"></div>
                        <h3 className="text-xl font-extrabold mb-1 font-heading">Printo</h3>
                        <p className="text-xs text-gray-400 uppercase font-bold mb-4">Corporate Choice</p>
                        <div className="mb-4">
                            <div className="flex justify-between text-sm mb-1"><span>Single Unit</span> <span className="font-bold">₹449</span></div>
                            <div className="flex justify-between text-sm"><span>Bulk (100)</span> <span className="font-bold">₹85/ea</span></div>
                        </div>
                        <p className="text-xs text-gray-500 mb-4">Uses high-quality UV printing. Best for corporate logos on BIC or generic lighters.</p>
                    </div>

                    <div className="vendor-card bg-white rounded-2xl p-6 border border-gray-100 shadow-sm relative overflow-hidden opacity-75 hover:opacity-100">
                        <div className="absolute top-0 left-0 w-2 h-full bg-[#FFC107]"></div>
                        <h3 className="text-xl font-extrabold mb-1 font-heading">IGP / FNP</h3>
                        <p className="text-xs text-gray-400 uppercase font-bold mb-4">Gifting Giant</p>
                        <div className="mb-4">
                            <div className="flex justify-between text-sm mb-1"><span>Single Unit</span> <span className="font-bold">₹699</span></div>
                            <div className="flex justify-between text-sm"><span>Bulk (100)</span> <span className="font-bold">₹350/ea</span></div>
                        </div>
                        <p className="text-xs text-gray-500 mb-4">Specializes in personalized metal lighters. Photo engraving is their strength.</p>
                    </div>

                    <div className="vendor-card bg-white rounded-2xl p-6 border border-gray-100 shadow-sm relative overflow-hidden opacity-75 hover:opacity-100">
                        <div className="absolute top-0 left-0 w-2 h-full bg-[#00BCD4]"></div>
                        <h3 className="text-xl font-extrabold mb-1 font-heading">IG Boutiques</h3>
                        <p className="text-xs text-gray-400 uppercase font-bold mb-4">Niche Artists</p>
                        <div className="mb-4">
                            <div className="flex justify-between text-sm mb-1"><span>Single Unit</span> <span className="font-bold">₹499</span></div>
                            <div className="flex justify-between text-sm"><span>Bulk (100)</span> <span className="font-bold">₹150/ea</span></div>
                        </div>
                        <p className="text-xs text-gray-500 mb-4">Best for aesthetic photo wraps. Usually small businesses run via WhatsApp.</p>
                    </div>

                </div>
            </section>

            {/* Pricing Chart */}
            <section className="bg-white rounded-3xl p-8 shadow-xl">
                <h2 className="text-3xl font-black mb-6 font-heading">Pricing Breakdown by Brand</h2>
                <p className="text-gray-500 mb-10 max-w-2xl leading-relaxed">
                    The chart below compares the cost of a **Single Unit** versus the **Bulk Unit Price** for the most popular customization hubs in India. Notice how corporate brands like Printo offer better bulk scales, while IGNXN wins on both fronts.
                </p>
                <div className="relative w-full h-[400px]">
                    <canvas id="vendorPriceChart"></canvas>
                </div>
                <div className="mt-12 flex flex-wrap gap-4 justify-center">
                    <div className="bg-gray-100 p-4 rounded-xl border border-gray-200">
                        <span className="text-xs font-bold uppercase text-gray-400 block mb-1">Competitor Hidden Costs</span>
                        <ul className="text-sm space-y-1 text-gray-600">
                            <li>• GST (Usually 18%)</li>
                            <li>• Courier (₹60 - ₹120)</li>
                            <li>• Design Fee (₹50-₹200)</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Flexibility Scatter */}
            <section className="bg-[#212121] text-white p-10 rounded-3xl flex flex-col lg:flex-row gap-8 items-center">
                <div className="lg:w-1/2">
                    <h2 className="text-4xl font-black mb-4 uppercase font-heading text-[#c60000]">Flexibility vs. Cost</h2>
                    <p className="opacity-90 text-lg leading-relaxed mb-6">
                        Which vendor gives you the most creative freedom? Some restrict you to text, while others charge a premium for photo wraps. 
                    </p>
                    <p className="opacity-90 text-lg leading-relaxed">
                        IGNXN sits in the "Sweet Spot": <strong>Maximum Design Flexibility</strong> (Photos/Art) at the <strong>Lowest Price Premium</strong>.
                    </p>
                </div>
                <div className="lg:w-1/2 w-full h-80 bg-white rounded-2xl shadow-inner overflow-hidden">
                    <div id="flexibilityScatter" className="w-full h-full"></div>
                </div>
            </section>

            {/* Comparison Text */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <h3 className="text-2xl font-bold mb-6 text-[#00BCD4] font-heading">The Gifting Strategy</h3>
                    <p className="text-gray-600 mb-4">If you are looking for a one-time gift (Birthday, Anniversary):</p>
                    <ol className="space-y-4">
                        <li className="flex gap-4">
                            <span className="bg-[#00BCD4] text-white w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0">1</span>
                            <span className="text-sm">Competitors like **IGP** charge ₹699+ for personalization.</span>
                        </li>
                        <li className="flex gap-4">
                            <span className="bg-[#00BCD4] text-white w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0">2</span>
                            <span className="text-sm">**IGNXN** lets you customize single units starting at just ₹{SINGLE_UNIT} + customization fee.</span>
                        </li>
                    </ol>
                </div>
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <h3 className="text-2xl font-bold mb-6 text-[#FFC107] font-heading">The Branding Strategy</h3>
                    <p className="text-gray-600 mb-4">If you are looking for promotional merch (Cafes, Events):</p>
                    <ol className="space-y-4">
                        <li className="flex gap-4">
                            <span className="bg-[#FFC107] text-white w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0">1</span>
                            <span className="text-sm">**Printo** and **Vistaprint** require huge Minimum Order Quantities (MOQ) to get a good price.</span>
                        </li>
                        <li className="flex gap-4">
                            <span className="bg-[#FFC107] text-white w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0">2</span>
                            <span className="text-sm">**IGNXN** offers bulk rates (₹{BULK_UNIT}) starting at just 4 units.</span>
                        </li>
                    </ol>
                </div>
            </section>

        </main>

        <footer className="bg-[#212121] text-white py-12 px-6 mt-16 text-center border-t-8 border-[#c60000]">
            <div className="max-w-4xl mx-auto">
                <p className="text-gray-400 text-sm uppercase tracking-widest font-bold mb-4">Market Research Data - India 2025</p>
                <p className="text-gray-500 text-xs">Pricing estimates are based on public listings and are subject to change based on design complexity, shipping distances within India, and specific bulk tiers. Always check for GST inclusive prices.</p>
            </div>
        </footer>
    </div>
  );
};