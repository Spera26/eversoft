import { motion } from 'framer-motion'
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
} from 'react-icons/fa'
import { FiClock, FiMail, FiMapPin, FiSend } from 'react-icons/fi'

const instagramUrl =
  'https://www.instagram.com/ever.soft_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=='

const contactItems = [
  {
    label: 'WhatsApp',
    value: '+91 98765 43210',
    icon: FaWhatsapp,
  },
  {
    label: 'Instagram',
    value: '@ever.soft_',
    href: instagramUrl,
    icon: FaInstagram,
  },
  {
    label: 'Facebook',
    value: 'Eversoft Embroidery',
    icon: FaFacebookF,
  },
  {
    label: 'Email',
    value: 'hello@eversoft.example',
    icon: FiMail,
  },
  {
    label: 'Business Hours',
    value: 'Mon - Sat, 10:00 AM - 7:00 PM',
    icon: FiClock,
  },
  {
    label: 'Location',
    value: 'Coimbatore, Tamil Nadu, India',
    icon: FiMapPin,
  },
]

function Contact() {
  return (
    <section className="contact-section scroll-section" id="contact">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <span className="eyebrow">Contact</span>
        <h2>Let us stitch something meaningful for you</h2>
      </motion.div>
      <div className="contact-layout">
        <motion.div
          className="contact-info-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          transition={{ staggerChildren: 0.06 }}
        >
          {contactItems.map((item) => {
            const Icon = item.icon

            return (
              <motion.article
                className="contact-info-card"
                key={item.label}
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: { opacity: 1, y: 0 },
                }}
                whileHover={{ y: -5 }}
              >
                <span className="contact-icon">
                  <Icon aria-hidden="true" />
                </span>
                <div>
                  <h3>{item.label}</h3>
                  {'href' in item ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="contact-link"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p>{item.value}</p>
                  )}
                </div>
              </motion.article>
            )
          })}
        </motion.div>

        <motion.form
          className="quick-contact-form"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
        >
          <h3>Quick Contact Form</h3>
          <label>
            <span>Name</span>
            <input type="text" placeholder="Your name" />
          </label>
          <label>
            <span>Email or Phone</span>
            <input type="text" placeholder="How can we reach you?" />
          </label>
          <label>
            <span>Message</span>
            <textarea rows={4} placeholder="Tell us what you need" />
          </label>
          <button type="button" className="button button-primary">
            Send Message
            <FiSend aria-hidden="true" />
          </button>
        </motion.form>
      </div>

      <motion.div
        className="map-placeholder embroidery-pattern"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
      >
        <div>
          <FiMapPin aria-hidden="true" />
          <strong>Embedded Google Map Placeholder</strong>
          <span>Coimbatore, Tamil Nadu</span>
        </div>
      </motion.div>
    </section>
  )
}

export default Contact
