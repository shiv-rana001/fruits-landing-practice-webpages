import React from 'react';
import '../footer.css';

// Image imports
import iconPng from '../images/Icon.png';
import icon2Png from '../images/Icon2.png';
import pastedImage2 from '../images/Pasted image (2).png';
import pastedImage1 from '../images/Pasted image.png';

const Footer = () => {
  return (
    <footer className='footer-container'>
      <section className='footer-brand'>
        <div className='site-name'>site name</div>
        <div className='social-icons'>
          <img src={iconPng} alt="Social Icon" />
          <img src={icon2Png} alt="Social Icon" />
          <img src={pastedImage2} alt="Social Icon" />
          <img src={pastedImage1} alt="Social Icon" />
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