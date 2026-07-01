import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa'

const instagramUrl =
  'https://www.instagram.com/ever.soft_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=='

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div>
          <p className="footer-brand">Eversoft</p>
          <p className="footer-tagline">
            Personalized embroidery for keepsakes, gifts and outfits.
          </p>
        </div>
        <div className="social-icons" aria-label="Social links">
          <span aria-hidden="true">
            <FaFacebookF />
          </span>
          <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram">
            <FaInstagram />
          </a>
          <span aria-hidden="true">
            <FaWhatsapp />
          </span>
        </div>
        <p className="copyright">
          Copyright &copy; {new Date().getFullYear()} Eversoft
        </p>
      </div>
    </footer>
  )
}

export default Footer
