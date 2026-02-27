import image1 from "../assets/2.jpeg";
import logo from "../assets/1.jpeg";
import logo1 from "../assets/37.svg";
import logo2 from "../assets/38.svg";
import arrow from "../assets/4.svg";
import star from "../assets/21.svg";
import logo3 from "../assets/35.svg";
import star1 from "../assets/20.svg";
import hand from "../assets/7.svg";
import seed from "../assets/8.svg";
import wrong from "../assets/9.svg";
import fire from "../assets/10.svg";
import faq from "../assets/11.svg";
import faq1 from "../assets/12.svg";
import box1 from "../assets/10.jpeg";
import box2 from "../assets/11.jpeg";
import box3 from "../assets/12.jpeg";
import box4 from "../assets/13.jpeg";
import matcha from "../assets/3.jpeg";
import forbes from "../assets/15.svg";
import times from "../assets/16.svg";
import cup from "../assets/14.jpeg";
import cup1 from "../assets/4.jpeg";
import cup2 from "../assets/8.jpeg";
import arrowUp from "../assets/17.svg";
import arrowDown from "../assets/17.svg";
import image2 from "../assets/7.jpeg";
import junip from "../assets/27.svg";
import owls from "../assets/28.svg";
import insta from "../assets/30.svg";
import twitter from "../assets/31.svg";
import mail from "../assets/32.svg";
import facebook from "../assets/33.svg";
import youtube from "../assets/34.svg";
import { useState } from "react";
function ProductPage() {
  const [q1, set1] = useState(false);
  const [q2, set2] = useState(false);
  const [q3, set3] = useState(false);
  const [q4, set4] = useState(false);
  const [q5, set5] = useState(false);
  const [q6, set6] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [added, setAdded] = useState(false);
  const handleAddToCart = () => {
    setCartCount(cartCount + 1);
    setAdded(true);
  };
  return (
    <div className="container">
      <div className="navbar">
        <div className="navbar2">
          <h2>SHOP</h2>
          <img src={logo3} />
        </div>

        <div className="navbar1">
          <img src={logo} />
        </div>
        <div className="navbar2">
          <img src={logo1} />
        </div>
        <div className="navbar2">
          <img src={logo2} />
          {cartCount}
        </div>
      </div>
      <div className="sleepyowl1">
        <img src={image1} />
      </div>
      <div className="homepage">
        <h2>HOME </h2>

        <img src={arrow} className="homepage1" />

        <h2>COLD BREW COFFEE</h2>
        <img src={arrow} className="homepage1" />
        <h2>PROTEIN COFFEE CLASSIC</h2>
      </div>
      <div className="homepage2">
        <h1 className="protein">PROTEIN COFFEE</h1>
        <h1 className="protein1">Classic Protein Cold Coffee Powder</h1>
        <div class="star">
          <img src={star} />
          <img src={star} />
          <img src={star} />
          <img src={star} />
          <img src={star1} />
          <p>(4)</p>
        </div>
        <p>
          Meet the new Protein-Powered Coffee. Each sachet gives you 15g of
          protein, boosted with 2 espresso shots, no added sugar, and under 97
          calories. Add cold water or milk, shake or blend, and you're ready to
          go. Perfect for when you need that extra strength in your daily
          routine. Each pack contains 5 sachets.
        </p>
        <div class="protein3">
          <img src={hand} />
          <p>15-GRAM PROTEIN</p>
          <img src={seed} />
          <p>2 ESPRESSO SHOTS*</p>
        </div>
        <div class="protein3">
          <img src={wrong} />
          <p>ZERO ADDED SUGAR</p>
          <img src={fire} />
          <p>LESS THAN 100 CAL</p>
        </div>
        <div class="protein3">
          <img src={faq} />
          <p>FAQ</p>
          <img src={faq1} />
        </div>
      </div>
      <div className="box">
        <div className="box1">
          <img src={box2} />
          <p>CLASSIC</p>
        </div>

        <div className="box2">
          <img src={box1} />
          <p>VANILLA</p>
        </div>
        <div className="box3">
          <img src={box3} />
          <p>HAZELNUT</p>
        </div>
        <div className="box4">
          <img src={box4} />
          <p>BESTSELLER</p>
        </div>
      </div>

      <button className="add-btn" onClick={handleAddToCart}>
        {added ? "ADDED ✓" : "ADD TO CART"}
        <p className="price">MRP 700</p>
      </button>

      <div className="matcha">
        <img src={matcha} />
        <div className="matcha1">
          <h1>ALSO SEE MATCHA LATTE PREMIX</h1>
          <p>Make Matcha latte in seconds! Just add Hot water</p>
        </div>
      </div>
      <div class="forbes">
        <img src={forbes} />
        <img src={times} />
      </div>
      <div className="longbox">
        <img src={cup} />
        <div className="text">
          <h1>COLD COFFEE, ONLY STRONGER!</h1>
          <p>Your everyday cold coffee, now stronger with </p>
          <p>2 espresso shots and 15g whey protein!</p>
        </div>
        <img src={cup1} />
        <div className="text">
          <h1>UPGRADED TO MATCH YOUR GOAL</h1>
          <p>
            Made for the new you, 0g added sugar, under 97 kal and absolutely no
            compromise on flavour or health
          </p>
        </div>
        <img src={cup2} />
        <div className="text">
          <h1>COMES IN 3 DELICIOUS FLAVOURS!</h1>
          <p>
            Switch between our Classic, Hazelnut, and French Vanilla Protein
            Cold Coffee and keep your taste buds excited.
          </p>
        </div>
      </div>
      <div className="longbox2">
        <h2>Customers Often Ask</h2>
        <div className="faq">
          <div className="faqquestion" onClick={() => set1(!q1)}>
            <h4>What is Protein Coffee?</h4>
            <img src={q1 ? arrowUp : arrowDown} className="faq-arrow" />
          </div>

          {q1 && (
            <p className="faqanswer">
              It’s real, strong coffee blended with 15g whey protein.
            </p>
          )}
        </div>
        <div className="faq">
          <div className="faqquestion" onClick={() => set2(!q2)}>
            <h4>How much protein does one serving have?</h4>
            <img src={q2 ? arrowUp : arrowDown} className="faq-arrow" />
          </div>

          {q2 && (
            <p className="faqanswer">
              It’s real, strong coffee blended with 15g whey protein.
            </p>
          )}
        </div>
        <div className="faq">
          <div className="faqquestion" onClick={() => set3(!q3)}>
            <h4>What type of protein does one serving have?</h4>
            <img src={q3 ? arrowUp : arrowDown} className="faq-arrow" />
          </div>

          {q3 && (
            <p className="faqanswer">
              It’s real, strong coffee blended with 15g whey protein.
            </p>
          )}
        </div>
        <div className="faq">
          <div className="faqquestion" onClick={() => set4(!q4)}>
            <h4>Does it contains sugar?</h4>
            <img src={q4 ? arrowUp : arrowDown} className="faq-arrow" />
          </div>

          {q4 && (
            <p className="faqanswer">Yes it contains sugar and calories.</p>
          )}
        </div>
        <div className="faq">
          <div className="faqquestion" onClick={() => set5(!q5)}>
            <h4>How much caffine does it have?</h4>
            <img src={q5 ? arrowUp : arrowDown} className="faq-arrow" />
          </div>

          {q5 && (
            <p className="faqanswer">
              It’s real, strong coffee blended with 15g whey protein.
            </p>
          )}
        </div>
        <div className="faq">
          <div className="faqquestion" onClick={() => set6(!q6)}>
            <h4>How do i prepare it?</h4>
            <img src={q6 ? arrowUp : arrowDown} className="faq-arrow" />
          </div>

          {q6 && (
            <p className="faqanswer">
              It’s real, strong coffee blended with 15g whey protein.
            </p>
          )}
        </div>

        <div className="faq">
          <div className="faqquestion">
            <h4>Got a different question?</h4>
          </div>
          <div className="answer1">
            <div className="ourfaq">
              <h1>SEE OUR FAQ</h1>
            </div>
            <div className="mail">
              <h1>MAIL US</h1>
            </div>
          </div>
        </div>
      </div>
      <div className="shortbox">
        <p>You Will Also Love these</p>
        <img src={image2} />
      </div>
      <div className="reviewssection">
        <h2 className="reviewstitle">Customer Reviews</h2>

        <div className="reviewssummary">
          <div className="ratingleft">
            <h1 className="ratingnumber">4.5</h1>

            <div class="star">
              <img src={star} />
              <img src={star} />
              <img src={star} />
              <img src={star} />
              <img src={star1} />
            </div>

            <p className="reviewcount">4 reviews</p>
          </div>

          <div className="ratingbars">
            <div className="barrow">
              <span>5</span>
              <div className="bar">
                <div className="fill fill-90"></div>
              </div>
            </div>

            <div className="barrow">
              <span>4</span>
              <div className="bar">
                <div className="fill fill-70"></div>
              </div>
            </div>

            <div className="barrow">
              <span>3</span>
              <div className="bar">
                <div className="fill fill-0"></div>
              </div>
            </div>

            <div className="barrow">
              <span>2</span>
              <div className="bar">
                <div className="fill fill-0"></div>
              </div>
            </div>

            <div className="barrow">
              <span>1</span>
              <div className="bar">
                <div className="fill fill-0"></div>
              </div>
            </div>
          </div>
        </div>

        <button className="reviewbtn">WRITE A REVIEW</button>
      </div>
      <div className="review">
        <div className="review1">
          <div className="reviewprofile">YG</div>

          <div className="user">
            <h4>Yash G</h4>
            <p className="verified">Verified Buyer</p>
          </div>
        </div>

        <div className="recommend"> I recommend this product</div>

        <div class="star">
          <img src={star} />
          <img src={star} />
          <img src={star} />
          <img src={star} />
          <img src={star1} />
        </div>

        <h3 className="halftitle">It has a hint of cinnamon taste..</h3>

        <p className="fulltext">
          It has a hint of cinnamon taste to it which I personally don't like
          apart from it tastes and feels awesome.
        </p>
      </div>
      <div className="review">
        <div className="review1">
          <div className="reviewprofile1">SH</div>

          <div className="user">
            <h4>SHABEEB</h4>
            <p className="verified">Verified Buyer</p>
          </div>
        </div>

        <div className="recommend"> I recommend this product</div>

        <div class="star">
          <img src={star} />
          <img src={star} />
          <img src={star} />
          <img src={star} />
          <img src={star1} />
        </div>

        <h3 className="halftitle">It has a hint of cinnamon taste..</h3>

        <p className="fulltext">
          It has a hint of cinnamon taste to it which I personally don't like
          apart from it tastes and feels awesome.
        </p>
      </div>
      <div className="review">
        <div className="review1">
          <div className="reviewprofile2">AS</div>

          <div className="user">
            <h4>Ahbar S</h4>
            <p className="verified">Verified Buyer</p>
          </div>
        </div>

        <div className="recommend">I recommend this product</div>

        <div class="star">
          <img src={star} />
          <img src={star} />
          <img src={star} />
          <img src={star1} />
          <img src={star1} />
        </div>

        <h3 className="halftitle">It has a hint of cinnamon taste..</h3>

        <p className="fulltext">
          It has a hint of cinnamon taste to it which I personally don't like
          apart from it tastes and feels awesome.
        </p>
      </div>
      <div className="review">
        <div className="review1">
          <div className="reviewprofile3">zx</div>

          <div className="user">
            <h4>zxcxyz</h4>
          </div>
        </div>

        <div className="recommend"> I recommend this product</div>

        <div class="star">
          <img src={star} />
          <img src={star} />
          <img src={star} />
          <img src={star1} />
          <img src={star1} />
        </div>

        <h3 className="halftitle">zxcxyz..</h3>
      </div>
      <div className="junip">
        <p>Reviwed in</p>
        <img src={junip} />
      </div>
      <div className="menu">
        <div className="menu1">
          <h4 className="menutitle">COFFEE</h4>

          <div className="menu-row">
            <div className="menu-col">
              <p>Incredible DEALS</p>
              <p>Premium Instant</p>
              <p>Cold Brew</p>
            </div>

            <div className="menu-col">
              <p>5-Minute Bags</p>
              <p>Arabica Beans</p>
              <p>Ready to Drink</p>
            </div>
          </div>
        </div>

        <div className="menu1">
          <h4 className="menutitle">CURATED</h4>

          <div className="menu-row">
            <div className="menu-col">
              <p> Best Sellers</p>
              <p>Deal of the Week</p>
            </div>

            <div className="menu-col">
              <p>Merchandise</p>
            </div>
          </div>
        </div>
        <div className="menu1">
          <h4 className="menutitle">SLEEPY OWL</h4>

          <div className="menu-row">
            <div className="menu-col">
              <p> Reviews</p>
              <p>About us</p>
              <p>Sustain Packs</p>
              <p>Returns</p>
            </div>

            <div className="menu-col">
              <p>Merchandise</p>
              <p>Terms of use</p>
              <p>Compilance</p>
              <p>BLog</p>
            </div>
          </div>
        </div>
      </div>
      <div className="footer">
        <div className="top">
          <div className="owls">
            <img src={owls} />
          </div>

          <p className="footer-text">
            Our journey started with three friends with a shared vision. It was
            simple – introduce people to real good coffee. Today, we're making
            high-quality, freshly roasted coffee accessible to everyone.
          </p>

          <div className="newsletter">
            <input type="text" placeholder="Email Newsletter" />
            <button>→</button>
          </div>

          <div className="icons">
            <img src={insta} />
            <img src={twitter} />
            <img src={mail} />
            <img src={facebook} />
            <img src={youtube} />
          </div>
        </div>

        <div className="bottom">
          <p>© 2026 Sleepy Owl Coffee</p>
          <div className="links">
            <span>Privacy</span>
            <span>Terms of Use</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductPage;
