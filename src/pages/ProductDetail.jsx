import React from 'react'
import './ProductDetail.css'
import Card from '../product-cards/Card'

const ProductDetail = () => {
  return (
    <div className='produc_container'>
      <section className='prod_details'>
        <img src="src/product-detail-image/Image.jpg" alt="" />
        <aside className='pro_price'>
          <h2 className='pro_title'>Product name</h2>
          <p className='sub_heading'>Subheading</p>
          <b>$10.99</b>
          <p className='desc'>Body test for descrining what this product is and why people should buy it</p>
          <button className='btn btn-primary'>Add to cart</button>
          <p className='text_box'>Text box for additional details or fine print</p>
        </aside>
      </section>
      <section className='related_products'>
        <h2 className='related_title'>Related products</h2>
        <div className='related_cards'>
          <Card image="src/product-detail-image/Image (1).jpg" title="Product name" description="Subheading" price="$10.99" />
          <Card image="src/product-detail-image/Image (2).jpg" title="Product name" description="Subheading" price="$10.99" />
          <Card image="src/product-detail-image/Image (3).jpg" title="Product name" description="Subheading" price="$10.99" />
          <Card image="src/product-detail-image/Image (4).jpg" title="Product name" description="Subheading" price="$10.99" />
          <Card image="src/product-detail-image/Image (5).jpg" title="Product name" description="Subheading" price="$10.99" />
          <Card image="src/product-detail-image/Image (6).jpg" title="Product name" description="Subheading" price="$10.99" />
        </div>
      </section>
    </div>
  )
}

export default ProductDetail
