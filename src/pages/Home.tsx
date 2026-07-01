import { motion } from 'framer-motion'
import {
  FiArrowRight,
  FiClock,
  FiGift,
  FiHeart,
  FiScissors,
  FiStar,
} from 'react-icons/fi'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

const reasons = [
  { title: 'Handmade with Care', icon: FiHeart },
  { title: 'Premium Threads', icon: FiStar },
  { title: 'Custom Designs', icon: FiScissors },
  { title: 'Perfect Gifts', icon: FiGift },
  { title: 'Fast Delivery', icon: FiClock },
]

const categories = [
  'Keychains',
  'Handkerchiefs',
  'Shirts',
  'Portrait Embroidery',
  'Wallets',
  'Tote Bags',
  'Name Boards',
  'Gift Sets',
]

function Home() {
  return (
    <section className="home-page scroll-section" id="home" aria-label="Home">
      <motion.section
        className="hero-section embroidery-pattern"
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.14 }}
      >
        <div className="hero-copy">
          <motion.span className="eyebrow" variants={fadeUp}>
            Personalized embroidery
          </motion.span>
          <motion.h1 variants={fadeUp}>Embroidery Crafted with Love</motion.h1>
          <motion.p variants={fadeUp}>
            Personalized embroidery that transforms your memories, outfits and
            gifts into timeless keepsakes.
          </motion.p>
          <motion.div className="hero-actions" variants={fadeUp}>
            <motion.a
              href="#products"
              className="button button-primary"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Browse Collection
              <FiArrowRight aria-hidden="true" />
            </motion.a>
            <motion.a
              href="#custom-order"
              className="button button-secondary"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Request Custom Order
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          className="hero-image-card"
          initial={{ opacity: 0, scale: 0.94, rotate: -1.5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
        >
          <div className="hero-image-placeholder">
            <span>Premium Hero Image</span>
          </div>
        </motion.div>
      </motion.section>

      <motion.section
        className="content-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        transition={{ staggerChildren: 0.1 }}
      >
        <motion.div className="section-heading" variants={fadeUp}>
          <span className="eyebrow">Why Choose Us</span>
          <h2>Thoughtful details in every stitch</h2>
        </motion.div>
        <div className="reason-grid">
          {reasons.map((reason) => {
            const Icon = reason.icon

            return (
              <motion.article
                className="reason-card"
                key={reason.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
              >
                <span className="reason-icon">
                  <Icon aria-hidden="true" />
                </span>
                <h3>{reason.title}</h3>
              </motion.article>
            )
          })}
        </div>
      </motion.section>

      <motion.section
        className="content-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ staggerChildren: 0.08 }}
      >
        <motion.div className="section-heading" variants={fadeUp}>
          <span className="eyebrow">Featured Categories</span>
          <h2>Explore elegant everyday keepsakes</h2>
        </motion.div>
        <div className="category-grid">
          {categories.map((category) => (
            <motion.article
              className="category-card"
              key={category}
              variants={fadeUp}
              whileHover={{ y: -8, scale: 1.01 }}
            >
              <div className="category-art" aria-hidden="true" />
              <h3>{category}</h3>
            </motion.article>
          ))}
        </div>
      </motion.section>

      <motion.section
        className="cta-section embroidery-pattern"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.6 }}
      >
        <span className="eyebrow">Custom made for you</span>
        <h2>Turn a simple idea into something unforgettable.</h2>
        <motion.a
          href="#custom-order"
          className="button button-primary"
          whileHover={{ y: -3, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Request Custom Order
          <FiArrowRight aria-hidden="true" />
        </motion.a>
      </motion.section>
    </section>
  )
}

export default Home
