import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { getUsers } from "../utils/storage";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  return (
    <div className="bg-mesh min-h-screen flex flex-col items-center justify-center font-sans text-gray-800">

      <div className="w-full max-w-md p-6">

        {/* Card */}
        <div className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">

          {/* Top Section */}
          <div className="p-8 flex flex-col items-center text-center">

            {/* Logo */}
            <div className="w-16 h-16 bg-indigo-600 rounded-xl flex items-center justify-center mb-6 shadow-lg">
              <span className="material-symbols-outlined text-white text-3xl">
                corporate_fare
              </span>
            </div>

            <h1 className="text-3xl font-bold text-indigo-700 mb-1">
              WorkFlow
            </h1>

            <p className="text-gray-500">
              Log in to your workspace portal.
            </p>

            {/* Form */}
            <form
              className="w-full mt-8 space-y-5"
              onSubmit={(e) => {
                e.preventDefault();

                const users = getUsers();

                const foundUser = users.find(
                  (user) => user.email === email
                );

                if (!foundUser) {
                  setError("User not found");
                  return;
                }

                localStorage.setItem(
                  "pending_user",
                  JSON.stringify(foundUser)
                );

                navigate("/otp");
              }}
            >
              <div>
                <label className="text-xs text-gray-500 uppercase">
                  Corporate Email
                </label>

                <div className="relative mt-2">
                  <span className="material-symbols-outlined absolute left-3 top-3 text-gray-400">
                    mail
                  </span>

                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
                  />
                </div>
                  {/* ERROR MESSAGE */}
                  {
                    error && (
                      <p className="text-red-500 text-sm mt-2">
                        {error}
                      </p>
                    )
                  }
              </div>

              <button className="w-full h-12 bg-indigo-600 text-white rounded-lg flex items-center justify-center gap-2 hover:bg-indigo-500 transition">
                Send OTP
                <span className="material-symbols-outlined text-sm">
                  arrow_forward
                </span>
              </button>
            </form>

            {/* Divider */}
            <div className="my-6 flex items-center gap-3 w-full">
              <div className="flex-1 h-[1px] bg-gray-300"></div>
              <span className="text-xs text-gray-400">OR</span>
              <div className="flex-1 h-[1px] bg-gray-300"></div>
            </div>

            {/* Buttons */}
            <div className="grid grid-cols-2 gap-3 w-full">
              <button className="border rounded-lg py-2 flex items-center justify-center gap-2 text-sm">
                <img
                  src="https://www.google.com/favicon.ico"
                  className="w-4 h-4"
                />
                Google
              </button>

              <button className="border rounded-lg py-2 flex items-center justify-center gap-2 text-sm">
                <span className="material-symbols-outlined text-sm">
                  fingerprint
                </span>
                Biometric
              </button>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="bg-gray-50 p-5 text-center border-t">
            <p className="text-sm text-gray-500">
              New to WorkFlow?
            </p>
            <a href="#" className="text-indigo-600 font-semibold">
              Contact your administrator
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-xs text-gray-400 space-y-4">
          <div className="flex justify-center gap-6">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Support</a>
          </div>

          <div className="flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-xs">
              lock
            </span>
            <span>Secure SSO Enabled</span>
          </div>
        </div>

      </div>
    </div>
  );
}