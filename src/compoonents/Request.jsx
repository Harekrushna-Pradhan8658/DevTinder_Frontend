import axios from "axios";
import React, { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addRequest, removeRequest } from "../utils/requestSlice";

const Request = () => {
  const request = useSelector((store) => store.requests);
  const dispatch = useDispatch();

  const reviewRequest = async (status, _id) => {
    try {
      await axios.post(
        `${BASE_URL}/request/review/${status}/${_id}`,
        {},
        { withCredentials: true }
      );
      dispatch(removeRequest(_id));
    } catch (err) {
      console.log(err.message);
    }
  };

  const fetchRequest = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/user/requests/received`, {
        withCredentials: true,
      });
      dispatch(addRequest(res?.data?.data));
    } catch (err) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    fetchRequest();
  }, []);

  if (!request) {
    return <h1 className="text-center mt-10 text-gray-500 text-xl">Loading...</h1>;
  }

  if (request.length === 0) {
    return <h1 className="text-center mt-10 text-gray-500 text-xl">No Requests Found</h1>;
  }

  return (
    <div className="px-4 py-8">
      <h1 className="text-4xl font-bold text-center text-gray-200 mb-10">Requests</h1>

      <div className="flex flex-col gap-6 items-center">
        {request.map((req) => {
          const { _id, firstName, lastName, photoUrl, age, about, gender } = req.fromUserId;

          return (
            <div
              key={_id}
              className="flex items-center bg-base-300 shadow-lg rounded-2xl w-full max-w-4xl p-5 transition-transform hover:scale-[1.02]"
            >
              <img
                src={photoUrl}
                alt={`${firstName} ${lastName}`}
                className="rounded-full h-28 w-28 object-cover border-4 border-gray-200"
              />
              <div className="ml-6 flex flex-col text-left w-full">
                <h2 className="text-2xl font-semibold text-gray-200">{firstName} {lastName}</h2>
                <p className="text-gray-400 text-sm mt-1">{about}</p>
                <div className="flex gap-6 text-sm text-gray-400 mt-2">
                  {age && <span>Age: {age}</span>}
                  {gender && <span>Gender: {gender}</span>}
                </div>

                <div className="mt-4 flex gap-4">
                  <button
                    className="px-4 py-1 rounded-lg bg-red-500 hover:bg-red-600 text-gray-300 font-medium shadow-sm transition"
                    onClick={() => reviewRequest("rejected", req._id)}
                  >
                    Reject
                  </button>
                  <button
                    className="px-4 py-1 rounded-lg bg-green-500 hover:bg-green-600 text-gray-200 font-medium shadow-sm transition"
                    onClick={() => reviewRequest("accepted", req._id)}
                  >
                    Accept
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Request;
