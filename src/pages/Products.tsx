import { motion } from 'framer-motion'
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi'

const products = [
  {
    title: 'Keychains',
    description: 'Personalized mini keepsakes with initials, names or motifs.',
    price: '₹149',
  },
  {
    title: 'Handkerchief',
    description: 'Soft embroidered details for everyday elegance and gifting.',
    price: '₹199',
  },
  {
    title: 'Shirt Embroidery',
    description: 'Premium monograms, names and subtle motifs for shirts.',
    price: '₹299',
  },
  {
    title: 'T-Shirt Embroidery',
    description: 'Clean custom threadwork for casual tees and statement looks.',
    price: '₹349',
  },
  {
    title: 'Photo Embroidery',
    description: 'Portrait-inspired stitched artwork from your favorite photo.',
    price: '₹999',
  },
  {
    title: 'Name Boards',
    description: 'Warm custom name displays for rooms, doors and celebrations.',
    price: '₹799',
  },
  {
    title: 'Wallet Embroidery',
    description: 'Compact personalization for wallets and gift accessories.',
    price: '₹249',
  },
  {
    title: 'Tote Bag Embroidery',
    description: 'Useful tote bags finished with custom names or artwork.',
    price: '₹449',
  },
  {
    title: 'Customized Gifts',
    description: 'Gift-ready embroidered pieces made around your occasion.',
    price: '₹399',
  },
  {
    title: 'Customized Outfit Embroidery',
    description: 'Special embroidery accents for outfits, events and memories.',
    price: '₹599',
  },
]

function Products() {
  return (
    <section className="products-section scroll-section" id="products">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <span className="eyebrow">Products</span>
        <h2>Personalized embroidery for every kind of keepsake</h2>
      </motion.div>
      <div className="product-grid">
        {products.map((product, index) => (
          <motion.article
            className="product-card"
            key={product.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.35, delay: index * 0.03 }}
            whileHover={{ y: -6 }}
          >
            <div className="product-image" aria-hidden="true">
              <span>{product.title}</span>
            </div>
            <div className="product-card-body">
              <span className="custom-badge">
                <FiCheckCircle aria-hidden="true" />
                Customization Available
              </span>
              <h3>{product.title}</h3>
              <p>{product.description}</p>
              <div className="product-card-footer">
                <div>
                  <span className="price-label">Starting Price</span>
                  <strong>{product.price}</strong>
                </div>
                <a className="quote-button" href="#custom-order">
                  Request Quote
                  <FiArrowRight aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default Products
