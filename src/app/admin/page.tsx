"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Edit3, Trash2, ToggleLeft, ToggleRight, Package, Tag, AlertTriangle } from "lucide-react";
import { products as initialProducts, specials as initialSpecials } from "@/lib/data";
import type { Product, Special } from "@/lib/data";

type Tab = "products" | "specials";

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>("products");
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [specials, setSpecials] = useState<Special[]>(initialSpecials);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const toggleSpecial = (id: string) => {
    setProducts((ps) =>
      ps.map((p) => (p.id === id ? { ...p, isSpecial: !p.isSpecial } : p))
    );
  };

  const deleteProduct = (id: string) => {
    setProducts((ps) => ps.filter((p) => p.id !== id));
    setDeleteConfirm(null);
  };

  const deleteSpecial = (id: string) => {
    setSpecials((ss) => ss.filter((s) => s.id !== id));
    setDeleteConfirm(null);
  };

  return (
    <div className="min-h-screen bg-brand-black">
      {/* Admin Header */}
      <div className="border-b border-white/5 bg-surface-elevated sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-brand-red flex items-center justify-center">
              <span className="font-serif text-brand-cream text-base font-bold">P</span>
            </div>
            <div>
              <span className="font-sans text-brand-cream text-sm font-600">Admin Panel</span>
              <span className="font-sans text-brand-cream/30 text-xs block">PrimeCuts Butchery</span>
            </div>
          </div>
          <a
            href="/"
            className="font-sans text-brand-cream/40 hover:text-brand-cream text-xs transition-colors duration-200"
          >
            ← Back to site
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Products", value: products.length, icon: Package },
            { label: "Active Specials", value: specials.length, icon: Tag },
            {
              label: "Special Products",
              value: products.filter((p) => p.isSpecial).length,
              icon: Tag,
            },
            {
              label: "Limited Stock",
              value: products.filter((p) => p.isLimitedStock).length,
              icon: AlertTriangle,
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="card-surface p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-sans text-brand-cream/40 text-xs tracking-wider uppercase">
                    {stat.label}
                  </span>
                  <Icon size={14} className="text-brand-gold/50" aria-hidden="true" />
                </div>
                <span className="font-serif text-brand-cream text-3xl font-bold">
                  {stat.value}
                </span>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6">
          {(["products", "specials"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2.5 font-sans text-sm font-600 tracking-wide uppercase transition-all duration-200 cursor-pointer focus-visible:outline-offset-2 ${
                tab === t
                  ? "bg-brand-red text-brand-cream"
                  : "bg-surface-card text-brand-cream/50 hover:text-brand-cream border border-white/5"
              }`}
            >
              {t}
            </button>
          ))}
          <button
            onClick={() => {
              setEditingProduct(null);
              setShowProductForm(true);
            }}
            className="ml-auto btn-gold text-xs"
          >
            <Plus size={14} aria-hidden="true" />
            Add {tab === "products" ? "Product" : "Special"}
          </button>
        </div>

        {/* Products Table */}
        <AnimatePresence mode="wait">
          {tab === "products" && (
            <motion.div
              key="products"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25 }}
              className="card-surface overflow-hidden"
            >
              <div className="overflow-x-auto">
                <table className="w-full" aria-label="Products table">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="font-sans text-brand-cream/40 text-xs tracking-wider uppercase text-left px-5 py-3.5">
                        Product
                      </th>
                      <th className="font-sans text-brand-cream/40 text-xs tracking-wider uppercase text-left px-4 py-3.5">
                        Category
                      </th>
                      <th className="font-sans text-brand-cream/40 text-xs tracking-wider uppercase text-right px-4 py-3.5">
                        Price
                      </th>
                      <th className="font-sans text-brand-cream/40 text-xs tracking-wider uppercase text-center px-4 py-3.5">
                        Special
                      </th>
                      <th className="font-sans text-brand-cream/40 text-xs tracking-wider uppercase text-center px-4 py-3.5">
                        Stock
                      </th>
                      <th className="font-sans text-brand-cream/40 text-xs tracking-wider uppercase text-right px-5 py-3.5">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product, i) => (
                      <tr
                        key={product.id}
                        className={`border-b border-white/3 hover:bg-surface-elevated/50 transition-colors duration-150 ${
                          i % 2 === 0 ? "" : "bg-surface-elevated/20"
                        }`}
                      >
                        <td className="px-5 py-3.5">
                          <div>
                            <div className="font-sans text-brand-cream text-sm font-500">
                              {product.name}
                            </div>
                            {product.badge && (
                              <span className="font-sans text-brand-red text-[10px] tracking-wider uppercase">
                                {product.badge}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="font-sans text-brand-cream/50 text-sm capitalize">
                            {product.category}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <span className="font-sans text-brand-cream text-sm tabular-nums">
                            R{product.price}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-center">
                          <button
                            onClick={() => toggleSpecial(product.id)}
                            className="text-brand-cream/50 hover:text-brand-gold transition-colors duration-200 cursor-pointer"
                            aria-label={`Toggle special for ${product.name}`}
                            aria-pressed={product.isSpecial}
                          >
                            {product.isSpecial ? (
                              <ToggleRight size={22} className="text-brand-gold" />
                            ) : (
                              <ToggleLeft size={22} />
                            )}
                          </button>
                        </td>
                        <td className="px-4 py-3.5 text-center">
                          {product.isLimitedStock ? (
                            <span className="font-sans text-brand-red text-xs font-600 tracking-wider uppercase">
                              Limited
                            </span>
                          ) : (
                            <span className="font-sans text-green-400/70 text-xs tracking-wider uppercase">
                              Available
                            </span>
                          )}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => {
                                setEditingProduct(product);
                                setShowProductForm(true);
                              }}
                              className="w-8 h-8 bg-surface-card border border-white/10 hover:border-brand-gold/40 hover:text-brand-gold text-brand-cream/50 flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-offset-2"
                              aria-label={`Edit ${product.name}`}
                            >
                              <Edit3 size={13} />
                            </button>
                            <button
                              onClick={() => setDeleteConfirm(product.id)}
                              className="w-8 h-8 bg-surface-card border border-white/10 hover:border-brand-red/40 hover:text-brand-red text-brand-cream/50 flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-offset-2"
                              aria-label={`Delete ${product.name}`}
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* Specials Table */}
          {tab === "specials" && (
            <motion.div
              key="specials"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25 }}
              className="card-surface overflow-hidden"
            >
              <div className="overflow-x-auto">
                <table className="w-full" aria-label="Specials table">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="font-sans text-brand-cream/40 text-xs tracking-wider uppercase text-left px-5 py-3.5">
                        Special
                      </th>
                      <th className="font-sans text-brand-cream/40 text-xs tracking-wider uppercase text-right px-4 py-3.5">
                        Original
                      </th>
                      <th className="font-sans text-brand-cream/40 text-xs tracking-wider uppercase text-right px-4 py-3.5">
                        Sale Price
                      </th>
                      <th className="font-sans text-brand-cream/40 text-xs tracking-wider uppercase text-left px-4 py-3.5">
                        Valid Until
                      </th>
                      <th className="font-sans text-brand-cream/40 text-xs tracking-wider uppercase text-center px-4 py-3.5">
                        Stock
                      </th>
                      <th className="font-sans text-brand-cream/40 text-xs tracking-wider uppercase text-right px-5 py-3.5">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {specials.map((special, i) => (
                      <tr
                        key={special.id}
                        className={`border-b border-white/3 hover:bg-surface-elevated/50 transition-colors duration-150 ${
                          i % 2 === 0 ? "" : "bg-surface-elevated/20"
                        }`}
                      >
                        <td className="px-5 py-3.5">
                          <div>
                            <div className="font-sans text-brand-cream text-sm font-500">
                              {special.title}
                            </div>
                            <div className="font-sans text-brand-cream/40 text-xs mt-0.5 line-clamp-1">
                              {special.description}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <span className="font-sans text-brand-cream/40 text-sm tabular-nums line-through">
                            R{special.originalPrice}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <span className="font-sans text-brand-gold text-sm tabular-nums font-600">
                            R{special.salePrice}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="font-sans text-brand-cream/50 text-xs">
                            {new Date(special.validUntil).toLocaleDateString("en-ZA")}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-center">
                          {special.isLimitedStock ? (
                            <span className="font-sans text-brand-red text-xs font-600 tracking-wider uppercase">
                              Limited
                            </span>
                          ) : (
                            <span className="font-sans text-green-400/70 text-xs tracking-wider uppercase">
                              Available
                            </span>
                          )}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <button
                            onClick={() => setDeleteConfirm(`special-${special.id}`)}
                            className="w-8 h-8 bg-surface-card border border-white/10 hover:border-brand-red/40 hover:text-brand-red text-brand-cream/50 flex items-center justify-center ml-auto transition-all duration-200 cursor-pointer focus-visible:outline-offset-2"
                            aria-label={`Delete ${special.title}`}
                          >
                            <Trash2 size={13} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Delete confirmation dialog */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Confirm deletion"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="bg-surface-elevated border border-white/10 p-6 max-w-sm w-full"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 bg-brand-red/10 border border-brand-red/20 flex items-center justify-center">
                  <AlertTriangle size={16} className="text-brand-red" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-brand-cream text-lg font-bold">
                  Confirm Delete
                </h3>
              </div>
              <p className="font-sans text-brand-cream/60 text-sm mb-6">
                This action cannot be undone. The item will be permanently removed.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="btn-outline flex-1 justify-center text-xs"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (deleteConfirm.startsWith("special-")) {
                      deleteSpecial(deleteConfirm.replace("special-", ""));
                    } else {
                      deleteProduct(deleteConfirm);
                    }
                  }}
                  className="flex-1 bg-brand-red hover:bg-brand-red-light text-brand-cream font-sans font-600 text-xs tracking-wider uppercase px-4 py-3 transition-colors duration-200 cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Product Form Modal */}
      <AnimatePresence>
        {showProductForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={editingProduct ? "Edit product" : "Add product"}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="bg-surface-elevated border border-white/10 p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              <h3 className="font-serif text-brand-cream text-xl font-bold mb-6">
                {editingProduct ? "Edit Product" : "Add New Product"}
              </h3>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setShowProductForm(false);
                  setEditingProduct(null);
                }}
                className="space-y-4"
              >
                {[
                  { label: "Product Name", name: "name", type: "text", defaultValue: editingProduct?.name },
                  { label: "Price (R)", name: "price", type: "number", defaultValue: editingProduct?.price },
                  { label: "Price Unit", name: "priceUnit", type: "text", defaultValue: editingProduct?.priceUnit },
                  { label: "Image URL", name: "image", type: "url", defaultValue: editingProduct?.image },
                ].map((field) => (
                  <div key={field.name}>
                    <label
                      htmlFor={field.name}
                      className="font-sans text-brand-cream/60 text-xs tracking-wider uppercase block mb-1.5"
                    >
                      {field.label}
                    </label>
                    <input
                      id={field.name}
                      name={field.name}
                      type={field.type}
                      defaultValue={field.defaultValue as string}
                      required
                      className="w-full bg-surface-DEFAULT border border-white/10 text-brand-cream text-sm font-sans px-3 py-2.5 focus:outline-none focus:border-brand-gold/50 transition-colors duration-200"
                    />
                  </div>
                ))}

                <div>
                  <label
                    htmlFor="category"
                    className="font-sans text-brand-cream/60 text-xs tracking-wider uppercase block mb-1.5"
                  >
                    Category
                  </label>
                  <select
                    id="category"
                    name="category"
                    defaultValue={editingProduct?.category}
                    className="w-full bg-surface-DEFAULT border border-white/10 text-brand-cream text-sm font-sans px-3 py-2.5 appearance-none focus:outline-none focus:border-brand-gold/50 transition-colors duration-200 cursor-pointer"
                  >
                    {["beef", "chicken", "lamb", "boerewors", "pork", "specials"].map((c) => (
                      <option key={c} value={c} className="bg-surface-elevated capitalize">
                        {c.charAt(0).toUpperCase() + c.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="description"
                    className="font-sans text-brand-cream/60 text-xs tracking-wider uppercase block mb-1.5"
                  >
                    Description
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    defaultValue={editingProduct?.description}
                    rows={3}
                    className="w-full bg-surface-DEFAULT border border-white/10 text-brand-cream text-sm font-sans px-3 py-2.5 focus:outline-none focus:border-brand-gold/50 transition-colors duration-200 resize-none"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => { setShowProductForm(false); setEditingProduct(null); }}
                    className="btn-outline flex-1 justify-center text-xs"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-gold flex-1 justify-center text-xs">
                    {editingProduct ? "Save Changes" : "Add Product"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
