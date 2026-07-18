import React from 'react'

const Navbar = () => {
    return (
        <section className="navbar-section">

            <nav>
                <div>
                    <a href="#">
                        <img src="./src/assets/logo.png" className="nav-logo" />
                    </a>
                </div>
                <div className="item-1">
                    <a href="/">Men</a>
                    <a href="/">Women</a>
                    <a href="/">Kids</a>
                    <a href="/">Home</a>
                    <a href="/">Beauty</a>
                    <a href="/">Genz</a>
                    <a href="/">Studio</a>
                </div>
                <div className="item-2">
                    <div className="input-div">
                        <input type="search" placeholder="Search for products, brands and more" />
                        <div className="absolute">
                            <i className="fa-solid fa-magnifying-glass"></i>
                        </div>
                    </div>
                    <div className="nav-icons">
                        <a href="/">
                            <div>
                                <i className="fa-solid fa-user"></i>
                            </div>
                            <div>
                                Profile
                            </div>
                        </a>
                        <a href="/">
                            <div>
                                <i className="fa-regular fa-heart"></i>
                            </div>
                            <div>
                                Whislist
                            </div>
                        </a>
                        <a href="/">
                            <div>
                                <i className="fa-solid fa-bag-shopping"></i>
                            </div>
                            <div>
                                Bag
                            </div>
                        </a>
                    </div>
                </div>
            </nav>

        </section>

    )
}

export default Navbar