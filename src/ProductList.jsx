import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice.jsx';
import CartItem from './CartItem.jsx';
import './ProductList.css';

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      {
        name: 'Snake Plant',
        image:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Snake_Plant_%28Sansevieria_trifasciata_%27Laurentii%27%29.jpg/500px-Snake_Plant_%28Sansevieria_trifasciata_%27Laurentii%27%29.jpg',
        description:
          'Upright, striped leaves that tolerate low light and irregular watering.',
        cost: 15,
      },
      {
        name: 'Spider Plant',
        image:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Malamadre_%28Chlorophytum_comosum%29.jpg/500px-Malamadre_%28Chlorophytum_comosum%29.jpg',
        description:
          'Arching green and white foliage that sends out baby plants you can repot.',
        cost: 12,
      },
      {
        name: 'Peace Lily',
        image:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Spathiphyllum_cochlearispathum_RTBG.jpg/500px-Spathiphyllum_cochlearispathum_RTBG.jpg',
        description:
          'Glossy leaves and white blooms. Prefers shade and evenly moist soil.',
        cost: 18,
      },
      {
        name: 'Boston Fern',
        image:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Boston_Fern_%282873392811%29.png/500px-Boston_Fern_%282873392811%29.png',
        description:
          'Full, feathery fronds that thrive in humid rooms such as bathrooms.',
        cost: 20,
      },
      {
        name: 'Rubber Plant',
        image:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Ficus_elastica_leaves_02.JPG/500px-Ficus_elastica_leaves_02.JPG',
        description:
          'Broad, waxy leaves on a tall stem. Enjoys bright, indirect light.',
        cost: 17,
      },
      {
        name: 'Areca Palm',
        image:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/%E6%95%A3%E5%B0%BE%E8%91%B5Dypsis_lutescens_20210511145013_05.jpg/500px-%E6%95%A3%E5%B0%BE%E8%91%B5Dypsis_lutescens_20210511145013_05.jpg',
        description:
          'Soft, arching fronds that bring a tropical feel to a living room.',
        cost: 28,
      },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      {
        name: 'Lavender',
        image:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Echter_Lavendel_%28Lavandula_angustifolia%29_%289478066937%29.jpg/500px-Echter_Lavendel_%28Lavandula_angustifolia%29_%289478066937%29.jpg',
        description:
          'Purple flower spikes with a calming scent. Needs a sunny windowsill.',
        cost: 20,
      },
      {
        name: 'Jasmine',
        image:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/%28MHNT%29_Jasminum_polyanthum_%E2%80%93_flowers_and_buds.jpg/500px-%28MHNT%29_Jasminum_polyanthum_%E2%80%93_flowers_and_buds.jpg',
        description:
          'A climbing vine with clusters of sweetly scented pink and white flowers.',
        cost: 18,
      },
      {
        name: 'Rosemary',
        image:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Rosemary_in_bloom.JPG/500px-Rosemary_in_bloom.JPG',
        description:
          'Woody, pine-scented herb that is as useful in the kitchen as it is pretty.',
        cost: 15,
      },
      {
        name: 'Mint',
        image:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Minze.jpg/500px-Minze.jpg',
        description:
          'Fast-growing, refreshing herb for teas and cooking. Likes moist soil.',
        cost: 12,
      },
      {
        name: 'Lemon Balm',
        image:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Lemon_balm_plant.jpg/500px-Lemon_balm_plant.jpg',
        description:
          'Bright green leaves that release a fresh lemon scent when touched.',
        cost: 14,
      },
      {
        name: 'Gardenia',
        image:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Gardenia_jasminoides_flower_Argentina.jpg/500px-Gardenia_jasminoides_flower_Argentina.jpg',
        description:
          'Creamy white blooms with a rich perfume above dark, glossy leaves.',
        cost: 22,
      },
    ],
  },
  {
    category: 'Low Maintenance Plants',
    plants: [
      {
        name: 'ZZ Plant',
        image:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Zamioculcas_zamiifolia_1.jpg/500px-Zamioculcas_zamiifolia_1.jpg',
        description:
          'Shiny, upright stems that store water and cope well with low light.',
        cost: 25,
      },
      {
        name: 'Pothos',
        image:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Money_Plant_%28Epipremnum_aureum%29_4.jpg/500px-Money_Plant_%28Epipremnum_aureum%29_4.jpg',
        description:
          'Trailing heart-shaped leaves, ideal for shelves and first-time growers.',
        cost: 10,
      },
      {
        name: 'Cast Iron Plant',
        image:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Aspidistra_elatior1.jpg/500px-Aspidistra_elatior1.jpg',
        description:
          'Long, dark leaves that put up with shade, dust and missed waterings.',
        cost: 20,
      },
      {
        name: 'Jade Plant',
        image:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Crassula_ovata_700.jpg/500px-Crassula_ovata_700.jpg',
        description:
          'A compact succulent with plump leaves that can live for decades.',
        cost: 16,
      },
      {
        name: 'Aloe Vera',
        image:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/A_potted_aloe_vera_plant.jpg/500px-A_potted_aloe_vera_plant.jpg',
        description:
          'Sun-loving succulent with thick, pointed leaves. Water sparingly.',
        cost: 14,
      },
      {
        name: 'Chinese Evergreen',
        image:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Aglaonema_commutatum_kz1.jpg/500px-Aglaonema_commutatum_kz1.jpg',
        description:
          'Patterned silver and green leaves that adapt to most indoor spots.',
        cost: 21,
      },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const isInCart = (plant) => cartItems.some((item) => item.name === plant.name);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const changeView = (cartVisible) => {
    setShowCart(cartVisible);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <nav className="navbar" aria-label="Main navigation">
        <button type="button" className="navbar-brand" onClick={onHomeClick}>
          Paradise Nursery
        </button>
        <div className="navbar-links">
          <button type="button" onClick={onHomeClick}>
            Home
          </button>
          <button
            type="button"
            aria-current={showCart ? undefined : 'page'}
            onClick={() => changeView(false)}
          >
            Plants
          </button>
          <button
            type="button"
            className="navbar-cart"
            aria-label={`Cart, ${totalQuantity} items`}
            aria-current={showCart ? 'page' : undefined}
            onClick={() => changeView(true)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
              <path d="M2 3h3l2.6 12h11l2.4-9H6" />
            </svg>
            <span className="cart-count">{totalQuantity}</span>
          </button>
        </div>
      </nav>

      <div className="page-content">
        {showCart ? (
          <CartItem onContinueShopping={() => changeView(false)} />
        ) : (
          <main className="product-list">
            <h1>Our Plants</h1>
            {plantsArray.map(({ category, plants }) => (
              <section className="product-category" key={category}>
                <h2>{category}</h2>
                <div className="product-grid">
                  {plants.map((plant) => (
                    <article className="product-card" key={plant.name}>
                      <img
                        className="product-image"
                        src={plant.image}
                        alt={plant.name}
                        loading="lazy"
                      />
                      <div className="product-info">
                        <div className="product-heading">
                          <h3>{plant.name}</h3>
                          <span className="product-price">${plant.cost.toFixed(2)}</span>
                        </div>
                        <p className="product-description">{plant.description}</p>
                        <button
                          type="button"
                          className="add-to-cart-button"
                          disabled={isInCart(plant)}
                          onClick={() => handleAddToCart(plant)}
                        >
                          {isInCart(plant) ? 'Added to Cart' : 'Add to Cart'}
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </main>
        )}
      </div>
    </>
  );
}

export default ProductList;
