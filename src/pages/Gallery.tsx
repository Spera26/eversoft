import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { FiMaximize2, FiX } from 'react-icons/fi'

const filters = [
  'All',
  'Portrait',
  'Keychains',
  'Handkerchiefs',
  'Shirts',
  'Tote Bags',
  'Wallets',
  'Name Boards',
  'Gift Sets',
]

const galleryItems = [
  {
    title: 'Keepsake Portrait',
    category: 'Portrait',
    description: 'A soft stitched portrait layout for memorable moments.',
  },
  {
    title: 'Initial Keychain',
    category: 'Keychains',
    description: 'Compact personalized detail for everyday carry.',
  },
  {
    title: 'Floral Handkerchief',
    category: 'Handkerchiefs',
    description: 'Delicate threadwork for a refined personal accessory.',
  },
  {
    title: 'Monogram Shirt',
    category: 'Shirts',
    description: 'Clean custom initials finished with premium thread.',
  },
  {
    title: 'Market Tote',
    category: 'Tote Bags',
    description: 'Elegant embroidered artwork on a useful daily bag.',
  },
  {
    title: 'Classic Wallet',
    category: 'Wallets',
    description: 'Small custom accents made for thoughtful gifting.',
  },
  {
    title: 'Welcome Name Board',
    category: 'Name Boards',
    description: 'A warm stitched name display for special spaces.',
  },
  {
    title: 'Curated Gift Set',
    category: 'Gift Sets',
    description: 'Coordinated embroidered pieces for meaningful occasions.',
  },
  {
    title: 'Pet Portrait Patch',
    category: 'Portrait',
    description: 'A charming portrait-style piece with expressive details.',
  },
]

type GalleryItem = (typeof galleryItems)[number]

function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [previewItem, setPreviewItem] = useState<GalleryItem | null>(null)

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All') {
      return galleryItems
    }

    return galleryItems.filter((item) => item.category === activeFilter)
  }, [activeFilter])

  return (
    <section className="gallery-page scroll-section" id="gallery" aria-label="Gallery">
      <motion.div
        className="gallery-heading"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <span className="eyebrow">Gallery</span>
        <h1>Explore embroidered keepsakes</h1>
      </motion.div>

      <div className="gallery-filters" aria-label="Gallery filters">
        {filters.map((filter) => (
          <motion.button
            type="button"
            key={filter}
            className={
              activeFilter === filter
                ? 'gallery-filter active'
                : 'gallery-filter'
            }
            onClick={() => setActiveFilter(filter)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
          >
            {filter}
          </motion.button>
        ))}
      </div>

      <motion.div className="gallery-grid" layout>
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, index) => (
            <motion.article
              className="gallery-card"
              key={item.title}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.28, delay: index * 0.03 }}
              whileHover={{ y: -8 }}
            >
              <button
                type="button"
                className="gallery-image-button"
                onClick={() => setPreviewItem(item)}
                aria-label={`Preview ${item.title}`}
              >
                <span className="gallery-image-placeholder">
                  <span>{item.category}</span>
                </span>
                <span className="gallery-zoom">
                  <FiMaximize2 aria-hidden="true" />
                </span>
              </button>
              <div className="gallery-card-body">
                <span>{item.category}</span>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {previewItem && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${previewItem.title} preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewItem(null)}
          >
            <motion.div
              className="lightbox-panel"
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setPreviewItem(null)}
                aria-label="Close preview"
              >
                <FiX aria-hidden="true" />
              </button>
              <div className="lightbox-image gallery-image-placeholder">
                <span>{previewItem.category}</span>
              </div>
              <div className="lightbox-copy">
                <span className="eyebrow">{previewItem.category}</span>
                <h2>{previewItem.title}</h2>
                <p>{previewItem.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Gallery
