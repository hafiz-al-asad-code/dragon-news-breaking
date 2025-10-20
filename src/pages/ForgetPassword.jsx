import React, { use } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { useNavigate } from "react-router";

const ForgetPassword = () => {
  const { forgetPasswordUser } = use(AuthContext);

  const navigate = useNavigate();

  const handleForgetPassword = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;

    forgetPasswordUser(email)
      .then(() => {
        alert(`A password reset email has been sent to ${email}`);
        navigate("/auth/login");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
        <h2 className="font-semibold text-2xl text-center">
          Reset Your Password
        </h2>
        <form onSubmit={handleForgetPassword} className="card-body">
          <fieldset className="fieldset">
            {/* email */}
            <label className="label">Email</label>
            <input
              name="email"
              type="email"
              className="input"
              placeholder="Enter Your Email"
              required
            />
            <button className="btn btn-neutral mt-4">Submit</button>
          </fieldset>
        </form>
        <button
          onClick={() => navigate("/auth/login")}
          className="font-semibold underline hover:underline cursor-pointer hover:text-red-500"
        >
          Go Back
        </button>
      </div>
    </div>
  );
};

export default ForgetPassword;
