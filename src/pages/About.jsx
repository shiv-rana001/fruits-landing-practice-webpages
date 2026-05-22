import React from 'react';
import '../about.css';
import profileImage from '../images/Pasted image (3).png';

const About = () => {
  return (
    <div className='about-container'>
      <aside className='about-content'>
        <section className='about-text-section'>
          <h1 className='about-title'>About</h1>
          <p className='about-subheading'>Subheading for description or instructions</p>
          <p className='about-body'>
            Body text for your whole article or post. We’ll put in some lorem ipsum to show how a filled-out page might look:
            <br /><br />
            Excepteur efficient emerging, minim veniam anim aute carefully curated Ginza conversation exquisite perfect nostrud nisi intricate Content. Qui international first-class nulla ut. Punctual adipisicing, essential lovely queen tempor eiusmod irure. Exclusive izakaya charming Scandinavian impeccable aute quality of life soft power pariatur Melbourne occaecat discerning. Qui wardrobe aliquip, et Porter destination Toto remarkable officia Helsinki excepteur Basset hound. Zürich sleepy perfect consectetur.
          </p>
        </section>

        <section className='contact-section'>
          <h2 className='contact-title'>Contact me</h2>
          <form action="" className='contact-form'>
            <div className='form-group'>
              <label htmlFor="firstName">First name</label>
              <input type="text" placeholder='Jane' id="firstName" className='form-input' />
            </div>
            
            <div className='form-group'>
              <label htmlFor="lastName">Last name</label>
              <input type="text" placeholder='Smitherton' id="lastName" className='form-input' />
            </div>

            <div className='form-group'>
              <label htmlFor="email">Email</label>
              <input type="email" placeholder='email@janesfakedomain.net' id="email" className='form-input' />
            </div>

            <div className='form-group'>
              <label htmlFor="message">Your message</label>
              <textarea 
                id="message" 
                placeholder="Enter your questions or messages" 
                className="form-textarea"
              ></textarea>
            </div>

            <button type="submit" className='submit-btn'>Submit</button>
          </form>
        </section>
      </aside>

      <section className='about-image-wrapper'>
        <img src={profileImage} alt="Profile" className='about-image' />
      </section>
    </div>
  );
};

export default About;