

function Footer() {
  return (
    <footer className="site-footer">
      <span className="footer-brand">goodfinds<span>.</span></span>
      <span>A little marketplace with a lot of heart.</span>
      <span>© {new Date().getFullYear()} Goodfinds</span>
    </footer>
  )
}

export default Footer