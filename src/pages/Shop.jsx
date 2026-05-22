import React from 'react';
import '../Shop.css'; // Import the new CSS file
import GuvavaCard from '../Shop_cards/GuvavaCard';
import DetailCard from '../Shop_cards/DetailCard';

// Image imports
import shopImage5 from '../images/Image (5).png';
import shopImage6 from '../images/Image (6).png';
import shopImage7 from '../images/Image (7).png';
import shopImage8 from '../images/Image (8).png';
import shopImage9 from '../images/Image (9).png';
import globeIcon from '../images/🦆 icon _globe_.jpg';
import frameIcon from '../images/Frame 1321316141.jpg';
import avatarIcon from '../images/🦆 icon _avatar_.jpg';
import calendarIcon from '../images/🦆 icon _calendar_.jpg';

const Shop = () => {
  return (
    <div className='shop-page-wrapper'>
      {/* Hero Section: This only contains the background image and title */}
      <section className='shop-hero'>
        <h2>Shop Title</h2>
        <p>Subheading with description of your shopping site</p>
        <button className='btn btn-primary'>Button</button>
      </section>

      {/* Content Section: Anything you write here will appear BELOW the image */}
      <section className='shop-content'>
        <aside className='heading_aside'>
          <h2 className=''>Heading</h2>
          <p className=''>A subheading for this section, as long or as short as you like</p>
          <div className="button-group">
            <button className='btn btn-primary'>Button</button>
            <button className='btn btn-secondary'>Secondary button</button>
          </div>
        </aside>
        <aside className='image_aside'>
          <img src={shopImage5} alt="" />
        </aside>
      </section>
      <section className='watermelon'>
        <aside className="watermelon_img">
          <img src={shopImage6} alt="" />
        </aside>
        <aside className="watermelon_text">
          <h2 className=''>Heading</h2>
          <p className=''>A subheading for this section, as long or as short as you like</p>
          <div className="button-group">
            <button className='btn btn-primary'>Button</button>
            <button className='btn btn-secondary'>Secondary button</button>
          </div>
        </aside>
      </section>
      <section className='fruits_grid'>
        <h2>Section heading</h2>
        <div className='group_grid'>
          <aside className='guava_img'>
            <GuvavaCard image={shopImage7} imgClass="w-full aspect-square" title="Featured product" description="Description of featured product" price="$10.99" />
          </aside>
          <aside className='guava_cards'>
            <GuvavaCard image={shopImage8} imgClass="w-full aspect-[515/283.5]" title="Featured product" description="Description of featured product" price="$10.99" />
            <GuvavaCard image={shopImage9} imgClass="w-full aspect-[515/283.5]" title="Featured product" description="Description of featured product" price="$10.99" />
          </aside>
        </div>
      </section>
      <section className='details'>
        <h2>Section heading</h2>
        <div className='detail_group'>
          <div className="card_left" >
            <DetailCard image={globeIcon} title="Subheading" description="Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story" />
            <DetailCard image={frameIcon} title="Subheading" description="Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story" />
          </div>
          <div className="card_right">
            <DetailCard image={avatarIcon} title="Subheading" description="Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story" />
            <DetailCard image={calendarIcon} title="Subheading" description="Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Shop;