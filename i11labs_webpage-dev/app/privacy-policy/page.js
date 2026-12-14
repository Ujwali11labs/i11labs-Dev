// import styles from "./styles.module.css";
// import Link from "next/link";

// export const metadata = {
//     title: "Privacy Policy - i11Labs",
//     description: "Review the privacy policy of i11Labs. Understand how we collect, use, and protect your personal information in compliance with legal standards.",
//     ogTitle: "Privacy Policy - i11Labs",
//     url: "https://i11labs.com/privacy-policy",
//     ogDescription: "Review the privacy policy of i11Labs. Understand how we collect, use, and protect your personal information in compliance with legal standards.",
//     ogUrl: "https://i11labs.com/privacy-policy",
//     ogType: "website",
//     ogLocale: "en_US",
//   };



// export default function PrivacyPolicy() {
// return(
//     <>
//     <div className="container py-4 py-md-5 px-4 ">
//                 <div className="row mt-5">
//                     <div className="col mt-5">
//                         <p className={`${styles.heading} text-center mb-0`}>Privacy Policy</p>
//                         </div>
//                         </div>
//                         <div className="container">
//                             <div className="row mt-4 justify-content-center">
//                                 <div className="col-lg-8 col-md-10 col-11">
//                                     <p className={`${styles.content} mb-0`}>At <span style={{color:"#F71735"}}>i</span>11Labs (&quot;us,&quot; &quot;we,&quot; or &quot;our&quot;), we are committed to protecting your privacy and personal information. This Privacy Policy outlines our practices regarding the collection, use, and disclosure of information that we receive from users of our website www.i11labs.com (the &quot;Site&quot;) and our services.</p>
                                    
//                                     <p className={`${styles.subheading} mt-5 mb-0`}>Information We Collect</p>
//                                     <p className={`${styles.content} mb-0`}> We may collect the following types of information: <br/><b>Personal Information:</b> Information that can identify you, such as your name, email address, phone number, and address when you register for an account or fill out a form on our Site. <br/><b>Non-Personal Information: </b>Information that does not identify you personally, such as browser type, IP address, and usage data collected through cookies and other tracking technologies. </p>
                                     
//                                     <p className={`${styles.subheading} mt-5 mb-0`}>How We Use Your Information</p>
//                                     <p className={`${styles.content} mb-0`}>We may use the information we collect for various purposes, including:
//                                         <ul>
//                                             <li>To provide, maintain, and improve our services.</li>
//                                             <li>To notify you about changes to our services.</li>
//                                             <li>To allow you to participate in interactive features when you choose to do so.</li>
//                                             <li>To provide customer support and respond to inquiries.</li>
//                                             <li>To gather analysis or valuable information so that we can improve our Site.</li>
//                                             <li>To monitor the usage of our Site.</li>
//                                             <li>To detect, prevent, and address technical issues.</li>
                                            
//                                         </ul> 
//                                     </p>
                                    

//                                    <p className={`${styles.subheading} mt-5 mb-0`}>Location Data Collection and Usage</p>
                                          
//                                     <p className={`${styles.subheading} mt-5 mb-0`}>What Location Data We Collect</p>
//                                     <p className={`${styles.content} mb-0`}>i11fleet collects the following types of location data:
//                                         <ul>
//                                             <li>Real-time GPS coordinates (precise location data)</li>
//                                             <li>Location history during active trips and deliveries</li>
//                                             <li>Background location data even when the app is closed or not in use</li>
//                                             <li>Route information and navigation data</li>
//                                             <li>Geographic coordinates from pickup and delivery locations</li>
                                            
//                                         </ul> 
//                                     </p>


//                                     <p className={`${styles.subheading} mt-5 mb-0`}>When We Collect Location Data</p>
//                                     <p className={`${styles.content} mb-0`}>We collect location data in the following scenarios:
//                                         <ul>
//                                             <li>When you start a trip or delivery</li>
//                                             <li>Continuously throughout the duration of active trips</li>
//                                             <li>When the app is running in the background or the device is locked</li>
//                                             <li>When location tracking is enabled for fleet management purposes</li>
//                                             <li>During route navigation and delivery tracking</li>
         
//                                         </ul> 
//                                     </p>

       
//                                     <p className={`${styles.subheading} mt-5 mb-0`}>How We Use Location Data</p>
//                                     <p className={`${styles.content} mb-0`}>
//                                         i11fleet collects location data to enable real-time fleet tracking and route monitoring even when the app is closed or not in use. This data is used for:
//                                         <ul>
//                                             <li>Real-time vehicle tracking and monitoring: Track the current location of vehicles in your fleet</li>
//                                             <li>Trip progress monitoring: Monitor ongoing deliveries and track completion status</li>
//                                             <li>Delivery status updates: Provide real-time updates to customers and dispatchers</li>
//                                             <li>Service area verification: Confirm pickup and delivery locations</li>
//                                             <li>Geofencing capabilities: Trigger actions when vehicles enter or exit specific areas</li>
//                                         </ul>
//                                     </p>



//                                     <p className={`${styles.subheading} mt-5 mb-0`}>Background Location Collection</p>
//                                     <p className={`${styles.content} mb-0`}>Important: We collect location data even when the app is closed or not in use to provide continuous fleet tracking throughout work trips. This ensures:
//                                         <ul>
//                                             <li>Accurate and uninterrupted route monitoring</li>
//                                             <li>Real-time location updates to fleet managers and dispatchers</li>
//                                             <li>Complete trip history and documentation</li>
//                                             <li>Compliance with delivery schedules</li>
//                                             <li>Emergency location assistance if needed</li>
//                                         </ul>
//                                     </p>

//                                     <p className={`${styles.subheading} mt-5 mb-0`}>Stopping Background Location Tracking</p>
//                                     <p className={`${styles.content} mb-0`}>Background location tracking automatically stops when:
//                                     <ul>
//                                         <li>The driver closes or completes the ticket/trip</li>
//                                         <li>The trip is marked as finished in the app</li>
//                                         <li>You manually disable location tracking in the app</li>
//                                         <li>You revoke location permissions in your device settings</li>
//                                     </ul>
//                                     </p>



//                                     <p className={`${styles.subheading} mt-5 mb-0`}>Location Data Sharing</p>
//                                     <p className={`${styles.content} mb-0`}>
//                                         <ul>
//                                             <li>Fleet managers and authorized dispatchers can view driver locations in real-time for operational purposes</li>
//                                             <li>Location data is transmitted to our secure servers for trip monitoring and record-keeping</li>
//                                             <li>Third-party mapping services (such as Google Maps) process location data to provide navigation features</li>
//                                             <li>Service providers who assist in operating our services may access location data under strict confidentiality agreements</li>
//                                         </ul>
//                                     </p>



//                                     <p className={`${styles.subheading} mt-5 mb-0`}>We DO NOT:</p>
//                                     <p className={`${styles.content} mb-0`}>
//                                         <ul>
//                                             <li>Sell your location data to any third parties</li>
//                                             <li>Share location data with advertisers</li>
//                                             <li>Use location data for advertising purposes</li>
//                                             <li>Share your location with unauthorized parties</li>
//                                         </ul>
//                                     </p>


//                                     <p className={`${styles.subheading} mt-5 mb-0`}>Location Data Security</p>
//                                     <p className={`${styles.content} mb-0`}>
//                                         We implement industry-standard security measures to protect your location data:
//                                         <ul>
//                                             <li>All location data is encrypted using HTTPS/TLS during transmission</li>
//                                             <li>Data is stored on secure cloud servers with enterprise-grade encryption</li>
//                                             <li>Access to location data is restricted to authorized personnel only</li>
//                                             <li>Regular security audits and vulnerability assessments</li>
//                                             <li>Secure authentication and access controls</li>
//                                         </ul>
//                                     </p>




//                                     <p className={`${styles.subheading} mt-5 mb-0`}>Location Permission Requirements</p>
//                                     <p className={`${styles.content} mb-0`}>
//                                         To use i11fleet's fleet tracking features, you must grant the following permissions:
//                                         <ul>
//                                             <li>When In Use Location Permission: Required for basic location features</li>
//                                             <li>Always/Background Location Permission: Required for continuous fleet tracking when the app is not actively in use</li>
//                                         </ul>
//                                     </p>


//                                     <p className={`${styles.subheading} mt-5 mb-0`}>Disclosure of Your Information </p>
//                                     <p className={`${styles.content} mb-0`}>We do not sell or rent your personal information to third parties. We may share your information in the following circumstances:
//                                     <ul>
//                                     <li> With service providers to monitor and analyze the use of our Site.</li>
//                                     <li>For business transfers, such as mergers or acquisitions.</li>
//                                     <li>With your consent or at your direction.</li>
//                                     </ul>
//                                     </p>

//                                     <p className={`${styles.subheading} mt-5 mb-0`}>Security of Your Information </p>
//                                     <p className={`${styles.content} mb-0`}>The security of your personal information is important to us, and we strive to implement and maintain reasonable, commercially acceptable security procedures and practices appropriate to the nature of the information we store to protect it from unauthorized access, destruction, use, modification, or disclosure.</p>

//                                     <p className={`${styles.subheading} mt-5 mb-0`}>Your Data Protection Rights</p>
//                                     <p className={`${styles.content} mb-0`}>Depending on your location, you may have the following data protection rights:
//                                         <ul>
//                                             <li>The right to access, update, or delete the information we have on you.</li>
//                                             <li>The right to rectification.</li>
//                                             <li>The right to object.</li>
//                                             <li>The right to data portability.</li>
//                                             <li>The right to withdraw consent.</li>
//                                         </ul>
//                                     </p>

//                                     <p className={`${styles.subheading} mt-5 mb-0`}>Changes to This Privacy Policy </p>
//                                     <p className={`${styles.content} mb-0`}>We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes. <br/><br/>If you have any questions about this Privacy Policy, please <Link href="/contact" className={`${styles.linkcontent}`}>contact us.</Link></p>
//                         </div>
//                         </div>
//                         </div>
//     </div>

//     </>
// );
// }






import styles from "./styles.module.css";

export const metadata = {
  title: "Privacy Policy - CIO Fellows",
  description:
    "Review the CIO Fellows Privacy Policy to understand how we collect, use, and protect your personal information.",
  ogTitle: "Privacy Policy - CIO Fellows",
  url: "https://your-domain.com/privacy-policy",
  ogDescription:
    "Review the CIO Fellows Privacy Policy to understand how we collect, use, and protect your personal information.",
  ogUrl: "https://your-domain.com/privacy-policy",
  ogType: "website",
  ogLocale: "en_US",
};

export default function PrivacyPolicy() {
  return (
    <>
      <div className="container py-4 py-md-5 px-4">
        <div className="row mt-5">
          <div className="col mt-5">
            <p className={`${styles.heading} text-center mb-0`}>
              Privacy Policy
            </p>
          </div>
        </div>

        <div className="container">
          <div className="row mt-4 justify-content-center">
            <div className="col-lg-8 col-md-10 col-11">
              <p className={`${styles.content} mb-0`}>
                CIO Fellows ("we," "our," "us") provides an app that connects
                technology executives through events, discussion, and member
                introductions. This Privacy Policy explains what information we
                collect and how we use it.
              </p>

              <p className={`${styles.subheading} mt-5 mb-0`}>
                1. Information We Collect
              </p>
              <div className={`${styles.content} mb-0`}>
                <ul>
                  <li>
                    Name, email, phone number, and password when you create an
                    account
                  </li>
                  <li>Job title, company, and bio for your profile</li>
                  <li>Profile photo</li>
                  <li>
                    Content you post — discussion replies, nominations,
                    messages
                  </li>
                  <li>Event RSVPs and attendance</li>
                  <li>Device info, app usage, and crash logs</li>
                </ul>
              </div>

              <p className={`${styles.subheading} mt-5 mb-0`}>
                2. How We Use It
              </p>
              <div className={`${styles.content} mb-0`}>
                <ul>
                  <li>Create and maintain your profile</li>
                  <li>
                    Recommend events, discussions, and fellow members
                  </li>
                  <li>Facilitate introductions and nominations</li>
                  <li>
                    Send notifications about events, replies, and account
                    activity
                  </li>
                  <li>Keep the App secure and fix technical issues</li>
                </ul>
              </div>

              <p className={`${styles.subheading} mt-5 mb-0`}>
                3. How We Share It
              </p>
              <p className={`${styles.content} mb-0`}>
                We do not sell your personal information. We share it only with:
              </p>
              <div className={`${styles.content} mb-0`}>
                <ul>
                  <li>
                    Other members — limited to the profile information you
                    choose to show (name, title, company, photo)
                  </li>
                  <li>
                    Service providers who help us run the App (hosting, crash
                    reporting, email)
                  </li>
                  <li>Authorities, if required by law</li>
                </ul>
              </div>

              <p className={`${styles.subheading} mt-5 mb-0`}>
                4. Mobile (SMS) Information
              </p>
              <p className={`${styles.content} mb-0`}>
                If you provide your mobile number through a form on our website
                and choose to opt in, i11Labs will use it to send text messages
                about your appointment or enquiry, such as confirmations,
                reminders, and follow-ups. Message frequency varies. Message and
                data rates may apply. You can opt out at any time by replying
                STOP, or reply HELP for help. Consent to receive text messages
                is not a condition of any purchase or service.
              </p>
              <p className={`${styles.content} mb-0`}>
                Mobile information will not be shared with third parties for
                marketing or promotional purposes. Text messaging originator
                opt-in data and consent will not be shared with any third
                parties.
              </p>

              <p className={`${styles.subheading} mt-5 mb-0`}>
                5. Your Choices
              </p>
              <div className={`${styles.content} mb-0`}>
                <ul>
                  <li>Edit or delete your profile anytime in Settings</li>
                  <li>
                    Control profile visibility and connection requests in
                    Privacy settings
                  </li>
                  <li>Opt out of non-essential notifications</li>
                  <li>
                    Request your data or account deletion by emailing us
                  </li>
                </ul>
              </div>

              <p className={`${styles.subheading} mt-5 mb-0`}>
                6. Data Retention
              </p>
              <p className={`${styles.content} mb-0`}>
                We keep your data while your account is active. If you delete
                your account, we remove your personal information within a
                reasonable time, unless we're legally required to keep it.
              </p>

              <p className={`${styles.subheading} mt-5 mb-0`}>
                7. Security
              </p>
              <p className={`${styles.content} mb-0`}>
                We use reasonable safeguards to protect your data, but no method
                of transmission is 100% secure.
              </p>

              <p className={`${styles.subheading} mt-5 mb-0`}>
                8. Children
              </p>
              <p className={`${styles.content} mb-0`}>
                CIO Fellows is for working professionals and isn't intended for
                anyone under 16.
              </p>

              <p className={`${styles.subheading} mt-5 mb-0`}>
                9. Contact
              </p>
              <p className={`${styles.content} mb-0`}>
                Questions about this policy? Email:{" "}
                <a
                  href="mailto:connect@i11labs.com"
                  className={styles.linkcontent}
                >
                  connect@i11labs.com
                </a>
              </p>

              <p className={`${styles.subheading} mt-5 mb-0`}>
                10. Changes
              </p>
              <p className={`${styles.content} mb-0`}>
                We may update this policy. Material changes will be announced in
                the App or by email.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}