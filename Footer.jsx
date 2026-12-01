const currentYear = new Date().getFullYear();

function Footer() {
  return (
    <footer>
      <p>Copyright © {currentYear} Developer Profiles</p>
    </footer>
  );
}

export default Footer;