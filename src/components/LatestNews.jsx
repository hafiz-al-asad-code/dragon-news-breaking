import React from "react";
import Marquee from "react-fast-marquee";
import { GoDotFill } from "react-icons/go";

const LatestNews = ({ data }) => {
  const filteredNews = data.filter(
    (singleNews) => singleNews.others.is_today_pick === true
  );

  return (
    <div className="flex items-center gap-5 bg-base-200 p-3">
      <p className="bg-secondary text-base-100 px-3 py-2">Latest</p>
      <Marquee className="flex gap-5" pauseOnHover={true} speed={60}>
        {/* <p className="font-bold">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Maxime
          numquam ducimus saepe cum animi rhsf
        </p>
        <p className="font-bold">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Maxime
          numquam ducimus saepe cuhtg
        </p> */}
        {filteredNews.map((singleNews) => (
          <p className="font-bold flex items-center">
            <span className="mx-3">{singleNews.title}</span>
            <GoDotFill color="red" />
          </p>
        ))}
      </Marquee>
    </div>
  );
};

export default LatestNews;
