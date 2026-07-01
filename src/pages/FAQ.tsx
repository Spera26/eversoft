import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { FiChevronDown } from 'react-icons/fi'

const faqs = [
  {
    question: 'How long does embroidery take?',
    answer:
      'Most custom embroidery orders take 3 to 7 working days depending on design complexity, quantity and finishing requirements.',
  },
  {
    question: 'Can I customize my design?',
    answer:
      'Yes. Names, colors, fonts, motifs, layout and product type can be customized based on the embroidery surface.',
  },
  {
    question: 'Can I provide my own artwork?',
    answer:
      'Yes. You can share reference images, sketches, logos or photos. The design may be simplified slightly for clean embroidery output.',
  },
  {
    question: 'How should I wash embroidered products?',
    answer:
      'Gentle hand wash is recommended. Avoid harsh brushing over embroidery, bleach and high-heat ironing directly on the stitched area.',
  },
  {
    question: 'What payment methods are accepted?',
    answer:
      'Payment options can include UPI, bank transfer and other commonly used digital payment methods once the order is confirmed.',
  },
  {
    question: 'Do you deliver across India?',
    answer:
      'Yes, delivery across India can be arranged based on product type, delivery address and courier availability.',
  },
]

function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0)

  return (
    <section className="faq-section scroll-section" id="faq">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <span className="eyebrow">FAQ</span>
        <h2>Answers before you place an order</h2>
      </motion.div>

      <div className="faq-list">
        {faqs.map((faq, index) => {
          const isOpen = activeIndex === index

          return (
            <motion.article
              className="faq-item"
              key={faq.question}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.04 }}
            >
              <button
                type="button"
                className="faq-trigger"
                onClick={() => setActiveIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
              >
                <span>{faq.question}</span>
                <motion.span animate={{ rotate: isOpen ? 180 : 0 }}>
                  <FiChevronDown aria-hidden="true" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    className="faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24 }}
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}

export default FAQ
