import React from 'react'

const Footer = () => {
    return (
        <section className="footer-section">
            <div className="inner">
                <div>
                    <h5>Online Shopping</h5>
                    <ul>
                        <li><a href="#">Men</a></li>
                        <li><a href="#">Women</a></li>
                        <li><a href="#">Kids</a></li>
                        <li><a href="#">Home</a></li>
                        <li><a href="#">Beauty</a></li>
                        <li><a href="#">Genz</a></li>
                        <li><a href="#">Gift Cards</a></li>
                        <li><a href="#">Myntra Insider</a></li>
                    </ul>
                </div>
                <div>
                    <h5>Customer Policies</h5>
                    <ul>
                        <li><a href="#">Contact Us</a></li>
                        <li><a href="#">FAQ</a></li>
                        <li><a href="#">T&C</a></li>
                        <li><a href="#">Terms of Use</a></li>
                        <li><a href="#">Track Orders</a></li>
                        <li><a href="#">Shipping</a></li>
                        <li><a href="#">Cancellation</a></li>
                        <li><a href="#">Privacy Policy</a></li>
                    </ul>
                </div>
                <div>
                    <h5>EXPERIENCE MYNTRA APP ON MOBILE</h5>
                    <ul className="footer-img-container">
                        <li><a href="#"><img src="./src/assets/google-play.png" /></a></li>
                        <li><a href="#"><img src="./src/assets/app-store.png" /></a></li>
                    </ul>
                    <h6>KEEP IN TOUCH</h6>
                    <div className="footer-social-icons">
                        <a href="#"><i className="fa-brands fa-square-facebook"></i></a>
                        <a href="#"><i className="fa-brands fa-twitter"></i></a>
                        <a href="#"><i className="fa-brands fa-youtube"></i></a>
                        <a href="#"><i className="fa-brands fa-instagram"></i></a>
                    </div>
                </div>
                <div className="footer-last-col">
                    <div>
                        <div>
                            <img src="./src/assets/footer-img-1.png" />
                        </div>
                        <div>
                            <p><span>100% ORIGINAL</span> guarantee for all products at myntra.com</p>
                        </div>
                    </div>
                    <div>
                        <div>
                            <img src="./src/assets/footer-img-2.png" />
                        </div>
                        <div>
                            <p> <span>Return within 14 days </span> of receiving your order</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Footer