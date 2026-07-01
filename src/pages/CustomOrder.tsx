import { motion } from 'framer-motion'
import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { FiCheckCircle, FiUploadCloud } from 'react-icons/fi'

const productCategories = [
  'Keychains',
  'Handkerchief',
  'Shirt Embroidery',
  'T-Shirt Embroidery',
  'Photo Embroidery',
  'Name Boards',
  'Wallet Embroidery',
  'Tote Bag Embroidery',
  'Customized Gifts',
  'Customized Outfit Embroidery',
]

type CustomOrderForm = {
  customerName: string
  phoneNumber: string
  whatsappNumber: string
  email: string
  productCategory: string
  quantity: number
  budget: string
  occasion: string
  description: string
  referenceImages: FileList
  preferredDeliveryDate: string
  needDelivery: 'Yes' | 'No'
  deliveryAddress: string
}

function CustomOrder() {
  const [notification, setNotification] = useState<{
    type: 'success'
    message: string
  } | null>(null)
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CustomOrderForm>({
    defaultValues: {
      needDelivery: 'No',
    },
  })

  const needDelivery = useWatch({ control, name: 'needDelivery' })

  const onSubmit = async () => {
    setNotification(null)
    setNotification({
      type: 'success',
      message:
        'Request captured locally. Backend connection can be added later.',
    })
    reset()
  }

  return (
    <motion.section
      className="custom-order-page scroll-section"
      id="custom-order"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
    >
      <div className="custom-order-intro embroidery-pattern">
        <div>
          <span className="eyebrow">Custom Order</span>
          <h2>Create embroidery around your idea</h2>
          <p>
            Share the details for your personalized piece. No backend is
            connected yet, so this form only validates and confirms the request
            on the page.
          </p>
        </div>
      </div>

      <form className="order-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="form-grid">
          <label className="form-field">
            <span>Customer Name</span>
            <input
              type="text"
              {...register('customerName', {
                required: 'Customer name is required',
                minLength: {
                  value: 2,
                  message: 'Enter at least 2 characters',
                },
              })}
            />
            {errors.customerName && <em>{errors.customerName.message}</em>}
          </label>

          <label className="form-field">
            <span>Phone Number</span>
            <input
              type="tel"
              {...register('phoneNumber', {
                required: 'Phone number is required',
                pattern: {
                  value: /^[0-9+\-\s()]{7,15}$/,
                  message: 'Enter a valid phone number',
                },
              })}
            />
            {errors.phoneNumber && <em>{errors.phoneNumber.message}</em>}
          </label>

          <label className="form-field">
            <span>WhatsApp Number</span>
            <input
              type="tel"
              {...register('whatsappNumber', {
                required: 'WhatsApp number is required',
                pattern: {
                  value: /^[0-9+\-\s()]{7,15}$/,
                  message: 'Enter a valid WhatsApp number',
                },
              })}
            />
            {errors.whatsappNumber && <em>{errors.whatsappNumber.message}</em>}
          </label>

          <label className="form-field">
            <span>Email</span>
            <input
              type="email"
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Enter a valid email address',
                },
              })}
            />
            {errors.email && <em>{errors.email.message}</em>}
          </label>

          <label className="form-field">
            <span>Product Category</span>
            <select
              {...register('productCategory', {
                required: 'Select a product category',
              })}
            >
              <option value="">Select category</option>
              {productCategories.map((category) => (
                <option value={category} key={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.productCategory && (
              <em>{errors.productCategory.message}</em>
            )}
          </label>

          <label className="form-field">
            <span>Quantity</span>
            <input
              type="number"
              min="1"
              {...register('quantity', {
                required: 'Quantity is required',
                valueAsNumber: true,
                min: {
                  value: 1,
                  message: 'Quantity must be at least 1',
                },
              })}
            />
            {errors.quantity && <em>{errors.quantity.message}</em>}
          </label>

          <label className="form-field">
            <span>Budget</span>
            <input
              type="text"
              placeholder="Example: Rs. 1,500"
              {...register('budget', {
                required: 'Budget is required',
              })}
            />
            {errors.budget && <em>{errors.budget.message}</em>}
          </label>

          <label className="form-field">
            <span>Occasion</span>
            <input
              type="text"
              placeholder="Birthday, wedding, anniversary..."
              {...register('occasion', {
                required: 'Occasion is required',
              })}
            />
            {errors.occasion && <em>{errors.occasion.message}</em>}
          </label>

          <label className="form-field">
            <span>Preferred Delivery Date</span>
            <input
              type="date"
              {...register('preferredDeliveryDate', {
                required: 'Preferred delivery date is required',
              })}
            />
            {errors.preferredDeliveryDate && (
              <em>{errors.preferredDeliveryDate.message}</em>
            )}
          </label>

          <fieldset className="form-field radio-field">
            <legend>Need Delivery?</legend>
            <label>
              <input type="radio" value="Yes" {...register('needDelivery')} />
              Yes
            </label>
            <label>
              <input type="radio" value="No" {...register('needDelivery')} />
              No
            </label>
          </fieldset>

          <label className="form-field form-field-wide">
            <span>Description</span>
            <textarea
              rows={5}
              placeholder="Tell us about the design, colors, names, text, size or special instructions."
              {...register('description', {
                required: 'Description is required',
                minLength: {
                  value: 20,
                  message: 'Please add at least 20 characters',
                },
              })}
            />
            {errors.description && <em>{errors.description.message}</em>}
          </label>

          <label className="form-field file-field form-field-wide">
            <span>Upload Reference Images</span>
            <div className="file-drop">
              <FiUploadCloud aria-hidden="true" />
              <strong>Choose images</strong>
              <small>PNG, JPG or WEBP references</small>
            </div>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              multiple
              {...register('referenceImages')}
            />
          </label>

          <label className="form-field form-field-wide">
            <span>Delivery Address</span>
            <textarea
              rows={4}
              disabled={needDelivery === 'No'}
              placeholder={
                needDelivery === 'Yes'
                  ? 'Enter complete delivery address'
                  : 'Enable delivery to add address'
              }
              {...register('deliveryAddress', {
                validate: (value) =>
                  needDelivery === 'No' ||
                  value.trim().length >= 10 ||
                  'Delivery address is required',
              })}
            />
            {errors.deliveryAddress && (
              <em>{errors.deliveryAddress.message}</em>
            )}
          </label>
        </div>

        {notification && (
          <p className={`form-notification ${notification.type}`}>
            <FiCheckCircle aria-hidden="true" />
            {notification.message}
          </p>
        )}

        <motion.button
          type="submit"
          className="button button-primary submit-button"
          disabled={isSubmitting}
          whileHover={{ y: -3, scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Request'}
        </motion.button>
      </form>
    </motion.section>
  )
}

export default CustomOrder
