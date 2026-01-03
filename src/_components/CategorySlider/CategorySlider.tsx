import allCategories from "@/apis/allCategories";
import React from "react";
import SwiperCategory from "../SwiperCategory/SwiperCategory";

const CategorySlider = async () => {
  const data = await allCategories();
  return (
    <div className="my-10">
      <SwiperCategory categoryProps={data} />
    </div>
  );
};

export default CategorySlider;
