import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Plus, MessageSquare, ChevronDown, ChevronUp, Send } from 'lucide-react';

export default function ProductCard({ product, addToCart, onAddReview }) {
  const [showReviews, setShowReviews] = useState(false);
  const [newReview, setNewReview] = useState({ user: '', rating: 5, comment: '' });

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!newReview.user || !newReview.comment) return;
    onAddReview(product.id, newReview);
    setNewReview({ user: '', rating: 5, comment: '' });
  };

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="group bg-white dark:bg-neutral-900 rounded-3xl overflow-hidden border border-neutral-200 dark:border-neutral-800 hover:shadow-2xl transition-all duration-500 flex flex-col"
    >
      <div className="relative aspect-square overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 bg-white/90 dark:bg-neutral-900/90 backdrop-blur px-3 py-1 rounded-full flex items-center gap-1 text-sm font-bold shadow-sm">
          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" /> {product.rating}
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex-1">
          <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">{product.category}</span>
          <h3 className="text-xl font-bold mt-1 mb-2">{product.name}</h3>
          <p className="text-neutral-500 dark:text-neutral-400 text-sm line-clamp-2 mb-4">
            {product.description}
          </p>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="text-2xl font-black text-orange-600">
            {product.price} <span className="text-sm font-normal text-neutral-500">ETB</span>
          </div>
          <button 
            onClick={() => addToCart(product)}
            className="bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 px-6 py-2 rounded-full font-bold hover:bg-orange-600 dark:hover:bg-orange-500 hover:text-white transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>

        <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800">
          <button 
            onClick={() => setShowReviews(!showReviews)}
            className="flex items-center gap-2 text-sm font-bold text-neutral-500 hover:text-orange-600 transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            {product.reviews.length} Reviews
            {showReviews ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          <AnimatePresence>
            {showReviews && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="space-y-4 mt-4 max-h-60 overflow-y-auto pr-2 scrollbar-hide">
                  {product.reviews.map(review => (
                    <div key={review.id} className="bg-neutral-50 dark:bg-neutral-800/50 p-3 rounded-2xl">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-sm">{review.user}</span>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                          <span className="text-xs font-bold">{review.rating}</span>
                        </div>
                      </div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 italic">"{review.comment}"</p>
                    </div>
                  ))}

                  <form onSubmit={handleSubmitReview} className="mt-6 space-y-3 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                    <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">Leave a review</p>
                    <div className="grid grid-cols-2 gap-2">
                      <input 
                        type="text" 
                        placeholder="Your Name"
                        className="text-xs p-2 bg-neutral-100 dark:bg-neutral-800 rounded-lg border-none focus:ring-1 focus:ring-orange-500"
                        value={newReview.user}
                        onChange={e => setNewReview({...newReview, user: e.target.value})}
                      />
                      <select 
                        className="text-xs p-2 bg-neutral-100 dark:bg-neutral-800 rounded-lg border-none focus:ring-1 focus:ring-orange-500"
                        value={newReview.rating}
                        onChange={e => setNewReview({...newReview, rating: Number(e.target.value)})}
                      >
                        {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} Stars</option>)}
                      </select>
                    </div>
                    <div className="relative">
                      <textarea 
                        placeholder="Your comment..."
                        rows="2"
                        className="w-full text-xs p-2 pr-10 bg-neutral-100 dark:bg-neutral-800 rounded-lg border-none focus:ring-1 focus:ring-orange-500 resize-none"
                        value={newReview.comment}
                        onChange={e => setNewReview({...newReview, comment: e.target.value})}
                      />
                      <button 
                        type="submit"
                        className="absolute right-2 bottom-2 p-1.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
                      >
                        <Send className="w-3 h-3" />
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
