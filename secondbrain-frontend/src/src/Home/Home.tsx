import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CreateContentModal from "../../CreateContentModal/CreateContentModal";
import { PlusIcon } from "../../icon/PlusIcon";
import { ShareIcon } from "../../icon/ShareIcon";
import Button from "../Button/Button";
import Card from "../Card/Card";
import SideBar from "../../SideBar/SideBar";
import toast from "react-hot-toast";

const Home = () => {
  const [contentList, setContentList] = useState([]); 
  const [modal, setModal] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // 👈 Track login state
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token); // convert to true/false
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    toast.success("Logged out successfully");
    setIsLoggedIn(false); // Update state
    navigate("/signin"); // Redirect to login
  };
const handleShareBrain = async () => {
  try {
    const response = await fetch("http://localhost:3000/api/v1/share", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();

    if (response.ok && data?.share?.hash) {
      const shareUrl = `${window.location.origin}/brain/${data.share.hash}`;
      await navigator.clipboard.writeText(shareUrl);
      toast.success(`Share link copied to clipboard!`);
    } else {
      toast.error(data.message || "Failed to create share link");
    }
  } catch (error) {
    toast.error("Something went wrong while sharing");
    console.error(error);
  }
};

  const handleLoginRedirect = () => navigate("/signin");
  const handleSignupRedirect = () => navigate("/signup");
  useEffect(() => {
    if (!localStorage.getItem('token')) {
      navigate('/signin')
    }
    const getAllContent = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/v1/content", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        if (!response.ok) {
          toast('Login to Acces the Dashboard')
          navigate("/signin")
     }
        const data = await response.json();
         setContentList(data.data);
        console.log("data",data)
      } catch (error) {
        
      }
      
    }

    getAllContent()
    
  },[])

  return (
    <div>
      <CreateContentModal open={modal} onClose={() => setModal(false)} />

      <div className="flex justify-between px-4 py-4 items-center gap-2 mb-4">
        <Button
          onClick={() => setModal(true)}
          variant="primary"
          text="Add Item"
          startIcon={<PlusIcon />}
        />
        <Button
          variant="secondary"
          text="Share Brain"
          startIcon={<ShareIcon />}
          onClick={handleShareBrain}
        />

        {isLoggedIn ? (
          <Button variant="secondary" text="Logout" onClick={handleLogout} />
        ) : (
          <div className="flex gap-2">
            <Button
              variant="secondary"
              text="Login"
              onClick={handleLoginRedirect}
            />
            <Button
              variant="primary"
              text="Signup"
              onClick={handleSignupRedirect}
            />
          </div>
        )}
      </div>

      {/* main */}
      <div className="flex gap-8 p-4">
        <div className="min-w-72 min-h-screen bg-slate-100">
          <SideBar />
        </div>

        <div className="h-screen overflow-x-auto">
          <div className="flex flex-row gap-4 overflow-x-auto w-full">
            {contentList.length > 0 ? (
              contentList.map((item) => (
                <Card
                  key={item._id}
                  type={item.type}
                  link={item.link}
                  title={item.title}
                />
              ))
            ) : (
              <p>No content available. Please log in or add new content.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
