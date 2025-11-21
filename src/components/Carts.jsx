import Logo from "../assets/Amazon-logo.jpg";
import { Bookmark } from "lucide-react";

const Carts = (props) => {
  return (
    <>
      <div className="card">
        <div>
          <div className="top">
            <img src={props.img} alt="" />
            <button>
              Save <Bookmark size={23} />
            </button>
          </div>

          <div className="center">
            <h1>
              {props.company} <span>{props.date}</span>
            </h1>

            <h4>{props.post}</h4>

            <div className="tag">
              <h4>{props.tage1}</h4>
              <h4>{props.tage2}</h4>
            </div>
          </div>
        </div>

        <div className="bottom">
          <div>
            <h3>{props.price}</h3>
            <p>{props.state}</p>
          </div>

          <button>Apply</button>
        </div>
      </div>
    </>
  );
};

export default Carts;
