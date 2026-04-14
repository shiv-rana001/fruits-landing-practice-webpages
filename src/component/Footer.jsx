import React from 'react';
import '../footer.css';

const Footer = () => {
  return (
    <footer className='footer-container'>
      <section className='footer-brand'>
        <div className='site-name'>site name</div>
        <div className='social-icons'>
          <img src="src/images/Icon.png" alt="Social Icon" />
          <img src="src/images/Icon2.png" alt="Social Icon" />
          <img src="src/images/Pasted image (2).png" alt="Social Icon" />
          <img src="src/images/Pasted image.png" alt="Social Icon" />
        </div>
      </section>

      <section className='footer-links'>
        <div className='link-group'>
          <h3 className='link-title'>Topic</h3>
          <p className='link-item'>Page</p>
          <p className='link-item'>Page</p>
          <p className='link-item'>Page</p>
        </div>
        <div className='link-group'>
          <h3 className='link-title'>Topic</h3>
          <p className='link-item'>Page</p>
          <p className='link-item'>Page</p>
          <p className='link-item'>Page</p>
        </div>
        <div className='link-group'>
          <h3 className='link-title'>Topic</h3>
          <p className='link-item'>Page</p>
          <p className='link-item'>Page</p>
          <p className='link-item'>Page</p>
        </div>
      </section>
    </footer>
  );
};

export default Footer;