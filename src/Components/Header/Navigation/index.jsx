import Button from "@mui/material/Button";
import { IoIosMenu } from "react-icons/io"; 
import { TfiAngleDown } from "react-icons/tfi";
import { Link } from "react-router";

const Navigation = () => {
    return(
        <nav>
                <div className="container">
                    <div className="row">
                        <div className="col-sm-2 navPart1">
                            <Button className="allCartTab align-items-center">
                                <span className="menu me-3"> <IoIosMenu/></span>
                                <span className="text">ALL CATEGORIES</span>
                                <span className="down ms-3"><TfiAngleDown/></span>
                            </Button>
                        </div>
                         <div className="col-sm-10 navPart2 d-flex align-items-center">
                            <ul className="list list-inline ms-auto">
                                <li className="list-inline-item "><Link to={"/"}>
                                <Button>Home</Button></Link></li>
                                <li className="list-inline-item "><Link to="/">
                                <Button>Fashion</Button></Link></li>
                                <li className="list-inline-item "><Link to="/">
                                <Button>Footwear</Button></Link></li>
                                <li className="list-inline-item "><Link to="/">
                                <Button>Electronics</Button></Link></li>
                                <li className="list-inline-item "><Link to="/">
                                <Button>Bakery</Button></Link></li>
                                <li className="list-inline-item "><Link to="/">
                                <Button>Grocery</Button></Link></li>
                                <li className="list-inline-item "><Link to="/">
                                <Button>Blog</Button></Link></li>
                                <li className="list-inline-item "><Link to="/">
                                <Button>Contact</Button></Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </nav>
    )
}

export default Navigation;