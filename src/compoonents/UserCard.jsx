import axios from "axios";
import React, { useState } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { removeFeded } from "../utils/feedSlice";

const UserCard = ({ user }) => {
  const dispatch = useDispatch();
  const [slideFeed, setSlideFeed] = useState(0);

  if (!user || !Array.isArray(user) || user.length === 0) return null;

  const { _id, firstName, lastName, photoUrl, age, gender, about } =
    user[slideFeed];

  const handleSlideFeed = () => {
    if (user.length - 1 > slideFeed) {
      setSlideFeed(slideFeed + 1);
    }
  };

  const handleSendRequest = async (status, userId) => {
    try {
      const res = await axios.post(
        BASE_URL + "/request/send/" + status + "/" + userId,
        {},
        { withCredentials: true }
      );

      dispatch(removeFeded(userId));
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <div className="flex items-center gap-4">
      <div>
        <img
          src="http://pluspng.com/img-png/right-arrow-png-arrow-next-right-icon-512.png"
          className="h-15 rotate-180 cursor-pointer hover:bg-base-300 rounded-[50px]"
          onClick={() =>
            setSlideFeed(slideFeed > 0 ? slideFeed - 1 : slideFeed)
          }
        />
      </div>
      <div className="card bg-base-300 w-96 shadow-xl">
        <figure>
          <img
            className="mt-5 h-[300px] w-[300px] rounded-full border-4 border-gray-400"
            src={photoUrl}
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title text-gray-400">
            {firstName + " " + lastName}
          </h2>
          {age && gender && <p>{age + ", " + gender}</p>}
          <p>{about}</p>
          <div className="card-actions justify-center gap-3  mt-[25px]">
            <button
              className="btn btn-primary w-[100px] hover:bg-blue-700"
              onClick={() => handleSendRequest("ignored", _id)}
            >
              Ignore
            </button>
            <button
              className="btn btn-primary bg-pink-500 shadow-2xl border-pink-500 hover:bg-pink-700"
              onClick={() => handleSendRequest("interested", _id)}
            >
              Interested
            </button>
          </div>
        </div>
      </div>
      <div>
        <img
          src="http://pluspng.com/img-png/right-arrow-png-arrow-next-right-icon-512.png"
          className="h-15 cursor-pointer hover:bg-base-300 rounded-[50px]"
          onClick={handleSlideFeed}
        />
      </div>
    </div>
  );
};

export default UserCard;
