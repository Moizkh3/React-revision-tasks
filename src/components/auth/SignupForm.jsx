import React, { useState } from "react";

const SignupForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showValidation, setShowValidation] = useState(false);

  const [submittedUser, setSubmittedUser] = useState(null);

  const hasUppercase = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasLength = password.length >= 8;

  const allValid = hasUppercase && hasNumber && hasLength;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!allValid) return;

    setSubmittedUser({
      name,
      email,
    });

    // Clear form
    setName("");
    setEmail("");
    setPassword("");
    setShowValidation(false);
  };

  return (
    <div className="flex flex-col items-center gap-6">

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 p-8 py-12 w-80 sm:w-[352px] text-gray-600 rounded-xl shadow-lg bg-white"
      >
        <p className="text-2xl font-medium text-center">
          <span className="text-indigo-500">User</span> Sign Up
        </p>

        <div>
          <p>Name</p>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded w-full p-2 mt-1 bg-gray-100 outline-indigo-500"
            required
          />
        </div>

        <div>
          <p>Email</p>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded w-full p-2 mt-1 bg-gray-100 outline-indigo-500"
            type="email"
            required
          />
        </div>

        <div>
          <p>Password</p>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onFocus={() => setShowValidation(true)}
            className="rounded w-full p-2 mt-1 bg-gray-100 outline-indigo-500"
            type="password"
            required
          />

          {showValidation && (
            <div className="mt-2 text-sm space-y-1">
              <p className={hasLength ? "text-green-600" : "text-red-500"}>
                {hasLength ? "✔" : "✖"} At least 8 characters
              </p>
              <p className={hasUppercase ? "text-green-600" : "text-red-500"}>
                {hasUppercase ? "✔" : "✖"} One uppercase letter
              </p>
              <p className={hasNumber ? "text-green-600" : "text-red-500"}>
                {hasNumber ? "✔" : "✖"} One number
              </p>
            </div>
          )}
        </div>

        <button
          disabled={!allValid}
          className={`w-full py-2 rounded-md text-white
            ${allValid ? "bg-indigo-500 hover:bg-indigo-600" : "bg-gray-400"}
          `}
        >
          Create Account
        </button>
      </form>

      {/* OUTPUT DIV */}
      {submittedUser && (
        <div className="w-80 sm:w-[352px] bg-green-50 border border-green-300 rounded-lg p-4 text-gray-700">
          <h3 className="font-semibold mb-2">Submitted User</h3>
          <p><strong>Name:</strong> {submittedUser.name}</p>
          <p><strong>Email:</strong> {submittedUser.email}</p>
        </div>
      )}
    </div>
  );
};

export default SignupForm;
