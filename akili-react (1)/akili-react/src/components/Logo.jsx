import './Logo.css'

export default function Logo({ onClick }) {
  return (
    <a
      className="logo-block"
      href="#hero"
      onClick={(e) => { e.preventDefault(); onClick?.() }}
    >
      <span className="logo-name">AKILI</span>
      <span className="logo-sub">intelligence</span>
    </a>
  )
}
