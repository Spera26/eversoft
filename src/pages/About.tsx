import { motion } from 'framer-motion'
import {
  FiArrowRight,
  FiFeather,
  FiGift,
  FiHeart,
  FiScissors,
  FiStar,
  FiTarget,
} from 'react-icons/fi'

const processSteps = [
  'Share your idea',
  'Choose product and thread colors',
  'Approve the embroidery direction',
  'Receive a handmade keepsake',
]

const timeline = [
  { year: 'Step 01', text: 'Personal stories and references are collected.' },
  { year: 'Step 02', text: 'Design details are translated into stitch-ready artwork.' },
  { year: 'Step 03', text: 'Each piece is embroidered, finished and checked by hand.' },
  { year: 'Step 04', text: 'Your order is packed for gifting or personal use.' },
]

function About() {
  return (
    <section className="about-section scroll-section" id="about">
      <motion.div
        className="about-hero embroidery-pattern"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
      >
        <div className="about-hero-copy">
          <span className="eyebrow">About Eversoft</span>
          <h2>Handmade embroidery for memories worth keeping</h2>
          <p>
            Eversoft is a passionate embroidery studio creating handmade
            personalized gifts and custom embroidery for every occasion.
          </p>
        </div>
        <motion.div
          className="about-illustration"
          aria-hidden="true"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="thread-line" />
          <FiScissors />
          <strong>Eversoft</strong>
        </motion.div>
      </motion.div>

      <div className="about-feature-grid">
        <motion.article
          className="about-feature-card"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
        >
          <span className="reason-icon">
            <FiHeart aria-hidden="true" />
          </span>
          <h3>Our Story</h3>
          <p>
            Eversoft began with a love for thoughtful handmade details: names on
            gifts, portraits in thread, and everyday pieces made personal.
          </p>
        </motion.article>

        <motion.article
          className="about-feature-card"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ delay: 0.06 }}
        >
          <span className="reason-icon">
            <FiTarget aria-hidden="true" />
          </span>
          <h3>Mission</h3>
          <p>
            To turn personal ideas into premium embroidered keepsakes with care,
            clarity and reliable craftsmanship.
          </p>
        </motion.article>

        <motion.article
          className="about-feature-card"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ delay: 0.12 }}
        >
          <span className="reason-icon">
            <FiStar aria-hidden="true" />
          </span>
          <h3>Vision</h3>
          <p>
            To become a trusted studio for meaningful embroidered gifts,
            personalized outfits and occasion-ready custom designs.
          </p>
        </motion.article>
      </div>

      <motion.div
        className="about-process"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
      >
        <div className="section-heading">
          <span className="eyebrow">Our Process</span>
          <h2>From idea to finished stitch</h2>
        </div>
        <div className="process-grid">
          {processSteps.map((step, index) => (
            <motion.article
              className="process-card"
              key={step}
              whileHover={{ y: -6 }}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{step}</h3>
            </motion.article>
          ))}
        </div>
      </motion.div>

      <div className="craftsmanship-section">
        <motion.div
          className="craftsmanship-copy"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
        >
          <span className="eyebrow">Meet the Craftsmanship</span>
          <h2>Every thread is chosen with intention</h2>
          <p>
            The studio focuses on neat finishing, balanced colors, durable
            stitching and gift-ready presentation so each order feels personal
            and polished.
          </p>
        </motion.div>
        <motion.div
          className="craftsmanship-panel"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
        >
          <FiFeather aria-hidden="true" />
          <FiGift aria-hidden="true" />
          <FiScissors aria-hidden="true" />
        </motion.div>
      </div>

      <motion.div
        className="timeline-section"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
      >
        <div className="section-heading">
          <span className="eyebrow">Timeline</span>
          <h2>A clear path for every custom piece</h2>
        </div>
        <div className="timeline-list">
          {timeline.map((item) => (
            <article className="timeline-item" key={item.year}>
              <span>{item.year}</span>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="about-cta embroidery-pattern"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
      >
        <div>
          <span className="eyebrow">Call To Action</span>
          <h2>Ready to make something personal?</h2>
        </div>
        <a className="button button-primary" href="#custom-order">
          Request Custom Order
          <FiArrowRight aria-hidden="true" />
        </a>
      </motion.div>
    </section>
  )
}

export default About
