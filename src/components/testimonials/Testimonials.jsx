import React, { useRef } from 'react'
import './testimonials.css'
import next_itam from '../images/next-icon.png'
import back_itam from '../images/back-icon.png'
import user_1 from '../images/user-1.png'
import user_2 from '../images/user-2.png'
import user_3 from '../images/user-3.png'
import user_4 from '../images/user-4.png'

const Testimonials = () => {
    const slider = useRef();
    let tx = 0;
    function next(){
        if(tx> -50){
            tx -=25;
        }
        slider.current.style.transform = `translateX(${tx}%)`;
    }
    function back(){
        if(tx < 0){
            tx +=25;
        }
        slider.current.style.transform = `translateX(${tx}%)`;

    }
    return (
        <div className='testimonials'>
            <img src={next_itam} alt="" className='next-btn' onClick={next}/>
            <img src={back_itam} alt="" className='back-btn' onClick={back}/>
            <div className="slider" >
                <ul ref={slider}>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_1} alt="" />
                                <div>
                                    <h3>William jackson</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nam, at voluptatum odio alias commodi, non temporibus dolorem ut, earum unde distinctio soluta nisi.</p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_2} alt="" />
                                <div>
                                    <h3>William jackson</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nam, at voluptatum odio alias commodi, non temporibus dolorem ut, earum unde distinctio soluta nisi.</p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_3} alt="" />
                                <div>
                                    <h3>William jackson</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nam, at voluptatum odio alias commodi, non temporibus dolorem ut, earum unde distinctio soluta nisi.</p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_4} alt="" />
                                <div>
                                    <h3>William jackson</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nam, at voluptatum odio alias commodi, non temporibus dolorem ut, earum unde distinctio soluta nisi.</p>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default Testimonials
