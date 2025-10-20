import React, { use } from "react";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { AuthContext } from "../provider/AuthProvider";

const SocialLogin = () => {
  const { googleSignIn, gitHubSignIn } = use(AuthContext);

  const handleGoogleSignIn = (e) => {
    e.preventDefault();
    googleSignIn()
      .then((result) => {
        console.log(result.user);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleGitHubSignIn = (e) => {
    e.preventDefault();
    gitHubSignIn()
      .then((result) => {
        console.log(result.user);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div>
      <h2 className="font-semibold mb-5">Login</h2>
      <div className="space-y-3">
        <button
          onClick={handleGoogleSignIn}
          className="btn w-full btn-secondary btn-outline"
        >
          <FcGoogle size={24} />
          Login With Google
        </button>
        <button
          onClick={handleGitHubSignIn}
          className="btn w-full btn-primary btn-outline"
        >
          <FaGithub size={24} />
          Login With GitHub
        </button>
      </div>
    </div>
  );
};

export default SocialLogin;
