"use client";
import Link from "next/link";

import { useState } from "react";
import axios from "axios";
import Image from "next/image";
import img3 from "../../../../public/images/signup/Rectangle 13.png";
import img4 from "../../../../public/images/signup/Rectangle 14-1.png";
import img1 from "../../../../public/images/signup/Rectangle 14.png";
import img2 from "../../../../public/images/signup/Rectangle 15.png";
import img5 from "../../../../public/images/new/logo.png";
import { useRouter } from 'next/navigation';
import { FaArrowCircleLeft } from "react-icons/fa";


export default function MultiStepSignup() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    phone: "",
    cityTtown: "",
    gender: "",
    age: "",
    educationQualification: "",
    nationality: "",
    permanentAddress: "",
    attendedReligiousCourseDetails: "",
    referralSource: "",
  });

  const handleback = () => {
    setStep(1);
  };

  const [errors, setErrors] = useState({});
  const router = useRouter();

  const validateStep1 = () => {
    let newErrors = {};

    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,25}$/;

    if (!formData.firstname.trim()) newErrors.firstname = "First name is required";
    if (!formData.lastname.trim()) newErrors.lastname = "Last name is required";

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (!passwordPattern.test(formData.password)) {
      newErrors.password = "Invalid Password Pattern";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (formData.phone.startsWith("0")) {
      newErrors.phone = "Do not start with 0";
    }

    if (!formData.cityTtown.trim()) newErrors.cityTtown = "City/Town is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    let newErrors = {};

    if (!formData.gender) newErrors.gender = "Gender is required";
    if (!formData.age.trim()) {
      newErrors.age = "Age is required";
    } else if (isNaN(formData.age) || parseInt(formData.age) <= 0) {
      newErrors.age = "Enter a valid positive age";
    }
    if (!formData.educationQualification.trim()) newErrors.educationQualification = "Education is required";
    if (!formData.nationality.trim()) newErrors.nationality = "Nationality is required";
    if (!formData.permanentAddress.trim()) newErrors.permanentAddress = "Address is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep2()) return;

    try {
      const payload = {
        ...formData,
        email: formData.email.trim().toLowerCase(),
      };
      const response = await axios.post(
        "https://api-bea6zuy77q-uc.a.run.app/api/auth/register",
        payload,
        { withCredentials: true }
      );
      alert("Registration successful");
      router.push("/homepage");
    } catch (error) {
      const res = error.response?.data;

      if (res?.message) {
        alert(`❌ Registration failed:\n${res.message}`);
      } else if (res?.errors && Array.isArray(res.errors)) {
        const messages = res.errors.map((err, idx) => `• ${err.message}`).join("\n");
        alert(`❌ Validation Errors:\n${messages}`);
      } else {
        alert("❌ Registration failed. Please try again.");
      }
    }
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    const nextValue = id === "email" ? value.toLowerCase() : value;

    // Always update form data
    setFormData((prev) => ({ ...prev, [id]: nextValue }));

    // Reset the error by default
    setErrors((prev) => ({ ...prev, [id]: "" }));

    // Extra check for phone (live validation)
    if (id === "phone") {
      if (value.startsWith("0")) {
        setErrors((prev) => ({ ...prev, phone: "Do not start with 0" }));
      }
    }
  };

  return (
    <div className="d-flex vh-100">
      {/* Left Section */}
      <div className="d-none relative gradient-diagonal d-md-flex flex-column justify-content-center align-items-center p-5 w-75 h-100 text-white">
        <Image src={img1} width={59} height={59} alt="img1" className="img1" />
        <div className="img5">
         <Link href="/" className="d-flex align-items-center gap-2">
          <Image src={img5} width={59} height={59} alt="logo" className="img5-1" />
          <div className="img5-text text-white">Inzaar.org</div>
         </Link>
        </div>
        <Image src={img2} width={59} height={59} alt="img2" className="img2" />
        <Image src={img3} width={59} height={59} alt="img3" className="img3" />
        <Image src={img4} width={59} height={59} alt="img4" className="img4" />
      </div>

      {/* Right Section */}
      <div className="col-md-6  d-flex gap-0 align-items-center overflow-scroll justify-content-center">
        <form className="w-75 h-100 pt-4 pb-5" onSubmit={handleSubmit}>
          <h4 className="mb-4 fw-bold">Create New Account</h4>

          {step === 1 && (
            <>
              <div className="row">
                <div className="col-md-6">
                  <label htmlFor="firstname" className="form-label text-black">First name</label>
                  <input type="text" className="form-control" id="firstname" placeholder="Enter first name" value={formData.firstname} onChange={handleChange} />
                  {errors.firstname && <small className="text-danger">{errors.firstname}</small>}
                </div>
                <div className="col-md-6">
                  <label htmlFor="lastname" className="form-label text-black">Last name</label>
                  <input type="text" className="form-control" id="lastname" placeholder="Enter last name" value={formData.lastname} onChange={handleChange} />
                  {errors.lastname && <small className="text-danger">{errors.lastname}</small>}
                </div>
              </div>

              <div>
                <label htmlFor="email" className="form-label text-black">Email</label>
                <input type="email" className="form-control" id="email" placeholder="Enter email address" value={formData.email} onChange={handleChange} />
                {errors.email && <small className="text-danger">{errors.email}</small>}
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label text-black">Password</label>
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                />
                {errors.password ? (
                  <small className="text-danger">{errors.password}</small>
                ) : (
                  <small className="text-muted d-block">
                    Password must be 8–25 characters long,<br />
                    include uppercase, lowercase, number, and symbol.
                  </small>
                )}
              </div>

              <div className="mb-3">
                <label htmlFor="phone" className="form-label text-black">Phone number</label>
                <div className="input-group">
                  <span className="input-group-text fs-4">
                    <span role="img" aria-label="Pakistan Flag">🇵🇰</span>
                    +92
                  </span>
                  <input
                    type="text"
                    className="form-control outline-none"
                    id="phone"
                    placeholder="e.g. 3312345678 (without 0)"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                {errors.phone && <small className="text-danger">{errors.phone}</small>}
              </div>

              <div className="mb-3">
                <label htmlFor="cityTtown" className="form-label text-black">City town</label>
                <input type="text" className="form-control" id="cityTtown" placeholder="Enter your city" value={formData.cityTtown} onChange={handleChange} />
                {errors.cityTtown && <small className="text-danger">{errors.cityTtown}</small>}
              </div>

              <div className="d-grid mb-3">
                <button type="button" className="gradient-background text-white py-3 radius border-0 btn-primary w-100 mb-3" onClick={handleNext}>
                  Next
                </button>
              </div>

              <div className="form-check mb-2">
                <input type="checkbox" className="form-check-input" id="terms" checked readOnly />
                <label className="form-check-label" htmlFor="terms">
                  By creating an account, I agree to our <a href="#">Terms of use</a> and <a href="#">Privacy Policy</a>
                </label>
              </div>

              <div className="form-check">
                <input type="checkbox" className="form-check-input" id="consent" checked readOnly />
                <label className="form-check-label" htmlFor="consent">
                  I am also consenting to receive updates and promotions.
                </label>
              </div>
            </>
          )}

          {step === 2 && (
            <>
            <div onClick={handleback} className="mb-4" ><FaArrowCircleLeft size={25} color="#b165e7"/>
</div>
              <div className="row mb-3">
                <div className="col-md-6">
                  <label htmlFor="gender" className="form-label text-black ">Gender</label>
                  <select
                    className="form-select fs-3 hw"
                    id="gender"
                    value={formData.gender}
                    onChange={handleChange}
                  >
                    <option value="">Choose</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.gender && <small className="text-danger">{errors.gender}</small>}
                </div>

                <div className="col-md-6">
                  <label htmlFor="age" className="form-label text-black">Age</label>
                  <input type="number" className="form-control" id="age" placeholder="Enter your age" value={formData.age} onChange={handleChange} />
                  {errors.age && <small className="text-danger">{errors.age}</small>}
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="educationQualification" className="form-label text-black">Educational Qualification</label>
                <input type="text" className="form-control fs-3 " id="educationQualification" placeholder="Enter your qualification" value={formData.educationQualification} onChange={handleChange} />
                {errors.educationQualification && <small className="text-danger">{errors.educationQualification}</small>}
              </div>

              <div className="mb-3">
                <label htmlFor="nationality" className="form-label text-black">Nationality</label>
                <input type="text" className="form-control fs-3" id="nationality" placeholder="Enter your nationality" value={formData.nationality} onChange={handleChange} />
                {errors.nationality && <small className="text-danger">{errors.nationality}</small>}
              </div>

              <div className="mb-3">
                <label htmlFor="permanentAddress" className="form-label text-black">Permanent Address</label>
                <input type="text" className="form-control" id="permanentAddress" placeholder="Enter address" value={formData.permanentAddress} onChange={handleChange} />
                {errors.permanentAddress && <small className="text-danger">{errors.permanentAddress}</small>}
              </div>

              <div className="mb-3">
                <label htmlFor="attendedReligiousCourseDetails" className="form-label text-black">Already Attended a Religious Course (if any)</label>
                <select className="p-3">
                  <option>Choose an option</option>
                  <option value={"Yes"}>Yes</option>
                  <option value={"No"}>No</option>
                </select>
                {/* <textarea className="form-control fs-3" id="attendedReligiousCourseDetails" rows="2" value={formData.attendedReligiousCourseDetails} onChange={handleChange}></textarea> */}
              </div>

              <div className="mb-3">
                <label htmlFor="referralSource" className="form-label text-black">How did you come to know about Inzaar?</label>
                {/* <textarea className="form-control fs-3" id="referralSource" rows="2" value={formData.referralSource} onChange={handleChange}></textarea> */}
                <select>
                  <option>Choose an option</option>
                  <option value={"Social Media"}>Social Media</option>
                  <option value={"Friend"}>Friend</option>
                  <option value={"Advertisement"}>Advertisement</option>
                  <option value={"Other"}>Other</option>
                </select>
              </div>

              <div className="d-grid mb-3">
                <button type="submit" className="btn w-100 mb-3 text-white rounded py-3 gradient-background border-0 fs-2">
                  Completed
                </button>
              </div>

              <p className="text-center">
                Already have an Account? <a href="/sign-in" className="textpurple">Login</a>
              </p>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
