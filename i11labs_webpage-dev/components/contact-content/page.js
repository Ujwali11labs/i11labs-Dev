"use client";
import styles from "../../app/page.module.css";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as Yup from "yup";
import { useFormik } from "formik";
import {
  Calendar,
  Clock,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import BookingSidebar from "../booking-sidebar/page.js";
import { useState, useRef, useEffect } from "react";
import ReCAPTCHA from "react-google-recaptcha";
// import { toast } from "react-toastify";

const Contact = () => {
  const router = useRouter();
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [captcha, setCaptcha] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const recaptchaRef = useRef(null);

  // Check if mobile on component mount and window resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Check initially
    checkMobile();

    // Add event listener for window resize
    window.addEventListener('resize', checkMobile);

    // Cleanup
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const validationSchema = Yup.object({
    firstname: Yup.string()
      .required("Please fill out this field")
      .min(3, "Minimum 3 characters"),
    lastname: Yup.string()
      .required("Please fill out this field")
      .min(1, "Minimum 1 character"),
    emailaddress: Yup.string()
      .email("Please enter a valid email address")
      .required("Please enter an email address")
      .matches(
        /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]{2,}$/,
        "Please enter a valid email address"
      ),
    phonenumber: Yup.string()
      .min(10, "Please enter a valid phone number")
      .max(20, "Please enter a valid phone number")
      .required("Please enter a phone number"),
    message: Yup.string()
      .required("Please fill out this field")
      .min(5, "Minimum 5 characters"),
    recaptcha: Yup.string().required("Please complete the reCAPTCHA verification"),
  });

  const formik = useFormik({
    initialValues: {
      firstname: "",
      lastname: "",
      emailaddress: "",
      phonenumber: "",
      smsconsent: false,
      message: "",
      recaptcha: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsSubmitting(true);
      setCaptcha(true);
      
      // Frontend reCAPTCHA validation only
      if (!values.recaptcha) {
        setIsSubmitting(false);
        return;
      }

      try {
        // console.log("Submitting form with reCAPTCHA token:", values.recaptcha);
        
        const response = await fetch(
          "https://www.i11labs.com/i11nodeemail/api/emailService/i11contact",
          // "http://localhost:5002/api/emailService/i11contact", //local use
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              firstname: values.firstname,
              lastname: values.lastname,
              emailaddress: values.emailaddress,
              phonenumber: values.phonenumber,
              smsconsent: values.smsconsent,
              message: values.message,
            }),
          }
        );

        const res = await response.json();
        console.log("Server response:", res);

        if (res.status === "SUCCESS" || res.message === "Email sent successfully") {
          // Reset form and reCAPTCHA
          formik.resetForm();
          if (recaptchaRef.current) {
            recaptchaRef.current.reset();
          }
          setCaptcha(false);
          
          // toast.success("Message sent successfully!", { position: "top-right" });
          
          // Redirect to thank you page
          router.push("/contact-thank");
        } else {
          throw new Error(res.message || "Failed to send message");
        }
      } catch (error) {
        console.error("Submission error:", error);
        // toast.error(error.message || "Failed to send message. Please try again.", { 
        //   position: "top-right" 
        // });
        
        // Reset reCAPTCHA on error
        if (recaptchaRef.current) {
          recaptchaRef.current.reset();
        }
        formik.setFieldValue("recaptcha", "");
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col p-0">
            <div className="bg-con d-none d-sm-block">
              <h1 className={`${styles.banner_text1} mt-5`}>Connect With Us</h1>
            </div>
            <div className="bg-con-mb d-block d-sm-none">
              <h1 className={`${styles.banner_text1} mt-5`}>Connect With Us</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid" style={{ backgroundColor: "#ffffffff" }}>
        <div className="container pt-md-5 pt-2 mx-auto" data-aos="fade-up">
          <div className="row gy-4 py-5">
            {/* Card 1 - Email */}
            <div className="col-12 col-md-4">
              <div
                className="p-4 h-100"
                style={{
                  border: "1px solid #E2E4E9",
                  boxShadow: "0px 4px 6px -1px #14181F1A",
                }}
              >
                <Mail
                  size={50}
                  color="#F71735"
                  style={{
                    backgroundColor: "#F9FAFB",
                    marginBottom: "12px",
                    padding: "12px",
                    borderRadius: "4px",
                  }}
                />
                <p className={`${styles.para5} mb-0`}>Send Us an Email</p>
                <p className={`${styles.para3} pt-1`}>connect@i11labs.com</p>
                <div className="row justify-content-center">
                  <div className="col-12 col-md-12 col-xl-12 pt-4 pt-xl-3">
                    <a
                      href="mailto:connect@i11labs.com?subject=Inquiry%20from%20Website&body=Hi%20i11Labs%2C%0A"
                      className={`${styles.btn1}`}
                      style={{
                        textDecoration: "none",
                        display: "inline-block",
                        alignContent: "center",
                      }}
                    >
                      Send Message
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 - Phone */}
            <div className="col-12 col-md-4">
              <div
                className="p-4 h-100"
                style={{
                  border: "1px solid #E2E4E9",
                  boxShadow: "0px 4px 6px -1px #14181F1A",
                }}
              >
                <Phone
                  size={50}
                  color="#F71735"
                  style={{
                    backgroundColor: "#F9FAFB",
                    marginBottom: "12px",
                    padding: "12px",
                    borderRadius: "4px",
                  }}
                />
                <p className={`${styles.para5} mb-0`}>Call Us</p>
                <p className={`${styles.para3} pt-1`}>+1 (972) 426-2286</p>
                <div className="row justify-content-center">
                  <div className="col-12 col-md-12 col-xl-12 pt-4 pt-xl-3">
                    <a
                      href="tel:+19724262286"
                      className={`${styles.btn1}`}
                      style={{
                        textDecoration: "none",
                        display: "inline-block",
                        alignContent: "center",
                      }}
                    >
                      Start Call
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3 - Appointment */}
            <div className="col-12 col-md-4">
              <div
                className="p-4 h-100"
                style={{
                  border: "1px solid #E2E4E9",
                  boxShadow: "0px 4px 6px -1px #14181F1A",
                }}
              >
                <Calendar
                  size={50}
                  color="#F71735"
                  style={{
                    backgroundColor: "#F9FAFB",
                    marginBottom: "12px",
                    padding: "12px",
                    borderRadius: "4px",
                  }}
                />
                <p className={`${styles.para5} mb-0`}>Book an Appointment</p>
                <p className={`${styles.para3} pt-1`}>
                  Schedule a call with our team
                </p>
                <div className="row justify-content-center">
                  <div className="col-12 col-md-12 col-xl-12 pt-4 pt-xl-3">
                    <button
                      className={`${styles.btn1}`}
                      onClick={() => setIsBookingOpen(true)}
                    >
                      Schedule Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Send Us a Message Form */}
      <div className="container-fluid" style={{ backgroundColor: "#ffffffff" }}>
        <div className="container pt-md-5 pt-2 mx-auto" data-aos="fade-up">
          <div className="row mb-1 justify-content-center">
            <div className="col-12 col-lg-6 py-2 ps-sm-0 ps-4">
              <h2 className={`${styles.subheading2} mb-0`}>
                Send Us a Message
              </h2>
              <p className={`${styles.paragraph4} pt-3`}>
                Fill out the form below and we'll respond as soon as possible
              </p>
            </div>
          </div>

          <div className="row gy-4 py-1 justify-content-center">
            <div className="col-12 col-md-8">
              <div
                className="p-4 h-100"
                style={{
                  backgroundColor: "#ffffffff",
                  border: "1px solid #E2E4E9",
                  boxShadow: "0px 4px 6px -1px #14181F1A",
                }}
              >
                <form
                  onSubmit={formik.handleSubmit}
                  id="contactform"
                  autoComplete="off"
                >
                  <div className="row d-flex justify-content-evenly">
                    {/* First Name */}
                    <div className="col-12 col-md-6 col-xl-6 px-3">
                      <div className="form_group">
                        <label htmlFor="firstname" className="form-label">
                          First Name *
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="First Name"
                          name="firstname"
                          autoComplete="off"
                          value={formik.values.firstname}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          disabled={isSubmitting}
                        />
                      </div>
                      {formik.errors.firstname && formik.touched.firstname && (
                        <p className="errors pt-2 mb-0">
                          {formik.errors.firstname}
                        </p>
                      )}
                    </div>

                    {/* Last Name */}
                    <div className="col-12 col-md-6 col-xl-6 px-3">
                      <div className="form_group">
                        <label htmlFor="lastname" className="form-label">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Last Name"
                          name="lastname"
                          autoComplete="off"
                          value={formik.values.lastname}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          disabled={isSubmitting}
                        />
                      </div>
                      {formik.errors.lastname && formik.touched.lastname && (
                        <p className="errors pt-2 mb-0">
                          {formik.errors.lastname}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="col-12 col-md-6 col-xl-6 px-3">
                      <div className="form_group">
                        <label htmlFor="emailaddress" className="form-label">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          className="form-control"
                          placeholder="Email Address"
                          autoComplete="off"
                          name="emailaddress"
                          value={formik.values.emailaddress}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          disabled={isSubmitting}
                        />
                      </div>
                      {formik.errors.emailaddress &&
                        formik.touched.emailaddress && (
                          <p className="errors pt-2 mb-0">
                            {formik.errors.emailaddress}
                          </p>
                        )}
                    </div>

                    {/* Phone */}
                    <div className="col-12 col-md-6 col-xl-6 px-3">
                      <div className="form_group">
                        <label htmlFor="phonenumber" className="form-label">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          className="form-control"
                          placeholder="Phone Number"
                          autoComplete="off"
                          name="phonenumber"
                          value={formik.values.phonenumber}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          disabled={isSubmitting}
                        />
                      </div>
                      {formik.errors.phonenumber &&
                        formik.touched.phonenumber && (
                          <p className="errors pt-2 mb-0">
                            {formik.errors.phonenumber}
                          </p>
                        )}
                    </div>

                    {/* SMS Consent */}
                    <div className="col-12 col-md-12 col-xl-12 px-3 mb-3 mt-4">
                      <div className="form-check">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="smsconsent"
                          name="smsconsent"
                          checked={formik.values.smsconsent}
                          onChange={formik.handleChange}
                          disabled={isSubmitting}
                        />
                        <label
                          htmlFor="smsconsent"
                          className="form-check-label small text-muted"
                        >
                          I agree to receive text messages from i11Labs at the mobile number provided, such as appointment confirmations, reminders, and follow-ups. Message frequency varies. Consent is not a condition of purchase. Mobile information will not be shared with third parties for marketing or promotional purposes. See our{" "}
                          <Link href="/privacy-policy" target="_blank">
                            Privacy Policy
                          </Link>{" "}
                          and{" "}
                          <Link href="/terms-and-conditions" target="_blank">
                            Terms &amp; Conditions
                          </Link>
                          .
                        </label>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="col-12 col-md-12 col-xl-12 px-3">
                      <div className="form_group">
                        <label htmlFor="message" className="form-label">
                          Message *
                        </label>
                        <textarea
                          className="form-control"
                          name="message"
                          placeholder="Tell us more about your project or inquiry..."
                          autoComplete="off"
                          value={formik.values.message}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          rows="4"
                          style={{ resize: "none" }}
                          disabled={isSubmitting}
                        ></textarea>
                      </div>
                      {formik.errors.message && formik.touched.message && (
                        <p className="errors pt-2 mb-0">
                          {formik.errors.message}
                        </p>
                      )}
                    </div>
                    
                    {/* reCAPTCHA - Mobile Responsive */}
                    <div className="col-12 col-md-12 col-xl-12 px-0">
                      <div className="form_group d-flex justify-content-center">
                        <div 
                          className="recaptcha-wrapper"
                          style={{
                            width: '100%',
                            display: 'flex',
                            justifyContent: 'center',
                            overflow: 'hidden'
                          }}
                        >
                          <ReCAPTCHA
                            name="recaptcha"
                            ref={recaptchaRef}
                            sitekey="6LeNbFArAAAAAOtVkChGhNBRP-0UCFOfmPn5Wcca"
                            onChange={(value) => {
                              formik.setFieldValue("recaptcha", value);
                              setCaptcha(false); // Clear any previous errors
                            }}
                            onExpired={() => {
                              console.log("reCAPTCHA expired");
                              formik.setFieldValue("recaptcha", "");
                            }}
                            onErrored={() => {
                              console.error("reCAPTCHA error");
                              formik.setFieldValue("recaptcha", "");
                            }}
                          />
                        </div>
                      </div>
                      {formik.errors.recaptcha && captcha && (
                        <div className="text-danger text-center w-100 pt-2" style={{ fontSize: "0.8rem" }}>
                          {formik.errors.recaptcha}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="row justify-content-center">
                    <div className="col-12 col-md-12 col-xl-12 pt-4 pt-xl-3">
                      <button
                        className={`${styles.btn1} ${isSubmitting ? 'opacity-50 pe-none' : ''}`}
                        type="submit"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                            Sending...
                          </>
                        ) : (
                          "Let's Connect"
                        )}
                      </button>
                      <p className="text-muted text-center mt-2 small">
                        Your information is secure and protected
                      </p>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Rest of your existing components remain exactly the same */}
      {/* Visit Us Section */}
      <div className="container-fluid" style={{ backgroundColor: "#ffffffff" }}>
        <div className="container pt-md-5 pt-2 mx-auto" data-aos="fade-up">
          <div className="row gy-4 py-5">
            <div className="col-12 col-md-6">
              {/* Google Maps - unchanged */}
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "8px",
                  overflow: "hidden",
                }}
              >
                <iframe
                  title="Dallas Location"
                  src="https://www.google.com/maps?q=8105+Rasor+Blvd,+Plano,+TX,+Dallas,+USA&z=12&output=embed"
                  width="100%"
                  height="320"
                  style={{ border: "1px solid black", borderRadius: "8px" }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>

                <iframe
                  title="Bengaluru Location"
                  src="https://www.google.com/maps?q=17,+19th+H+Main,+1st+Block,+Rajajinagar,+Bangalore,+Karnataka,+India+560010&z=12&output=embed"
                  width="100%"
                  height="320"
                  style={{
                    border: "1px solid black",
                    borderRadius: "8px",
                    marginTop: "16px",
                  }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            {/* Visit Us - unchanged */}
            <div className="col-12 col-md-6">
              <div className="h-100" style={{ backgroundColor: "#ffffffff" }}>
                <p className={`${styles.para5} mb-0`}>
                  Where Innovation Happens - Visit Our Offices
                </p>
                <p className={`${styles.para3} pt-3`}>
                  Drop by for a coffee and let's discuss how we can work
                  together.
                </p>

                {/* card1 */}
                <div className="col-12 col-md-12">
                  <div
                    className="p-3 h-100 d-flex align-items-start"
                    style={{
                      backgroundColor: "#F9FAFB",
                      border: "1px solid #E2E4E9",
                      gap: "16px",
                    }}
                  >
                    <MapPin
                      size={40}
                      color="#594DE6"
                      style={{
                        backgroundColor: "#594DE61A",
                        padding: "10px",
                        borderRadius: "6px",
                        marginTop: "10px",
                        flexShrink: 0,
                      }}
                    />
                    <div className="d-flex flex-column">
                      <p className={`${styles.para8} mb-1`}>
                        Headquarters – USA
                      </p>
                      <p className={`${styles.paragraph6} mb-0`}>
                        8105 Rasor Blvd, Plano, TX.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="col-12 col-md-12 mt-3">
                  <div
                    className="p-3 h-100 d-flex align-items-start"
                    style={{
                      backgroundColor: "#F9FAFB",
                      border: "1px solid #E2E4E9",
                      gap: "16px",
                    }}
                  >
                    <MapPin
                      size={40}
                      color="#594DE6"
                      style={{
                        backgroundColor: "#594DE61A",
                        padding: "10px",
                        borderRadius: "6px",
                        marginTop: "10px",
                        flexShrink: 0,
                      }}
                    />
                    <div className="d-flex flex-column">
                      <p className={`${styles.para8} mb-1`}>India Office</p>
                      <p className={`${styles.paragraph6} mb-0`}>
                        17, 19th H Main, 1st Block, Rajajinagar,
                        <br /> Bangalore –
                        560010, Karnataka, India.
                      </p>
                    </div>
                  </div>
                </div>

                {/* card3 */}
                <div className="col-12 col-md-12 mt-3">
                  <div
                    className="p-3 h-100 d-flex align-items-start"
                    style={{
                      backgroundColor: "#F9FAFB",
                      border: "1px solid #E2E4E9",
                      gap: "16px",
                    }}
                  >
                    <Mail
                      size={40}
                      color="#33CC80"
                      style={{
                        backgroundColor: "#33CC801A",
                        padding: "10px",
                        marginTop: "10px",
                        borderRadius: "6px",
                        flexShrink: 0,
                      }}
                    />
                    <div className="d-flex flex-column">
                      <p className={`${styles.para8} mb-1`}>Email & Phone</p>
                      <p className={`${styles.paragraph6} mb-0`}>
                        connect@i11labs.com
                        <br />
                        +1 972-426-2286
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Social Media Section - unchanged */}
      <main className="d-none d-lg-block py-5" data-aos="fade-up">
        <div
          className={`${styles.bgimage} container-fluid py-5 `}
          style={{
            backgroundImage: "url('/images/i11fleet/Edge-bg.png')",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
          }}
        >
          <p className={`${styles.bgtext2} text-center text-black mt-5`}>
            Follow Us
          </p>
          <p className={`${styles.para3} text-center text-black mb-5`}>
            Stay connected and get the latest updates
          </p>
          <div className="col-12 col-md-12 mt-3 d-flex justify-content-center gap-3">
            <Link
              href="https://www.linkedin.com/company/www.i11labs.com/posts/?feedView=all"
              target="_blank"
              className="d-flex align-items-center justify-content-center gap-2 border rounded-3 text-black text-decoration-none"
              style={{
                width: "150px",
                height: "50px",
                backgroundColor: "white",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                transition: "all 0.2s ease-in-out",
              }}
            >
              <Linkedin size={22} />
              <span className="fw-medium">LinkedIn</span>
            </Link>

            <Link
              href="https://www.youtube.com/@i11Labs-us"
              target="_blank"
              className="d-flex align-items-center justify-content-center gap-2 border rounded-3 text-black text-decoration-none"
              style={{
                width: "150px",
                height: "50px",
                backgroundColor: "white",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                transition: "all 0.2s ease-in-out",
              }}
            >
              <Youtube size={22} />
              <span className="fw-medium">YouTube</span>
            </Link>
          </div>
        </div>
      </main>

      {/* Mobile Social Media - unchanged */}
      <div className="d-block d-md-none py-4" data-aos="fade-up">
        <div
          className={`${styles.bgimage} container-fluid py-4 `}
          style={{
            backgroundImage: "url('/images/i11fleet/Edge-bg.png')",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
          }}
        >
          <p className={`${styles.bgtext2} text-center text-black`}>
            Follow Us
          </p>
          <p className={`${styles.para3} text-center text-black mb-4`}>
            Stay connected and get the latest updates
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Link
              href="https://www.linkedin.com/company/www.i11labs.com/posts/?feedView=all"
              target="_blank"
              className="d-flex align-items-center justify-content-center gap-2 border rounded-3 text-black text-decoration-none px-4 py-2"
              style={{
                backgroundColor: "white",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              }}
            >
              <Linkedin size={20} />
              <span className="fw-medium">LinkedIn</span>
            </Link>

            <Link
              href="https://www.youtube.com/@i11Labs-us"
              target="_blank"
              className="d-flex align-items-center justify-content-center gap-2 border rounded-3 text-black text-decoration-none px-4 py-2"
              style={{
                backgroundColor: "white",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              }}
            >
              <Youtube size={20} />
              <span className="fw-medium">YouTube</span>
            </Link>
          </div>
        </div>
      </div>

      <BookingSidebar
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />

      {/* Add CSS for mobile reCAPTCHA with image puzzle support */}
      <style jsx global>{`
        /* Mobile responsiveness for reCAPTCHA */
        @media (max-width: 767px) {
          /* Main reCAPTCHA container */
          .g-recaptcha {
            transform: scale(0.9);
            transform-origin: center center;
            width: 100% !important;
            overflow: hidden !important;
          }
          
          /* Image challenge modal - make it mobile friendly */
          .rc-anchor-light {
            background: white !important;
          }
          
          /* Ensure the challenge popup fits on mobile */
          .g-recaptcha-popup {
            max-width: 100vw !important;
            max-height: 100vh !important;
          }
          
          /* Image grid in challenges */
          .rc-imageselect-table {
            width: 100% !important;
            max-width: 300px !important;
          }
          
          .rc-imageselect-tile {
            width: 80px !important;
            height: 80px !important;
          }
        }
        
        @media (max-width: 480px) {
          .g-recaptcha {
            transform: scale(0.85);
          }
          
          .rc-imageselect-tile {
            width: 70px !important;
            height: 70px !important;
          }
          
          /* Challenge instructions */
          .rc-imageselect-desc {
            font-size: 14px !important;
            padding: 10px !important;
          }
        }
        
        @media (max-width: 360px) {
          .g-recaptcha {
            transform: scale(0.8);
          }
          
          .rc-imageselect-tile {
            width: 60px !important;
            height: 60px !important;
          }
        }
        
        /* Special handling for image challenge popup */
        @media (max-width: 767px) {
          /* Make the challenge popup responsive */
          iframe[src*="api2/bframe"] {
            width: 100% !important;
            max-width: 100vw !important;
          }
          
          /* Challenge container */
          .rc-default-challenge {
            padding: 10px !important;
          }
          
          /* Image grid container */
          .rc-imageselect-challenge {
            max-width: 100% !important;
            overflow-x: hidden !important;
          }
          
          /* Submit button in challenges */
          .rc-button-default {
            padding: 12px 20px !important;
            font-size: 16px !important;
          }
        }
        
        /* Prevent horizontal scrolling during challenges */
        body.recaptcha-popup-open {
          overflow: hidden !important;
          position: fixed !important;
          width: 100% !important;
        }
        
        /* Ensure proper z-index for mobile */
        .grecaptcha-badge {
          z-index: 1000 !important;
        }
      `}</style>
    </>
  );
};

export default Contact;