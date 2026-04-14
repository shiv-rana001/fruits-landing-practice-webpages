import React from 'react'
import '../Article.css'
import Cards from '../Article-cards/Cards'

const Article = () => {
  return (
    <div className='Articl_container'>
        <section className='Articl_hero'>
            <h2 className='Articl_title'>Article or Post Title</h2>
            <p className='Articl_subtitle'>Subheading that sets up context, shares more info about the author, or generally gets people psyched to keep reading</p>
        </section>
        <section className='img_container'>
          <img src="src/article-images/Image.jpg" alt="" />
        </section>
        <section className='Articl_content'>
          <p>{`Body text for your whole article or post. We’ll put in some lorem ipsum to show how a filled-out page might look:

Excepteur efficient emerging, minim veniam anim aute carefully curated Ginza conversation exquisite perfect nostrud nisi intricate Content. Qui  international first-class nulla ut. Punctual adipisicing, essential lovely queen tempor eiusmod irure. Exclusive izakaya charming Scandinavian impeccable aute quality of life soft power pariatur Melbourne occaecat discerning. Qui wardrobe aliquip, et Porter destination Toto remarkable officia Helsinki excepteur Basset hound. Zürich sleepy perfect consectetur.

Exquisite sophisticated iconic cutting-edge laborum deserunt Addis Ababa esse bureaux cupidatat id minim. Sharp classic the best commodo nostrud delightful. Conversation aute Rochester id. Qui sunt remarkable deserunt intricate airport handsome K-pop excepteur classic esse Asia-Pacific laboris.`}</p>
        </section>
        <section className='images_fl'>
          <img src="src/article-images/Image (1).jpg" alt="" />
          <img src="src/article-images/Image (2).jpg" alt="" />
        </section>
        <section className='Articl_content'>
          <p>{`Excepteur efficient emerging, minim veniam anim cloying aute carefully curated gauche. Espresso exquisite perfect nostrud nisi intricate. Punctual adipisicing Borzoi, essential lovely tempor eiusmod irure. Exclusive izakaya charming Quezon City impeccable aute quality of life soft power pariatur occaecat discerning. Qui wardrobe aliquip, et Amadeus rock opera.

Exquisite sophisticated iconic cutting-edge laborum deserunt esse bureaux cupidatat id minim. Sharp classic the best commodo nostrud delightful. Conversation aute wifey id. Qui sunt remarkable deserunt intricate airport excepteur classic esse riot girl.`}</p>
        </section>
        <section className='Article_cards'>
<Cards image="src/article-images/Image (3).jpg" title="Title" author="Author" />
<Cards image="src/article-images/Image (4).jpg" title="Title" author="Author" />
<Cards image="src/article-images/Image (5).jpg" title="Title" author="Author" />
        </section>
    </div>
  )
}

export default Article

