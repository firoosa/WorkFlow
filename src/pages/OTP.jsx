import { useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function OTP() {

  const { login } = useAuth();
  const navigate = useNavigate();

  // ADD HERE 👇
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const inputRefs = useRef([]);

  // functions here
  const handleChange = (value, index) => {
    value = value.replace(/[^0-9]/g, "");

    if (!value) return;

    const newOtp = [...otp];
    newOtp[index] = value[0];

    setOtp(newOtp);

    if (index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {

      const newOtp = [...otp];

      if (otp[index]) {
        newOtp[index] = "";
        setOtp(newOtp);
      } else if (index > 0) {
        inputRefs.current[index - 1].focus();
      }
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();

    const pastedData = e.clipboardData
      .getData("text")
      .replace(/[^0-9]/g, "")
      .slice(0, 6);

    const otpArray = pastedData.split("");

    const newOtp = [...otp];

    otpArray.forEach((num, index) => {
      newOtp[index] = num;
    });

    setOtp(newOtp);
  };

  return (
    <div className="bg-[#f7f9fb] min-h-screen flex items-center justify-center p-4 relative overflow-hidden">

      {/* Background Blur Effects */}
      <div className="absolute -top-20 -right-20 w-72 h-72 bg-indigo-200/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-orange-200/10 rounded-full blur-3xl"></div>

      <main className="w-full max-w-md relative z-10">

        {/* Logo */}
        <div className="flex flex-col items-center mb-10">

          <div className="w-14 h-14 bg-indigo-700 rounded-xl flex items-center justify-center mb-5 shadow-lg">
            <span className="material-symbols-outlined text-white text-3xl">
              domain
            </span>
          </div>

          <h1 className="text-3xl font-bold text-indigo-800 mb-1">
            WorkFlow
          </h1>

          <p className="text-gray-500 text-center">
            Verify your identity
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">

          <div className="mb-8 text-center">
            <p className="text-gray-500 text-sm">
              Enter the code sent to your email to continue to your dashboard.
            </p>
          </div>

          {/* Form */}
          <form
            className="space-y-6"
            onSubmit={(e) => {
            e.preventDefault();

            const finalOtp = otp.join("");

            if (finalOtp.length !== 6) {
              alert("Please enter complete OTP");
              return;
            }

            if (finalOtp !== "123456") {
              alert("Invalid OTP");
              return;
            }

           const user = JSON.parse(
              localStorage.getItem("pending_user")
              );

              login(user);

              localStorage.removeItem("pending_user");

              navigate("/dashboard");
            }}
          >

            {/* OTP Inputs */}
            <div
              className="grid grid-cols-6 gap-2"
              onPaste={handlePaste}
            >
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  value={digit}
                  maxLength="1"
                  inputMode="numeric"
                  onChange={(e) => handleChange(e.target.value, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className="w-full aspect-square text-center text-2xl font-semibold bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-700 transition"
                />
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-4">

              <button
                type="submit"
                className="w-full bg-indigo-700 text-white py-3 rounded-lg hover:opacity-90 transition active:scale-[0.98]"
              >
                Verify
              </button>

              <button
                type="button"
                className="text-indigo-700 text-sm hover:underline flex items-center justify-center gap-1"
              >
                Didn’t receive a code? Resend
              </button>

            </div>

          </form>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center space-y-5">

          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-1 text-gray-500 hover:text-indigo-700 transition group"
          >
            <span className="material-symbols-outlined text-[18px] group-hover:-translate-x-1 transition-transform">
              arrow_back
            </span>

            Back to login
          </button>

          <div className="flex items-center justify-center gap-1 text-[10px] uppercase tracking-widest text-gray-400">
            <span className="material-symbols-outlined text-sm">
              verified_user
            </span>

            Secure Single Sign-on enabled
          </div>

        </div>

      </main>
    </div>
  );
}