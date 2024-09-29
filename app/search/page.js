"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";
import BusinessTile from "../components/BusinessTile";
import LoadingSpinner from "../components/LoadingSpinner";
import Pagination from "../components/Pagination";
import DropDown from "../components/DropDown";
import { fetchAggregatedBusinessReviews } from "@/app/api/lib/data";
import MultiSelectDropDown from "../components/MultiSelectDropDown";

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
  const [campus, setCampus] = useState("");
  const [numberOfStars, setNumberOfStars] = useState([]); // set default to be all restaurants

  const handleStarRatingChange = (newValues) => {
    setNumberOfStars(newValues);
  };

  const handlePageChange = (page) => {
    // Handle the page change
    router.push(`/search?query=${query}&page=${page}`);
    setIsLoading(true);
  };

  const handleCampusChange = (campus) => {
    setIsLoading(true);
    setCampus(campus);
  };

  // Fetch businesses based on the search query
  useEffect(() => {
    axios
      .get(
        `/api/db/businesses/?query=${query}&limit=${limit}&page=${currentPage}&campus=${campus}`,
      )
      .then((response) => {
        setAllBusinesses(response.data.data);
        setBusinesses(response.data.data);
        setTotalPages(response.data.totalPages);
        setIsLoading(false);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [query, currentPage, campus]);

  // useEffect(() => {
  //   axios
  //     .get(`/api/db/businesses/?query=${query}&limit=${limit}&page=${currentPage}&campus=${campus}`)
  //     .then((response) => {
  //       setBusinesses(response.data.data);
  //       setTotalPages(response.data.totalPages);
  //       setIsLoading(false);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // }, [campus]);

  useEffect(() => {
    const fetchAndFilterBusinesses = async () => {
      const filteredBusinesses = [];

      if (numberOfStars.length === 0) {
        setBusinesses(allBusinesses);
      } else {
        for (const business of allBusinesses) {
          try {
            const businessData = await fetchAggregatedBusinessReviews(
              business._id,
            );
            if (
              numberOfStars.includes(
                Math.floor(businessData.averageRating).toString(),
              )
            ) {
              filteredBusinesses.push(business);
            }
          } catch (error) {
            console.error("Error fetching review data:", error);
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
    <div className="flex p-4">
      {/* <div className="text-5xl font-bold text-black">Search Page</div> */}
      <div className="flex w-full flex-col items-center justify-center">
        <div className="flex w-[354px] flex-col items-center md:my-16 md:w-[1280px] md:flex-row md:justify-between md:px-4">
          {/* Search Result Text */}
          <div className="my-10 max-w-[500px] md:my-0">
            <span className="line-clamp-3 break-words text-2xl">
              {query ? (
                <>
                  <span className="underline">Search results for:</span>{" "}
                  <span className="text-2xl font-light">{query}</span>
                </>
              ) : (
                <span className="underline">No search query provided.</span>
              )}
            </span>
          </div>
          {/* Buttons */}
          <div className="mb-10 flex h-[38px] gap-4 md:my-0">
            <MultiSelectDropDown
              selectOptions={[
                { desc: "5 Stars ★", itemValue: "5" },
                { desc: "4 Stars ★", itemValue: "4" },
                { desc: "3 Stars ★", itemValue: "3" },
                { desc: "2 Stars ★", itemValue: "2" },
                { desc: "1 Star ★", itemValue: "1" },
                { desc: "0 Star ★", itemValue: "0" },
              ]}
              onItemChange={handleStarRatingChange}
            />
            <DropDown
              selectOptions={[
                { desc: "All Campus", itemValue: "" },
                { desc: "Clayton", itemValue: "Clayton" },
                { desc: "Caulfield", itemValue: "Caulfield" },
                { desc: "Peninsula", itemValue: "Peninsula" },
                { desc: "Parkville", itemValue: "Parkville" },
              ]}
              onItemChange={handleCampusChange}
            />
          </div>
        </div>

        {isLoading ? (
          <div className="flex h-screen flex-col items-center pt-12">
            <LoadingSpinner />
          </div>
        ) : businesses.length > 0 ? (
          <div className="flex flex-col space-y-4 md:w-[1280px]">
            {businesses.map((business) => (
              <BusinessTile key={business._id} business={business} />
            ))}
          </div>
        ) : (
          <div>No results found</div>
        )}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
}
