import React from 'react';
import '../Home.css';
import Cards from '../component/Homecards/Cards';
import Card2 from '../component/Homecards/Card2';
import Card3 from '../component/Homecards/Card3';
import NameTags from '../component/Homecards/NameTags';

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
        <img src="src/images/Hero Image.jpg" alt="Hero" className='hero-image' />
      </section>

      <section className='cards-grid-row'>
        <Cards image="src/images/Image.png" title="Card 1" description="Description 1" />
        <Cards image="src/images/Image (1).png" title="Card 1" description="Description 1" />
        <Cards image="src/images/Image (2).png" title="Card 1" description="Description 1" />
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
          <img src="src/images/Image (3).png" alt="Feature" className='feature-image' />
        </aside>
      </section>

      <section className='cards-large-grid'>
        <Card3 image="src/images/Image (2).png" title="Subheading" description="Body text for whatever you’d like to add more to the subheading" />
        <Card3 image="src/images/Image (4).png" title="Subheading" description="Body text for whatever you’d like to expand on the main point" />
      </section>

      <section className='testimonials-section'>
        <h2 className='section-heading'>Section Heading</h2>
        <div className='testimonials-grid'>
          <NameTags name="Name" description="Description" title="“A terrific piece of praise”" image="src/images/Avatar.png" />
          <NameTags name="Name" description="Description" title="“A fantastic bit of feedback”" image="src/images/Avatar (1).png" />
          <NameTags name="Name" description="Description" title="“A genuinely glowing review”" image="src/images/Avatar (2).png" />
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