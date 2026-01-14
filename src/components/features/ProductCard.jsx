const ProductCard = ({
    title = "Product Name",
    price = 0,
    image = "https://images.unsplash.com/photo-1657560566744-06d0b69f6647?q=80&w=600&auto=format&fit=crop",
    description = "Product description",
    inStock = true
}) => {
    return (
        <div className="relative flex flex-col bg-white shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 w-72 rounded-xl overflow-hidden group">
            {/* Out of Stock Badge */}
            {!inStock && (
                <div className="absolute top-3 right-3 bg-red-500/90 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full z-10 shadow-sm">
                    Out of Stock
                </div>
            )}

            <div className="w-full h-56 bg-gray-50 flex items-center justify-center p-6 bg-gradient-to-br from-gray-50 to-gray-100">
                <img
                    className={`w-full h-full object-contain transition-transform duration-500 group-hover:scale-110 ${!inStock ? 'opacity-40 grayscale' : ''}`}
                    src={image}
                    alt={title}
                />
            </div>
            <div className="p-5 flex flex-col flex-1 border-t border-gray-100">
                <div className="flex justify-between items-start mb-2">
                    <p className="text-indigo-600 font-bold text-lg leading-none mt-1">$ {price.toFixed(2)}</p>
                </div>
                <h3 className="text-slate-800 text-base font-semibold mb-2 line-clamp-1 h-6" title={title}>{title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed line-clamp-2 mb-4 h-8 flex-1">{description}</p>
                <div className="grid grid-cols-2 gap-3 mt-auto">
                    <button
                        className={`py-2 rounded-lg text-xs font-semibold transition-all ${inStock
                            ? 'bg-slate-100 text-slate-600 hover:bg-slate-200 active:scale-95'
                            : 'bg-slate-50 text-slate-400 cursor-not-allowed'
                            }`}
                        disabled={!inStock}
                    >
                        Add to cart
                    </button>
                    <button
                        className={`py-2 rounded-lg text-xs font-semibold transition-all ${inStock
                            ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md hover:shadow-indigo-200 active:scale-95'
                            : 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300'
                            }`}
                        disabled={!inStock}
                    >
                        Buy now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
