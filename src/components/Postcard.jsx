import dbService from "../appwrite/database";
import { Link } from "react-router-dom";

function Postcard({ $id, title, featuredImage, textColor }) {
  // console.log("this is feature image ", featuredImage);
  // console.log(dbService.getfilePreview(featuredImage));
  return (
    <Link to={`/post/${$id}`}>
      <div className="w-full bg-white bg-opacity-5 backdrop-blur-sm rounded-xl p-4 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 border border-white border-opacity-10">
        <div className="w-full flex justify-center mb-4">
          <img
            src={dbService.getfilePreview(featuredImage)}
            alt={title}
            className="rounded-lg object-cover h-48   w-full"
          />
        </div>
        <h2
          className={`text-xl font-semibold group-hover:text-purple-300 transition-colors ${textColor}`}
        >
          {title}
        </h2>
      </div>
    </Link>
  );
}

export default Postcard;
