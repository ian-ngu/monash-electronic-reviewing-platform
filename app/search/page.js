"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";
import BusinessTile from "../components/BusinessTile";
import LoadingSpinner from "../components/LoadingSpinner";
import Pagination from "../components/Pagination";
import DropDown from "../components/DropDown";
import MultiSelectDropDown from "../components/MultiSelectDropDown";
import { fetchAggregatedBusinessReviews } from "@/app/api/lib/data";

export default function Search() {
  const router = useRouter();
  const searchParams = useSearchParams();
  // Get the query parameter from the search params
  const query = searchParams.get("query");
  const currentPage = parseInt(searchParams.get("page")) || 1;
  const limit = 5;

  const [allBusinesses, setAllBusinesses] = useState([]);

  const [businesses, setBusinesses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(0);
  const [campus, setCampus] = useState("Clayton");
  const [numberOfStars, setNumberOfStars] = useState([]); // set default to be all restaurants

  const handleStarRatingChange = (newValues) => {

    setNumberOfStars(newValues);
  }


  const handlePageChange = (page) => {
    // Handle the page change
    router.push(`/search?query=${query}&page=${page}`);
    setIsLoading(true);
  };

  const handleCampusChange = (campus) => {
    setCampus(campus);
  };


  // Fetch businesses based on the search query
  useEffect(() => {
    axios
      .get(`/api/db/businesses/?query=${query}&limit=${limit}&page=${currentPage}`)
      .then((response) => {
        setAllBusinesses(response.data.data);
        setBusinesses(response.data.data);
        setTotalPages(response.data.totalPages);
        setIsLoading(false);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [query, currentPage]);


  useEffect(() => {
    axios
      .get(`/api/db/businesses/?query=${query}&limit=${limit}&page=${currentPage}&campus=${campus}`)
      .then((response) => {
        setBusinesses(response.data.data);
        setTotalPages(response.data.totalPages);
        setIsLoading(false);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [campus]);

  useEffect(() => {
    const fetchAndFilterBusinesses = async () => {
      const filteredBusinesses = [];

      if (numberOfStars.length === 0) {
        setBusinesses(allBusinesses);
      } else {
        for (const business of allBusinesses) {
          try {
            const businessData = await fetchAggregatedBusinessReviews(business._id);
            if (numberOfStars.includes(businessData.averageRating.toString())) {
              filteredBusinesses.push(business);
            }
          } catch (error) {
            console.error('Error fetching review data:', error);
          }
        }

        setBusinesses(filteredBusinesses);
      }
    };
    fetchAndFilterBusinesses();
  }, [numberOfStars]);

  // useEffect(() => {
  //   console.log(numberOfStars);
  //   axios
  //     .get(`/api/db/businesses/?query=${query}&limit=${limit}&page=${currentPage}&campus=${campus}&stars=${numberOfStars}`)
  //     .then((response) => {
  //       setBusinesses(response.data.data);
  //       setTotalPages(response.data.totalPages);
  //       setIsLoading(false);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // }, [numberOfStars]);

  return (
    <div>
      {/* <div className="text-5xl font-bold text-black">Search Page</div> */}
      <div className="mx-2 md:mx-0 mt-16 text-xl">
        <div className="mb-16 flex w-full items-center justify-between">
          {/* Search Result Text */}
          <div className="px-0 md:px-16 text-2xl">
            {query
              ? `Search results for: ${query}`
              : "No search query provided"}
          </div>
          {/* Buttons */}
          <div className="flex">
            <MultiSelectDropDown selectOptions={[
              // { desc: "All ratings", itemValue: "6" },
              { desc: "5 Stars ★", itemValue: "5" },
              { desc: "4 Stars ★", itemValue: "4" },
              { desc: "3 Stars ★", itemValue: "3" },
              { desc: "2 Stars ★", itemValue: "2" },
              { desc: "1 Star ★", itemValue: "1" },
              { desc: "0 Star ★", itemValue: "0" }
            ]} onItemChange={handleStarRatingChange}></MultiSelectDropDown>
            {/* <button className="mr-1 md:mr-4 rounded-full border border-black px-4 py-2 text-base font-light text-black shadow-md transition-shadow hover:shadow-lg md:text-2xl">
              Above 3 ★ ↓
            </button> */}
            <DropDown selectOptions={[
              { desc: "Clayton", itemValue: "Clayton" },
              { desc: "Caulfield", itemValue: "Caulfield" },
              { desc: "Peninsula", itemValue: "Peninsula" },
              { desc: "Parkville", itemValue: "Parkville" }
            ]} onItemChange={handleCampusChange}></DropDown>
          </div>
        </div>

        {isLoading ? (
          <div className="flex h-screen flex-col items-center pt-12">
            <LoadingSpinner />
          </div>
        ) : (
          businesses.length > 0 ? (
            businesses.map((business) => (
              <BusinessTile key={business._id} business={business} />
            ))
          ) : (
            <div>No results found</div>
          )
        )}

      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
