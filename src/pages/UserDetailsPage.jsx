import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function UserDetailsPage() {
  const { id } = useParams();
  const [details, setDetails] = useState(null);


  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => setDetails(data));
  }, [id]);
  

  if (!details) return <p style={{ padding: "20px" }}>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Details</h1>
      <p><b>Name:</b> {details.name}</p>
      <p><b>Email:</b> {details.email}</p>
      <p><b>Phone:</b> {details.phone}</p>
    </div>
  );
}

export default UserDetailsPage;
