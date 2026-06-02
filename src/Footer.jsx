import React from 'react'

const Footer = () => {
  return (
    <>
    <footer className="footer">
    <div className="container">
        <div className="footer-box">
            <div className="footer-left">
                <form className="footer-form">
                    <input type="text" className="footer-form-input" placeholder="First Name"/>
                    <input type="text" className="footer-form-input" placeholder="Last Name"/>
                    <input type="text" className="footer-form-input" placeholder="Email address"/>
                    <button className="footer-form-btn">SUBMIT</button>
                </form>
            </div>
            <div className="footer-right">
                <div className="footer-item">
                    <h2 className="footer-item-title">CONTACT</h2>
                    <ul className="footer-item-list">
                        <li><a href="tel:+998909585842" className="footer-item-link">998 98 888 98 98</a></li>
                        <li><a href="mailto:porshe@gmail.com" className="footer-item-link">porshe@gmail.com</a></li>
                        <li><a title="this is a zipcode" href="#" className="footer-item-link">zipcode 32323232</a></li>
                    </ul>
                </div>
                <div className="footer-item">
                    <h2 className="footer-item-title">SOCIAL</h2>
                    <ul className="footer-item-list">
                        <li><a href="#" className="footer-item-link">Instagram</a></li>
                        <li><a href="#" className="footer-item-link">Facebook</a></li>
                        <li><a href="#" className="footer-item-link">Telegram</a></li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</footer>
    </>
  )
}

export default Footer