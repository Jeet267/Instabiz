import { useState } from 'react';
import { products } from '../data/products';
import type { Product } from '../data/products';
import { Info, X, Zap, Cpu, Hammer, FileText } from 'lucide-react';

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const openSpecs = (product: Product) => {
    setSelectedProduct(product);
    document.body.style.overflow = 'hidden';
  };

  const closeSpecs = () => {
    setSelectedProduct(null);
    document.body.style.overflow = '';
  };

  return (
    <section id="products" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 reveal">
          <h2 className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-3">Our Machinery Range</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Heavy-Duty Industrial Sheet Metal Solutions
          </p>
          <p className="text-slate-400 text-sm mt-3">
            Click on any machinery category below to explore models, technical specifications, and operating capacities.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 reveal">
          {products.map((prod) => (
            <div
              key={prod.id}
              className="group relative flex flex-col justify-between bg-slate-900 border border-white/5 rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 hover:border-blue-500/30 hover:shadow-blue-500/5 hover:-translate-y-1.5"
            >
              {/* Product Visual */}
              <div className="relative h-52 overflow-hidden bg-slate-950">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10" />
                <img
                  src={prod.image}
                  alt={prod.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 z-20 px-2.5 py-1 bg-blue-600/80 backdrop-blur-sm border border-blue-500/30 text-[10px] font-bold tracking-wider rounded uppercase text-white">
                  Industrial Grade
                </span>
              </div>

              {/* Card Copy */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white leading-snug group-hover:text-blue-400 transition-colors duration-300">
                    {prod.title}
                  </h3>
                  <p className="text-xs text-blue-400/90 font-semibold tracking-wide mt-1.5">
                    {prod.subtitle}
                  </p>
                  <p className="text-slate-400 text-sm mt-3 leading-relaxed line-clamp-3">
                    {prod.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/5">
                  <button
                    onClick={() => openSpecs(prod)}
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-slate-850 hover:bg-blue-600 text-slate-300 hover:text-white border border-white/10 hover:border-blue-500/30 transition-all duration-300 text-xs font-bold"
                  >
                    <Info className="h-4 w-4" />
                    Technical Specifications
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Specifications Modal Overlay */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm transition-opacity duration-300">
          <div className="relative w-full max-w-3xl bg-slate-900 border border-white/10 rounded-2xl overflow-hidden max-h-[85vh] flex flex-col shadow-2xl">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between p-6 border-b border-white/10 bg-slate-950">
              <div className="text-left">
                <span className="text-[10px] text-blue-400 font-extrabold uppercase tracking-widest">
                  {selectedProduct.subtitle}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                  {selectedProduct.title}
                </h3>
              </div>
              <button
                onClick={closeSpecs}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors duration-200"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Modal Scroll Content */}
            <div className="p-6 overflow-y-auto space-y-6 text-left flex-grow">
              
              {/* Product description */}
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                  <FileText className="h-4 w-4 text-blue-500" />
                  Description Overview
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed bg-white/5 p-4 rounded-xl border border-white/5">
                  {selectedProduct.description}
                </p>
              </div>

              {/* Models / Detailed Specs */}
              {selectedProduct.models ? (
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                    <Cpu className="h-4 w-4 text-blue-500" />
                    Available Machine Models
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {selectedProduct.models.map((model, mIdx) => (
                      <div key={mIdx} className="bg-slate-950/70 border border-white/5 rounded-xl p-5">
                        <h5 className="text-sm font-bold text-white mb-3.5 border-b border-white/5 pb-2 flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                          {model.name}
                        </h5>
                        <table className="w-full text-xs">
                          <tbody>
                            {model.specs.map((spec, sIdx) => (
                              <tr key={sIdx} className="border-b border-white/5 last:border-0">
                                <td className="py-2.5 text-slate-400 font-medium pr-4">{spec.label}</td>
                                <td className="py-2.5 text-slate-200 font-semibold text-right">{spec.value}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ))}
                  </div>
                </div>
              ) : selectedProduct.specs ? (
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                    <Cpu className="h-4 w-4 text-blue-500" />
                    Product Specifications
                  </h4>
                  <div className="bg-slate-950/70 border border-white/5 rounded-xl p-5">
                    <table className="w-full text-xs">
                      <tbody>
                        {selectedProduct.specs.map((spec, sIdx) => (
                          <tr key={sIdx} className="border-b border-white/5 last:border-0">
                            <td className="py-2.5 text-slate-400 font-medium">{spec.label}</td>
                            <td className="py-2.5 text-slate-200 font-semibold text-right">{spec.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : null}

              {/* Standard Features */}
              {selectedProduct.features && (
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                    <Hammer className="h-4 w-4 text-blue-500" />
                    Standard Features & Advantages
                  </h4>
                  <ul className="space-y-2.5 bg-slate-950/40 p-4 rounded-xl border border-white/5">
                    {selectedProduct.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3 text-xs text-slate-300">
                        <Zap className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-white/10 bg-slate-950 flex justify-end">
              <button
                onClick={closeSpecs}
                className="px-5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-colors duration-200"
              >
                Close Specs
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
