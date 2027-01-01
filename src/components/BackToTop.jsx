import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {Link} from "react-router";
import {useEffect, useState} from "react";

export default function BackToTop() {
    const [visible,setVisible] = useState(false);

    useEffect(() => {

        const scrollHandler = () => {
            const scrollTop = document.documentElement.scrollTop;
            setVisible(scrollTop >= 415);
        }

        window.addEventListener('scroll',scrollHandler);

        // clean up
        return () => window.removeEventListener('scroll',scrollHandler);

    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    };

    return (
        <div>
            {/*Start Back to Tops*/}
            <div className="fixed-tops">
                <Link to="/" className={`${visible ? 'back-to-tops' : ''}`} onClick={scrollToTop}>
                    <FontAwesomeIcon icon="fa-solid fa-arrow-up" />
                </Link>
            </div>
            {/*End Back to Tops*/}
        </div>
    )
}