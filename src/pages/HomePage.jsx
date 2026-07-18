import React from 'react'
import Card from "../components/Card"

const data = [
    {
        id: 1,
        src: "./src/assets/card-img.webp",
        src1: "./src/assets/card-img-1.webp",
        src2: "./src/assets/card-img-2.webp"

    },
    {
        id: 2,
        src: "./src/assets/card-img.webp",
        src1: "./src/assets/card-img-1.webp",
        src2: "./src/assets/card-img-2.webp"
    },
    {
        id: 3,
        src: "./src/assets/card-img.webp",
        src1: "./src/assets/card-img-1.webp",
        src2: "./src/assets/card-img-2.webp"
    },
    {
        id: 4,
        src: "./src/assets/card-img.webp",
        src1: "./src/assets/card-img-1.webp",
        src2: "./src/assets/card-img-2.webp"
    },
    {
        id: 5,
        src: "./src/assets/card-img.webp",
        src1: "./src/assets/card-img-1.webp",
        src2: "./src/assets/card-img-2.webp"
    }
]

const HomePage = () => {
    return (
        <>

            <section className="banner-section">
                <div>
                    <img src="./src/assets/banner.webp" />
                </div>
            </section>
            <section className="next-banner-section">
                <div>
                    <img src="./src/assets/banner-2.webp" />
                </div>
            </section>
            <section className="card-section">
                <div>
                    <h3>RISING STARS</h3>
                    <div className="card-container">
                        {
                            data.map((item) => {
                                return (
                                    <Card key={item.id} src={item.src} />
                                )
                            })
                        }
                    </div>
                </div>
            </section>
            <section className="card-section">
                <div>
                    <h3>LUXE GRAND REDUCTION DEALS</h3>
                    <div className="card-container">
                        {
                            data.map((item) => {
                                return (
                                    <Card key={item.id} src={item.src1} />
                                )
                            })
                        }
                    </div>
                </div>
            </section>
            <section className="card-section">
                <div>
                    <h3>Shop By Category</h3>
                    <div className="card-container">
                        {
                            data.map((item) => {
                                return (
                                    <Card key={item.id} src={item.src2} />
                                )
                            })
                        }
                    </div>
                </div>
            </section>

        </>
    )
}

export default HomePage