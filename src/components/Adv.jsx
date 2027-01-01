import building4 from './../assets/img/etc/building4.png';
import {useEffect, useState} from "react";

const Adv = () => {

    const [advAnimate,setAdvAnimate] = useState({
        image:false,
        text:false
    });

    useEffect(() => {

        // Method 1
        //     const handleClick = () => {
        //         const position = window.scrollY;
        //         setShowAminate(position >= 1200);
        //     }
        //
        //     window.addEventListener('scroll',handleClick);
        //
        //     // clear
        //     return () => {
        //         window.removeEventListener('scroll',handleClick);
        //     }

        // Method 2
        // const observer = new IntersectionObserver(
        //     ([entry]) => setShowAminate(entry.isIntersecting),
        //     { threshold: 0.3 }
        // );
        // if (sectionRef.current) observer.observe(sectionRef.current);
        // return () => observer.disconnect();

        // Method 3

        const scrollHandler = () => {

            // const getscrollTop = document.documentElement.scrollTop;
            const getscrollTop = window.scrollY;

            setAdvAnimate({
                image:getscrollTop >= 1200,
                text:getscrollTop >= 1200
            })

        }

        window.addEventListener("scroll",scrollHandler);


    }, []);

    return(
        // Start Adv Section
        <section className="p-5 missions">

            <div className="container">

                <div className="row align-items-center">

                    <div className="col-lg-5">
                        <img src={building4} className={`homeimgs ${advAnimate.image ? 'fromlefts' : ''}`} width="450" alt="building4"/>
                    </div>

                    <div className={`col-md-7 text-light advimgs ${advAnimate.text ? 'fromrights' : ''}`}>
                        <h3 className="ms-5 mb-3">What is Plannco & how we started our business in Myanmar.</h3>
                        <p className="ms-5">Plannco is a leading interior solutions provider in Myanmar, born out of a passion for thoughtful design and fine craftsmanship. Starting with a small team of creative visionaries, we set out to redefine local living standards by blending contemporary global trends with practical, personalized home decoration services.</p>

                    </div>

                </div>

            </div>

        </section>
        // End Adv Section
    )
}

export default Adv;