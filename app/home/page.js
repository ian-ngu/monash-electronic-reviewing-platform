import React from 'react';
import MerchantTile from '../components/MerchantTile';

export default function Home() {
  return (
    <div className="min-h-screen bg-white p-10">
      <div className="lg:mx-16">
        <div className="mb-6">
          <div className="text-5xl font-bold text-black">Welcome Back!</div>
        </div>
        <div className="mb-4">
          <div className="text-3xl font-bold text-black">Clayton Merchants</div>
        </div>
        <div className="flex flex-wrap gap-4 mb-6">
          <MerchantTile 
            imageUrl="https://static.wixstatic.com/media/cd320d_39f495631a8d4bf9bf920fc1c9e77dc8~mv2.jpg/v1/fit/w_2500,h_1330,al_c/cd320d_39f495631a8d4bf9bf920fc1c9e77dc8~mv2.jpg" 
            name="Wholefoods" 
            rating={4.3} 
            reviews={120} 
          />
          <MerchantTile 
            imageUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdRa3DAeorydiNfJxiTVUitir23NKP61jqRw&s" 
            name="Guzman y Gomez" 
            rating={3.8} 
            reviews={89} 
          />
          <MerchantTile 
            imageUrl="https://assets.greencaffeen.com.au/cafe/sir-johns-bar.png" 
            name="Sir John's" 
            rating={4.9} 
            reviews={342} 
          />
          <MerchantTile 
            imageUrl="https://www.ashfieldmall.com.au/wp-content/uploads/2022/11/BOOST_LOGO_OUTLINE_CMKY_REG_WHITE_on-green-background_MAR19-scaled.jpg" 
            name="Boost Juice" 
            rating={4.1} 
            reviews={56} 
          />
          <MerchantTile 
            imageUrl="https://rivergumvillage.com.au/wp-content/uploads/2017/07/Subway_Logo_OG.png" 
            name="Subway" 
            rating={3.5} 
            reviews={78} 
          />
        </div>
        <div className="mb-4">
          <div className="text-3xl font-bold text-black">Top Rated</div>
        </div>
        <div className="flex flex-wrap gap-4 mb-6">
          <MerchantTile 
            imageUrl="https://www.monash.edu/__data/assets/image/0009/1271385/Noodle-Plus.jpg" 
            name="Noodle Plus" 
            rating={5} 
            reviews={360} 
          />
          <MerchantTile 
            imageUrl="https://www.monash.edu/__data/assets/image/0009/1278765/nesso.png" 
            name="Nesso Cafe" 
            rating={5} 
            reviews={38} 
          />
          <MerchantTile 
            imageUrl="https://www.monash.edu/__data/assets/image/0011/2567198/sammys-cafe-logo.png" 
            name="Sammy's" 
            rating={4.5} 
            reviews={62} 
          />
          <MerchantTile 
            imageUrl="https://www.monash.edu/__data/assets/image/0011/577154/720x480-Schnitz-logo.png" 
            name="Schnitz" 
            rating={4.1} 
            reviews={437} 
          />
          <MerchantTile 
            imageUrl="https://www.monash.edu/__data/assets/image/0005/758966/ma-long-kitchen.png" 
            name="Ma Long Kitchen" 
            rating={4} 
            reviews={163} 
          />
        </div>
      </div>
    </div>
  );
}

