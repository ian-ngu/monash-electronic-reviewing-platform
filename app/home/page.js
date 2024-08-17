"use client"
import React, { useState, useEffect, useRef } from 'react';
import MerchantTile from '../components/MerchantTile';
import { useSession } from "next-auth/react";
import Review from "../components/Review";

export default function Home() {
  // session data
  const { data: session } = useSession();

  // state to hold business data
  const [businessData, setBusinessData] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchBusinesses() {
      try {
        const response = await fetch('/api/db/businesses/?campus=Clayton');
        if (response.ok) {
          const data = await response.json();
          setBusinessData(data.data.slice(0, 10));
        }
      } catch (error) {
        setError(error.message);
      }
    }
    fetchBusinesses();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Review></Review>
        <div className="p-6">
          <div className="text-5xl font-bold text-black">
            {session ? `Welcome Back, ${session.user.name}!` : "Welcome Back!"}
          </div>
        </div>
        <div className=" ml-8">
          <div className="text-3xl font-bold text-black">Clayton Merchants</div>
        </div>
        <div className="flex flex-wrap gap-4">
        <div
          style={{ scrollbarWidth: 'none' }} // For Firefox
          className="overflow-x-scroll overflow-y-hidden whitespace-nowrap p-4 scrollbar-hidden"
        >
          {/* Hides the scrollbar */}
          <style>
            {`
              .scrollbar-hidden::-webkit-scrollbar {
                display: none;
              }
            `}
          </style>
          {businessData.map((merchant, index) => (
            <div key={index} className="inline-block p-4">
              <MerchantTile
                imageUrl={merchant.image_url}
                name={merchant.name}
                rating={merchant.rating}
                reviews={merchant.reviews}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="ml-8">
        <div className="text-3xl font-bold text-black">Top Rated</div>
      </div>
      <div
        style={{ scrollbarWidth: 'none' }} // For Firefox
        className="overflow-x-scroll overflow-y-hidden whitespace-nowrap p-4 scrollbar-hidden"
      >
        {/* Hides the scrollbar */}
        <style>
          {`
            .scrollbar-hidden::-webkit-scrollbar {
              display: none;
            }
          `}
        </style>
        {[...businessData].sort((a, b) => b.rating - a.rating).map((merchant, index) => (
          <div key={index} className="inline-block p-4">
            <MerchantTile
              imageUrl={merchant.image_url}
              name={merchant.name}
              rating={merchant.rating}
              reviews={merchant.reviews}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
