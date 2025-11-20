import React from "react";


export default function UserProfilePage(props) {
  const {id} = React.use(props.params);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="">PROFILE</h1>
      <br />
      <p> profileID: 
        <span className="bg-orange-500 p-1 ml-1 text-2xl  rounded-2xl">{id}</span>
        </p>
    </div>
  );
}

