import React from 'react'

function Card({ img, title, price, location }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl hover:scale-105 transition-transform duration-300 cursor-pointer w-72">
      <img src={img} alt={title} className="w-full h-52 object-cover" />

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <p className="text-gray-500 text-sm">{location}</p>
        <p className="mt-2 text-gray-900 font-bold">₹{price.toLocaleString()} <span className="font-normal text-gray-600">/ night</span></p>
      </div>
    </div>
  );
}

export default Card;



// // not this is not html file nor a js file it is jsx so here not class not name, it's classname
// // function Card(props) {
// function Card({city = "defaultcity", btn1="1", btn2="2"}) {

//     // console.log("props",props);
//     return (
//         <>
        
//             <div className="max-w-sm rounded overflow-hidden shadow-lg">
//                 <img className="w-full" src="https://images.pexels.com/videos/30481175/pexels-photo-30481175.jpeg?auto=compress&cs=tinysrgb&w=600&loading=lazy" alt="Sunset in the mountains"></img>
//                 <div className="px-6 py-4">
//                 {/* <div className="font-bold text-xl mb-2">{props.city || "default city"}</div> */}
//                 <div className="font-bold text-xl mb-2">{city}</div>
//                 <p className="text-gray-700 text-base">
//                     Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatibus quia, nulla! Maiores et perferendis eaque, exercitationem praesentium nihil.
//                 </p>
//                 </div>
//                 <div className="px-6 pt-4 pb-2">
//                 {/* <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">{props.btn1 || "default"}</span> */}
//                 {/* <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">{props.btn2 || "default"}</span> */}
//                 <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">{btn1}</span>
//                 <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">{btn2}</span>
//                 </div>
//             </div>
//         </>
//     )
// }

// export default Card
