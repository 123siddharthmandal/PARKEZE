import { UserProfile } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";
import { BookOpen } from "lucide-react";

export default function UserProfilePage() {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center py-10">
      <UserProfile
        routing="path"
        path="/user-profile"
        appearance={{
          elements: {
            cardBox: "max-w-[280px] sm:max-w-[320px] mx-auto",
          },
        }}
      >
        {/* Custom My Bookings Tab */}
        <UserProfile.Page label="My Bookings" url="my-bookings" labelIcon={<BookOpen size={16} />}>
          <div className="p-3">
            <h2 className="font-bold mb-3">My Bookings</h2>

            <p className="text-sm text-gray-300 mb-4">
              View and manage your parking reservations.
            </p>

            <button
              onClick={() => navigate("/my-bookings")}
              className="neon-glow w-full py-2 rounded-full text-black"
            >
              Go to My Bookings
            </button>
          </div>
        </UserProfile.Page>
      </UserProfile>
    </div>
  );
}
