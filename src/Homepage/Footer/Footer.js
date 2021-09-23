import React from 'react'
import './style.scss'

export default function Footer() {

    return <>

        <div class='footer-spacer'>
            <div class='vspacer4' />
            <div class='vspacer4' />
        </div>

        <LeftSideContent />
        <BottomContent />

    </>

}

function BottomContent() {
    return <>

        <div class='footer main-footer-container main-margin'>

            <div class='container bottom-content fixWithGrid col3'>

                <div>
                    <h5>OUR ADDRESS</h5>
                    <p> H V &amp; Co,<br />
                        Shop 1, <br />
                        In Front of Jain Balasharam,<br />
                        Near Gandhi Statue,<br />
                        Mahuva - 364290,<br />
                        Gujarat, India    <br />
                    </p>
                </div>

                <div>
                    <h5>OUR CONTACT</h5>
                    <p>
                        +91-9898869933<br />
                        +91-9409767676
                    </p>
                </div>

                <div>

                    <h4 class='social-icons'>
                        <i class='fa fa-facebook' />
                        {/* <i class='fa fa-whatsapp' /> */}
                        <i class='fa fa-youtube' />
                        {/* <i class='fa fa-google' /> */}
                    </h4>

                </div>

            </div>

            <div class='container align-center fix-color'>
                <div>COPYRIGHT &copy; N-LABS INDIA&nbsp;&nbsp;|&nbsp;&nbsp;
                    <a href='/database/media/policies/terms.html'>Terms &amp; Conditions</a>&nbsp;&nbsp;|&nbsp;&nbsp;
                    <a href='/database/media/policies/privacy.html'>Privacy Policy</a>
                </div>
            </div>

        </div>

    </>
}

function LeftSideContent() {

    return <>

        <div class='footer f-bg'>

            <div class='container'>

                <div class='fixWithGrid f-col'>
                    <div>
                        <h3>are you ready for a <i>"</i> sound<i>"</i> upgrade?</h3>
                        <p>We are delivering world-class coverage and consistency by implementing innovative audio and sound systems to make your professional and social events a success.  Contact us if you would like an expert advice or you’re interested in a product demo. </p>
                        <div class='rm-sm-space'>
                            <div class='vspacer4' />
                        </div>
                        <a href='/products'>BROWSE CATEGORY <i class='fa fa-angle-right' /></a>
                    </div>
                </div>

                <FooterForm />


            </div>

        </div>

    </>

}

function FooterForm() {

    return <>

        <form >
            <h5>CONTACT US</h5>
            <p>Let us know how we can help you? </p>
            <div class='vspacer4' />
            <input maxLength={42} placeholder={'Name'} />
            <div class='vspacer4' />
            <div class='vspacer1' />
            <input maxLength={13} placeholder={'Phone'} />
            <div class='vspacer4' />
            <div class='vspacer1' />
            <input maxLength={50} placeholder={'Email'} />
            <div class='vspacer4' />
            <div class='vspacer1' />
            <input maxLength={150} placeholder={'Message'} />
            <div class='vspacer4' />
            <div class='vspacer2' />
            <div class='fixWithGrid col2'>
                <div class='text'>Let us know how we can help you?</div>
                <div class='align-right'><button>SEND MESSAGE<i class='fa fa-angle-right' /></button></div>
            </div>
            <div class='vspacer2' />
        </form>

    </>

}