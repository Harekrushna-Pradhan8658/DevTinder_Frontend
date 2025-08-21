import axios from "axios";
import React, { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addConnection } from "../utils/connectionSlice";
import Shimmer from "./Shimmer";

const Connections = () => {
  const connections = useSelector((store) => store.connection);
  const dispatch = useDispatch();

  const fetchConnections = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });
      dispatch(addConnection(res?.data?.data));
    } catch (err) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  if (!connections) return <h1 className="text-center mt-10">Loading...</h1>;

  if (connections.length === 0) {
    return (
      <h1 className="text-center mt-10 text-xl text-gray-500">
        No Connections Found
      </h1>
    );
  }

  return (
    <div className="px-4 py-8">
      <h1 className="text-4xl font-semibold text-center text-gray-200 mb-10">
        Connections
      </h1>

      <div className="flex flex-col gap-6 items-center">
        {connections.map((connection, index) => {
          const { firstName, lastName, photoUrl, age, about, gender } =
            connection;

          return (
            <div
              key={index}
              className="flex items-center bg-base-300 shadow-md rounded-2xl w-full max-w-4xl p-5 transition-transform hover:scale-[1.02]"
            >
              <img
                src={photoUrl}
                alt={`${firstName} ${lastName}`}
                className="rounded-full h-28 w-28 object-cover border-4 border-gray-500"
              />
              <div className="ml-6 flex flex-col text-left">
                <h2 className="text-2xl font-semibold text-gray-200">
                  {firstName} {lastName}
                </h2>
                <p className="text-gray-400 text-sm mt-2 max-w-md">{about}</p>
                <div className="flex gap-4 text-sm text-gray-400 mt-2">
                  {age && <span>Age: {age}</span>}
                  {gender && <span>Gender: {gender}</span>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Connections;
