import React, { useState } from "react";
import { useDispatch } from "react-redux";

const EditProfileCard = ({ user, setPhotoUrl }) => {
  const [chng, setChng] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [photos, setPhotos] = useState(null);
  const dispatch = useDispatch();

  const handleFileUpload = async (event) => {
    const files = event.target.files;

    if (!files.length) return;
    setIsLoading(true);

    const uploadPhotos = [];

    for (let i = 0; i < files.length; i++) {
      const data = new FormData();
      data.append("file", files[i]);
      data.append("upload_preset", "Real_State");
      data.append("cloud_name", "dh1advnyd");

      try {
        const res = await fetch(
          "https://api.cloudinary.com/v1_1/dh1advnyd/image/upload",
          {
            method: "POST",
            body: data,
          }
        );

        const uploadedImgURL = await res.json();
        uploadPhotos.push(uploadedImgURL.secure_url);
      } catch (err) {
        console.error("Upload error: ", err);
      }
    }

    setPhotos(uploadPhotos[0]);
    setIsLoading(false);
    console.log(uploadPhotos[0]);
  };

  const { _id, firstName, lastName, photoUrl, age, gender, about, skills } =
    user;

  const handleUpdate = () => {
    setChng(true);
  };
  const handleUpload = () => {
    setPhotoUrl(photos);
    setChng(false);
  };
  return (
    <div>
      {chng ? (
        <div className="file-upload flex flex-col items-center justify-center m-10 p-15 border-2 border-dashed border-gray-300 rounded-xl w-full max-w-md mx-auto shadow-2xl bg-base-300">
          <div className="upload-container flex flex-col items-center gap-10">
            <div className="upload-icon">
              {isLoading && (
                <p className="flex items-center justify-center text-md font-bold text-gray-300">
                  Loading....
                </p>
              )}
              {photos ? (
                <img
                  src={photos}
                  className="h-48 w-48 opacity-70 rounded-[100px]"
                />
              ) : (
                <img
                  src="https://www.svgrepo.com/show/510302/upload.svg"
                  alt="Upload Icon"
                  className="h-48 w-48 opacity-70"
                />
              )}
            </div>
            <input
              type="file"
              multiple
              className="file-input text-sm text-gray-500 file:mr-4 file:py-2 file:px-4
                 file:rounded-full file:border-0
                 file:text-sm file:font-semibold
                 file:bg-blue-50 file:text-blue-700
                 hover:file:bg-blue-100"
              onChange={handleFileUpload}
            />
            <div>
              <button
                className="bg-blue-600 p-2 rounded-lg"
                onClick={handleUpload}
              >
                Upload
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="card bg-base-300 w-96 shadow-xl">
          <figure>
            <img
              className="mt-5 h-[300px] w-[300px] rounded-full border-4 border-gray-400"
              src={photoUrl}
              alt="Shoes"
            />
            <img
              src="https://cdn1.iconfinder.com/data/icons/unicons-line-vol-1/24/camera-plus-128.png"
              alt=""
              className="h-8 w-8 absolute top-1 right-1"
              onClick={handleUpdate}
            /> 
          </figure>
          <div className="card-body">
            <h2 className="card-title text-gray-400 text-3xl my-1">
              {firstName + " " + lastName}
            </h2>
            {age && <p>Age : {age}</p>}
            {gender && <p>Gender : {gender}</p>}
            <p className="h-19">{about}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditProfileCard;
