import React from 'react';
import '../Home.css';
import Cards from '../component/Homecards/Cards';
import Card2 from '../component/Homecards/Card2';
import Card3 from '../component/Homecards/Card3';
import NameTags from '../component/Homecards/NameTags';

// Image imports
import heroImage from '../images/Hero Image.jpg';
import imagePng from '../images/Image.png';
import image1Png from '../images/Image (1).png';
import image2Png from '../images/Image (2).png';
import image3Png from '../images/Image (3).png';
import image4Png from '../images/Image (4).png';
import avatarPng from '../images/Avatar.png';
import avatar1Png from '../images/Avatar (1).png';
import avatar2Png from '../images/Avatar (2).png';

const Home = () => {
  return (
    <div className='home-container'>
      <section className='hero-section'>
        <h1 className='hero-title'>Landing page title</h1>
        <p id='landing-para' className='hero-subtitle'>
          Subheading that sets up context, shares more info about the website, or
          generally gets people psyched to keep scrolling.
        </p>
        <button className='btn btn-primary'>Button</button>
      </section>

      <section className='hero-image-container'>
        <img src={heroImage} alt="Hero" className='hero-image' />
      </section>

      <section className='cards-grid-row'>
        <Cards image={imagePng} title="Card 1" description="Description 1" />
        <Cards image={image1Png} title="Card 1" description="Description 1" />
        <Cards image={image2Png} title="Card 1" description="Description 1" />
      </section>

      <section className='split-feature-section'>
        <aside className='feature-text-content'>
          <h2 className='section-heading'>Section Heading</h2>
          <Card2 title="Subheading" description="Body text for whatever you’d like to expand on the main point." />
          <Card2 title="Subheading" description="Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes" />
          <Card2 title="Subheading" description="Body text for whatever you’d like to add more to the main point." />
          <div className="button-group">
            <button className='btn btn-primary'>Button</button>
            <button className='btn btn-secondary'>Secondary button</button>
          </div>
        </aside>
        <aside className='feature-image-content'>
          <img src={image3Png} alt="Feature" className='feature-image' />
        </aside>
      </section>

      <section className='cards-large-grid'>
        <Card3 image={image2Png} title="Subheading" description="Body text for whatever you’d like to add more to the subheading" />
        <Card3 image={image4Png} title="Subheading" description="Body text for whatever you’d like to expand on the main point" />
      </section>

      <section className='testimonials-section'>
        <h2 className='section-heading'>Section Heading</h2>
        <div className='testimonials-grid'>
          <NameTags name="Name" description="Description" title="“A terrific piece of praise”" image={avatarPng} />
          <NameTags name="Name" description="Description" title="“A fantastic bit of feedback”" image={avatar1Png} />
          <NameTags name="Name" description="Description" title="“A genuinely glowing review”" image={avatar2Png} />
        </div>
      </section>

      <section className='cta-footer-section'>
        <h2 className='section-heading'>Section Heading</h2>
        <div className="button-group">
          <button className='btn btn-primary'>Button</button>
          <button className='btn btn-secondary'>Secondary button</button>
        </div>
      </section>
    </div>
  );
};

export default Home;